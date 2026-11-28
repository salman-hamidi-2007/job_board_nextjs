"use client";

import Link from "next/link";
import { useState } from "react";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { dashboardRoutes } from "@/constants/routes";
import {
  useAdminSettingsQuery,
  useUpdateAdminSettingsMutation,
} from "@/features/administration/hooks/use-admin";
import { getErrorMessage } from "@/lib/api/errors";

function readMatchingNumber(
  matching: Record<string, unknown>,
  key: string,
  fallback: number,
): number {
  const value = matching[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function readWeights(matching: Record<string, unknown>): Record<string, number> {
  const weights = matching.weights;
  if (!weights || typeof weights !== "object") {
    return {};
  }
  const result: Record<string, number> = {};
  for (const [key, value] of Object.entries(weights as Record<string, unknown>)) {
    if (typeof value === "number" && Number.isFinite(value)) {
      result[key] = value;
    }
  }
  return result;
}

export function AdminSettingsPanel() {
  const settingsQuery = useAdminSettingsQuery();
  const updateMutation = useUpdateAdminSettingsMutation();
  const [minScore, setMinScore] = useState<number | null>(null);
  const [weightsJson, setWeightsJson] = useState<string | null>(null);

  if (settingsQuery.isLoading) {
    return <LoadingState />;
  }

  if (settingsQuery.isError) {
    return <ErrorState description={getErrorMessage(settingsQuery.error)} />;
  }

  const settings = settingsQuery.data!;
  const matching = settings.matching ?? {};
  const currentWeights = readWeights(matching);
  const currentMin = readMatchingNumber(matching, "min_score_to_notify", 0);
  const weightsText = weightsJson ?? JSON.stringify(currentWeights, null, 2);
  const minValue = minScore ?? currentMin;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>تنظیمات سیستم</CardTitle>
          <CardDescription>
            matching قابل ویرایش است؛ security/features فقط خواندنی‌اند (secrets برنمی‌گردند).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="min-score-settings">
              حداقل امتیاز اعلان
            </label>
            <Input
              id="min-score-settings"
              type="number"
              min={0}
              max={100}
              step="0.1"
              value={minValue}
              onChange={(event) => setMinScore(Number(event.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="weights-json">
              وزن‌ها (JSON)
            </label>
            <textarea
              id="weights-json"
              className="dir-ltr min-h-32 w-full rounded-lg border border-input bg-transparent p-2 font-mono text-sm"
              value={weightsText}
              onChange={(event) => setWeightsJson(event.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              disabled={updateMutation.isPending}
              onClick={() => {
                let weights = currentWeights;
                try {
                  weights = JSON.parse(weightsText) as Record<string, number>;
                } catch {
                  return;
                }
                updateMutation.mutate({
                  weights,
                  min_score_to_notify: minValue,
                });
              }}
            >
              ذخیره تنظیمات matching
            </Button>
            <Button asChild variant="outline">
              <Link href={dashboardRoutes.admin.matching}>پیکربندی تطبیق (legacy)</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">security</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="dir-ltr overflow-x-auto rounded-md bg-muted/40 p-3 text-xs">
            {JSON.stringify(settings.security ?? {}, null, 2)}
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">features</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="dir-ltr overflow-x-auto rounded-md bg-muted/40 p-3 text-xs">
            {JSON.stringify(settings.features ?? {}, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
