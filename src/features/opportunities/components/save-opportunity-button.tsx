"use client";

import { Button } from "@/components/ui/button";
import {
  useSaveOpportunityMutation,
  useSavedOpportunitiesQuery,
  useUnsaveOpportunityMutation,
} from "@/features/opportunities/hooks/use-saved-opportunities";

interface SaveOpportunityButtonProps {
  opportunityId: number;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export function SaveOpportunityButton({
  opportunityId,
  variant = "outline",
  size = "default",
}: SaveOpportunityButtonProps) {
  const savedQuery = useSavedOpportunitiesQuery();
  const saveMutation = useSaveOpportunityMutation();
  const unsaveMutation = useUnsaveOpportunityMutation();

  const isSaved = (savedQuery.data ?? []).some((item) => item.id === opportunityId);
  const pending = saveMutation.isPending || unsaveMutation.isPending;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      disabled={pending || savedQuery.isLoading}
      onClick={() => {
        if (isSaved) {
          unsaveMutation.mutate(opportunityId);
          return;
        }
        saveMutation.mutate(opportunityId);
      }}
    >
      {isSaved ? "حذف از ذخیره‌شده‌ها" : "ذخیره فرصت"}
    </Button>
  );
}
