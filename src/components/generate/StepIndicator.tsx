import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type GenerateStep = "source" | "confirm" | "type" | "generate" | "preview";

interface StepIndicatorProps {
  currentStep: GenerateStep;
  completedSteps: GenerateStep[];
  onStepClick?: (step: GenerateStep) => void;
}

const STEPS: { id: GenerateStep; label: string; number: number }[] = [
  { id: "source", label: "Source", number: 1 },
  { id: "confirm", label: "Confirm", number: 2 },
  { id: "type", label: "Type", number: 3 },
  { id: "generate", label: "Generate", number: 4 },
  { id: "preview", label: "Preview", number: 5 },
];

export const StepIndicator = ({ currentStep, completedSteps, onStepClick }: StepIndicatorProps) => {
  const currentIndex = STEPS.findIndex(s => s.id === currentStep);

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = step.id === currentStep;
          const isPast = index < currentIndex;
          const canClick = isPast || isCompleted;

          return (
            <div key={step.id} className="flex items-center flex-1 last:flex-none">
              {/* Step Circle */}
              <button
                onClick={() => canClick && onStepClick?.(step.id)}
                disabled={!canClick}
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 text-sm font-medium",
                  isCompleted && "bg-primary border-primary text-primary-foreground",
                  isCurrent && !isCompleted && "border-primary bg-primary/10 text-primary",
                  !isCurrent && !isCompleted && "border-muted-foreground/30 text-muted-foreground/50",
                  canClick && "cursor-pointer hover:scale-110"
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step.number
                )}
              </button>

              {/* Step Label - Hidden on mobile */}
              <span
                className={cn(
                  "hidden sm:block ml-2 text-sm font-medium transition-colors",
                  isCurrent && "text-foreground",
                  isCompleted && "text-primary",
                  !isCurrent && !isCompleted && "text-muted-foreground/50"
                )}
              >
                {step.label}
              </span>

              {/* Connector Line */}
              {index < STEPS.length - 1 && (
                <div className="flex-1 mx-2 sm:mx-4">
                  <div
                    className={cn(
                      "h-0.5 transition-colors duration-300",
                      index < currentIndex || isCompleted
                        ? "bg-primary"
                        : "bg-muted-foreground/20"
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
