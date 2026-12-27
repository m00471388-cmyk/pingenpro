import { type TimeRemaining } from "@/hooks/usePromotions";

interface CountdownTimerProps {
  timeRemaining: TimeRemaining;
  variant?: "default" | "compact" | "hero";
}

const CountdownTimer = ({ timeRemaining, variant = "default" }: CountdownTimerProps) => {
  const items = [
    { value: timeRemaining.days, label: "Days" },
    { value: timeRemaining.hours, label: "Hrs" },
    { value: timeRemaining.minutes, label: "Min" },
    { value: timeRemaining.seconds, label: "Sec" },
  ];

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-1 text-xs font-mono font-bold">
        {items.map((item, i) => (
          <span key={item.label}>
            {String(item.value).padStart(2, "0")}
            {i < items.length - 1 && <span className="text-primary-foreground/60">:</span>}
          </span>
        ))}
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div className="flex items-center gap-2">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <div className="bg-white/15 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[48px] text-center border border-white/10">
                <span className="text-xl font-black text-white">{String(item.value).padStart(2, "0")}</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider mt-1 text-white/60 font-medium">{item.label}</span>
            </div>
            {i < items.length - 1 && (
              <span className="text-white/40 font-bold text-lg mb-4">:</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col items-center">
          <div className="bg-foreground/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[48px] text-center">
            <span className="text-xl font-black">{String(item.value).padStart(2, "0")}</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider mt-1 opacity-70">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
