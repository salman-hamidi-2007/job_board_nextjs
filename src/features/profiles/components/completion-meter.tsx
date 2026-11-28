interface CompletionMeterProps {
  percent: number;
}

export function CompletionMeter({ percent }: CompletionMeterProps) {
  const value = Math.max(0, Math.min(100, percent));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">تکمیل پروفایل</span>
        <span className="font-medium tabular-nums">{value.toLocaleString("fa-IR")}٪</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
