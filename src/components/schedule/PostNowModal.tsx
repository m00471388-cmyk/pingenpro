import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Pin, Plus, RefreshCw, CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from "lucide-react";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { PinData } from "@/components/generate/types";
import { MiniPinPreview } from "./MiniPinPreview";
import { CreateBoardDialog } from "./CreateBoardDialog";

interface PostNowModalProps {
  pin: PinData | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type PostingStep = "idle" | "rendering" | "validating" | "posting" | "success" | "error";

export function PostNowModal({ pin, isOpen, onClose, onSuccess }: PostNowModalProps) {
  const { boards, isMockMode, isConnected, connect, isConnecting, account, refetchBoards, createBoard, isCreatingBoard } = usePinterestAccount();
  const { postNow, isPosting } = useScheduledPins();
  
  const [selectedBoard, setSelectedBoard] = useState("");
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [postingStep, setPostingStep] = useState<PostingStep>("idle");
  const [postError, setPostError] = useState<string | null>(null);
  const [needsReconnect, setNeedsReconnect] = useState(false);
  const [postResult, setPostResult] = useState<{ is_duplicate?: boolean; rate_info?: { count: number; limit: number } } | null>(null);

  const handleRefreshBoards = async () => {
    setIsRefreshing(true);
    try {
      await refetchBoards();
    } finally {
      setIsRefreshing(false);
    }
  };

  const resetState = () => {
    setPostingStep("idle");
    setPostError(null);
    setNeedsReconnect(false);
    setPostResult(null);
  };

  const handlePostNow = async () => {
    if (!pin || !selectedBoard) return;

    resetState();
    setPostingStep("rendering");

    const board = boards.find(b => b.board_id === selectedBoard);

    try {
      setPostingStep("validating");
      // Small delay to show the step
      await new Promise(r => setTimeout(r, 300));

      setPostingStep("posting");

      const result = await postNow({
        boardId: selectedBoard,
        boardName: board?.name || "Unknown Board",
        pinterestAccountId: account?.id,
        pinElementId: pin.id,
        pinData: {
          title: pin.title,
          description: pin.description,
          imageUrl: pin.imageUrl,
          websiteUrl: pin.websiteUrl,
          websiteDisplay: pin.websiteDisplay,
          templateId: pin.templateId,
          palette: pin.palette,
          templateVariant: pin.templateVariant,
          brandName: pin.brandName,
          items: pin.items,
        },
      });

      setPostResult(result || null);
      setPostingStep("success");
      
      // Auto-close after showing success
      setTimeout(() => {
        onSuccess?.();
        onClose();
        resetState();
      }, 2000);
    } catch (err: unknown) {
      setPostingStep("error");
      const error = err as Error & { needs_reconnect?: boolean; rate_limited?: boolean };
      setPostError(error.message || "Failed to post pin");
      setNeedsReconnect(!!error.needs_reconnect);
    }
  };

  const handleClose = () => {
    onClose();
    resetState();
  };

  if (!pin) return null;

  const templateDisplayName = pin.templateId?.replace("premium-", "").replace(/-/g, " ") || "Template";

  const isProcessing = postingStep !== "idle" && postingStep !== "success" && postingStep !== "error";

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <DialogContent className="sm:max-w-[450px] bg-background border-border shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Pin className="h-5 w-5 text-primary" />
              Post to Pinterest
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Post this pin immediately to your Pinterest board
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Pin Preview */}
            <div className="flex gap-4 p-3 rounded-lg bg-muted/50 border">
              <MiniPinPreview pin={pin} size="lg" />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm line-clamp-2 text-foreground break-words">{pin.title}</h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 break-words">{pin.description}</p>
                {pin.templateId && (
                  <Badge variant="secondary" className="mt-2 text-xs">
                    {templateDisplayName}
                  </Badge>
                )}
              </div>
            </div>

