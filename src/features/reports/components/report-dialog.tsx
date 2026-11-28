"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { authRoutes } from "@/constants/routes";
import { reportReasonLabels } from "@/features/administration/utils/labels";
import { useCreateReportMutation } from "@/features/reports/hooks/use-reports";
import type { ReportReason, ReportTargetType } from "@/features/reports/types/report.types";
import { tokenStore } from "@/lib/api/token-store";

interface ReportDialogProps {
  targetType: ReportTargetType;
  targetId: string;
  loginNextPath?: string;
}

export function ReportDialog({ targetType, targetId, loginNextPath }: ReportDialogProps) {
  const createMutation = useCreateReportMutation();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>("spam");
  const [details, setDetails] = useState("");

  if (!tokenStore.hasSession()) {
    return (
      <Button asChild variant="ghost" size="sm">
        <Link
          href={`${authRoutes.login}${loginNextPath ? `?next=${encodeURIComponent(loginNextPath)}` : ""}`}
        >
          گزارش تخلف (نیاز به ورود)
        </Link>
      </Button>
    );
  }

  if (!open) {
    return (
      <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(true)}>
        گزارش تخلف
      </Button>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border border-border p-3">
      <Select value={reason} onValueChange={(value) => setReason(value as ReportReason)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(reportReasonLabels) as ReportReason[]).map((value) => (
            <SelectItem key={value} value={value}>
              {reportReasonLabels[value]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Textarea
        placeholder="جزئیات (اختیاری)"
        value={details}
        onChange={(event) => setDetails(event.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          disabled={createMutation.isPending}
          onClick={() =>
            createMutation.mutate(
              {
                target_type: targetType,
                target_id: targetId,
                reason,
                details: details.trim() || undefined,
              },
              { onSuccess: () => setOpen(false) },
            )
          }
        >
          ارسال گزارش
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => setOpen(false)}>
          انصراف
        </Button>
      </div>
    </div>
  );
}
