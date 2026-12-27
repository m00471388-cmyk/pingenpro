import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PinterestCallback() {
  const [status, setStatus] = useState<"success" | "error" | "loading">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("pinterest_connected");
    const err = params.get("pinterest_error");

    if (s === "true") {
      setStatus("success");
      // Notify opener window
      if (window.opener) {
        try {
          window.opener.postMessage({ type: "pinterest_oauth_result", success: true }, "*");
        } catch {}
      }
      // Auto-close after 2s
      setTimeout(() => { try { window.close(); } catch {} }, 2000);
    } else if (err) {
      setStatus("error");
      setErrorMsg(err);
      if (window.opener) {
        try {
          window.opener.postMessage({ type: "pinterest_oauth_result", success: false, error: err }, "*");
        } catch {}
      }
    } else {
      setStatus("loading");
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-sm w-full text-center space-y-6">
        {status === "success" && (
          <>
            <div className="mx-auto w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold">Pinterest Connected!</h1>
            <p className="text-muted-foreground text-sm">
              Your account has been linked successfully. This window will close automatically.
            </p>
            <Button onClick={() => { try { window.close(); } catch {} }} className="w-full gap-2">
              <X className="h-4 w-4" />
              Close Window
            </Button>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mx-auto w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <XCircle className="h-10 w-10 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold">Connection Failed</h1>
            <p className="text-muted-foreground text-sm">
              {errorMsg || "Something went wrong. Please try again."}
            </p>
            <Button variant="outline" onClick={() => { try { window.close(); } catch {} }} className="w-full gap-2">
              <X className="h-4 w-4" />
              Close Window
            </Button>
          </>
        )}

        {status === "loading" && (
          <>
            <div className="mx-auto w-20 h-20 rounded-full bg-muted flex items-center justify-center animate-pulse">
              <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
            <h1 className="text-xl font-semibold">Connecting...</h1>
            <p className="text-muted-foreground text-sm">Please wait while we connect your Pinterest account.</p>
          </>
        )}
      </div>
    </div>
  );
}