            {/* Posting Progress Steps */}
            {postingStep !== "idle" && (
              <div className="space-y-2 p-3 rounded-lg border bg-muted/30">
                <StepItem label="Rendering pin design" status={postingStep === "rendering" ? "active" : "done"} />
                <StepItem label="Validating account & limits" status={postingStep === "validating" ? "active" : postingStep === "posting" || postingStep === "success" ? "done" : postingStep === "error" ? "error" : "pending"} />
                <StepItem label="Posting to Pinterest" status={postingStep === "posting" ? "active" : postingStep === "success" ? "done" : postingStep === "error" ? "error" : "pending"} />
              </div>
            )}

            {/* Success Message */}
            {postingStep === "success" && (
              <div className="p-3 rounded-lg border border-green-500/30 bg-green-500/10 text-sm">
                <div className="flex items-center gap-2 text-green-600 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  Pin posted successfully!
                </div>
                {postResult?.is_duplicate && (
                  <p className="text-xs text-yellow-600 mt-1 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    This pin was already posted to this board recently.
                  </p>
                )}
                {postResult?.rate_info && (
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" />
                    {postResult.rate_info.count}/{postResult.rate_info.limit} pins posted this hour
                  </p>
                )}
              </div>
            )}

            {/* Error Message */}
            {postingStep === "error" && postError && (
              <div className="p-3 rounded-lg border border-destructive/30 bg-destructive/10 text-sm">
                <div className="flex items-center gap-2 text-destructive font-medium">
                  <XCircle className="h-4 w-4" />
                  {postError}
                </div>
                <div className="flex gap-2 mt-2">
                  {needsReconnect && (
                    <Button size="sm" variant="outline" onClick={() => { handleClose(); }}>
                      Go to Profile
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => { resetState(); }}>
                    Try Again
                  </Button>
                </div>
              </div>
            )}

            {/* Connect Pinterest if not connected */}
            {!isConnected && postingStep === "idle" ? (
              <div className="p-4 rounded-lg bg-muted/50 border text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Connect your Pinterest account to post pins
                </p>
                <Button onClick={() => connect()} disabled={isConnecting} className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  {isConnecting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Pin className="h-4 w-4 mr-2" />
                  )}
                  Connect Pinterest
                </Button>
              </div>
            ) : isConnected && postingStep === "idle" ? (
              <>
                {/* Board Selection */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground">Pinterest Board</Label>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleRefreshBoards}
                        disabled={isRefreshing}
                        className="h-7 px-2"
                      >
                        <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowCreateBoard(true)}
                        className="h-7 px-2"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <Select value={selectedBoard} onValueChange={setSelectedBoard}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select a board" />
                    </SelectTrigger>
                    <SelectContent>
                      {boards.map((board) => (
                        <SelectItem key={board.board_id} value={board.board_id}>
                          {board.name} ({board.pin_count} pins)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

              </>
            ) : null}
          </div>

          {postingStep === "idle" && (
            <DialogFooter className="border-t pt-4">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handlePostNow}
                disabled={!selectedBoard || isProcessing || !isConnected}
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Pin className="h-4 w-4 mr-2" />
                )}
                Post Now
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      <CreateBoardDialog
        isOpen={showCreateBoard}
        onClose={() => setShowCreateBoard(false)}
        onCreateBoard={createBoard}
        isCreating={isCreatingBoard}
      />
    </>
  );
}

function StepItem({ label, status }: { label: string; status: "pending" | "active" | "done" | "error" }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      {status === "active" && <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />}
      {status === "done" && <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />}
      {status === "error" && <XCircle className="h-3.5 w-3.5 text-destructive" />}
      {status === "pending" && <div className="h-3.5 w-3.5 rounded-full border border-muted-foreground/30" />}
      <span className={status === "active" ? "text-foreground font-medium" : status === "done" ? "text-muted-foreground" : status === "error" ? "text-destructive" : "text-muted-foreground/50"}>
        {label}
      </span>
    </div>
  );
}
