import { toast } from "@/hooks/use-toast";

interface ErrorHandlerOptions {
  /** Context description for console logging */
  context?: string;
  /** Show admin-level detail (raw error) */
  isAdmin?: boolean;
}

const ERROR_MAP: [RegExp, { message: string; title: string }][] = [
  [/fetch|network|ECONNREFUSED|ERR_CONNECTION/i, { title: "Connection Error", message: "Please check your internet connection and try again." }],
  [/timeout|timed out|ETIMEDOUT/i, { title: "Request Timeout", message: "The request took too long. Please try again in a moment." }],
  [/rate.?limit|429|too many/i, { title: "Slow Down", message: "Too many requests. Please wait a moment before trying again." }],
  [/unauthorized|401|not authenticated/i, { title: "Session Expired", message: "Please log in again to continue." }],
  [/forbidden|403/i, { title: "Access Denied", message: "You don't have permission for this action." }],
  [/not found|404/i, { title: "Not Found", message: "The requested resource could not be found." }],
  [/5\d{2}|server error|internal/i, { title: "Server Error", message: "Something went wrong on our end. We're looking into it." }],
  [/json|parse|syntax/i, { title: "Unexpected Response", message: "We received an unexpected response. Please try again." }],
  [/No results generated|No pins generated/i, { title: "Generation Failed", message: "AI couldn't generate results. Try a different keyword or try again." }],
  [/AI credits exhausted|402/i, { title: "Credits Exhausted", message: "AI credits have been used up. Please add more to continue." }],
  [/AI generation failed/i, { title: "AI Unavailable", message: "The AI service is temporarily unavailable. Please try again shortly." }],
];

function getUserFriendlyMessage(error: unknown): { title: string; message: string } {
  const rawMessage = error instanceof Error ? error.message : String(error);
  for (const [pattern, friendly] of ERROR_MAP) {
    if (pattern.test(rawMessage)) return friendly;
  }
  return { title: "Something Went Wrong", message: "An unexpected error occurred. Please try again." };
}

/**
 * Handle edge function / API errors with professional styled toasts.
 * Logs detailed error to console; shows clean message to user.
 */
export function handleError(error: unknown, options: ErrorHandlerOptions = {}) {
  const { context = "Operation", isAdmin = false } = options;
  const rawMessage = error instanceof Error ? error.message : String(error);
  const { title, message } = getUserFriendlyMessage(error);

  // Always log full detail to console
  console.error(`[${context}]`, error);

  toast({
    title,
    description: isAdmin ? `${message}\n\nDetail: ${rawMessage}` : message,
    variant: "destructive",
  });
}

/**
 * Show a success toast with consistent styling.
 */
export function showSuccess(title: string, description?: string) {
  toast({ title, description, variant: "success" as any });
}

/**
 * Show a warning toast.
 */
export function showWarning(title: string, description?: string) {
  toast({ title, description, variant: "warning" as any });
}

/**
 * Show an info toast.
 */
export function showInfo(title: string, description?: string) {
  toast({ title, description, variant: "info" as any });
}

export { getUserFriendlyMessage };
