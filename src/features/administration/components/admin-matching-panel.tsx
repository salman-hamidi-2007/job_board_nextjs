"use client";

import { useMemo, useState } from "react";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useMatchingConfigQuery,
  useRefreshMatchingMutation,
  useUpdateMatchingConfigMutation,
} from "@/features/administration/hooks/use-admin";
import type { MatchingConfig } from "@/features/administration/types/admin.types";
import { matchingWeightLabels } from "@/features/administration/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";

function normalizeConfig(data: MatchingConfig | undefined): MatchingConfig {
  return {
    weights: data?.weights && typeof data.weights === "object" ? { ...data.weights } : {},
    min_score_to_notify:
      typeof data?.min_score_to_notify === "number" ? data.min_score_to_notify : 0,
  };
}

export function AdminMatchingPanel() {
  const configQuery = useMatchingConfigQuery();
  const updateMutation = useUpdateMatchingConfigMutation();
  const refreshMutation = useRefreshMatchingMutation();
  const [draftOverride, setDraftOverride] = useState<MatchingConfig | null>(null);

  const serverConfig = useMemo(() => normalizeConfig(configQuery.data), [configQuery.data]);
  const draft = draftOverride ?? serverConfig;
  const weightEntries = Object.entries(draft.weights);

  if (configQuery.isLoading) {
    return <LoadingState />;
  }

  if (configQuery.isError) {
    return <ErrorState description={getErrorMessage(configQuery.error)} />;
  }

  function setDraft(updater: (current: MatchingConfig) => MatchingConfig) {
    setDraftOverride((current) => updater(current ?? serverConfig));
  }

  function updateWeight(key: string, value: string) {
    const parsed = Number(value);
    setDraft((current) => ({
      ...current,
      weights: {
        ...current.weights,
        [key]: Number.isFinite(parsed) ? parsed : 0,
      },
    }));
  }

  function addWeight() {
    const key = `weight_${weightEntries.length + 1}`;
    setDraft((current) => ({
      ...current,
      weights: { ...current.weights, [key]: 0 },
    }));
  }

  function removeWeight(key: string) {
    setDraft((current) => {
      const next = { ...current.weights };
      delete next[key];
      return { ...current, weights: next };
    });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>پیکربندی تطبیق</CardTitle>
          <CardDescription>وزن معیارها و حداقل امتیاز اعلان را تنظیم کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="min-score">
              حداقل امتیاز اعلان
            </label>
            <Input
              id="min-score"
              type="number"
              min={0}
              max={100}
              step="0.1"
              value={draft.min_score_to_notify}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  min_score_to_notify: Number(event.target.value) || 0,
                }))
              }
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">وزن‌ها</p>
              <Button type="button" size="sm" variant="outline" onClick={addWeight}>
                افزودن وزن
              </Button>
            </div>
            {weightEntries.length === 0 ? (
              <p className="text-sm text-muted-foreground">وزنی تعریف نشده است.</p>
            ) : (
              weightEntries.map(([key, value]) => (
                <div key={key} className="flex flex-wrap items-end gap-2">
                  <div className="min-w-40 flex-1 space-y-1">
                    <label className="text-xs text-muted-foreground" htmlFor={`weight-key-${key}`}>
                      کلید
                    </label>
                    <Input
                      id={`weight-key-${key}`}
                      className="dir-ltr"
                      value={key}
                      onChange={(event) => {
                        const nextKey = event.target.value.trim() || key;
                        setDraft((current) => {
                          const nextWeights: Record<string, number> = {};
                          for (const [existingKey, existingValue] of Object.entries(
                            current.weights,
                          )) {
                            if (existingKey === key) {
                              nextWeights[nextKey] = existingValue;
                            } else {
                              nextWeights[existingKey] = existingValue;
                            }
                          }
                          return { ...current, weights: nextWeights };
                        });
                      }}
                    />
                    {matchingWeightLabels[key] ? (
                      <p className="text-xs text-muted-foreground">{matchingWeightLabels[key]}</p>
                    ) : null}
                  </div>
                  <div className="w-28 space-y-1">
                    <label className="text-xs text-muted-foreground" htmlFor={`weight-val-${key}`}>
                      مقدار
                    </label>
                    <Input
                      id={`weight-val-${key}`}
                      type="number"
                      step="0.01"
                      value={value}
                      onChange={(event) => updateWeight(key, event.target.value)}
                    />
                  </div>
                  <Button type="button" size="sm" variant="ghost" onClick={() => removeWeight(key)}>
                    حذف
                  </Button>
                </div>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              disabled={updateMutation.isPending}
              onClick={() =>
                updateMutation.mutate(draft, {
                  onSuccess: () => setDraftOverride(null),
                })
              }
            >
              ذخیره پیکربندی
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={refreshMutation.isPending}
              onClick={() => refreshMutation.mutate()}
            >
              اجرای مجدد تطبیق
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
