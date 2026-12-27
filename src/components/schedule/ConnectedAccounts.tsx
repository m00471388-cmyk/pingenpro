import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Loader2, Link2, Unlink, CheckCircle2, ExternalLink, RefreshCw, Plus, Layout } from "lucide-react";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { CreateBoardDialog } from "./CreateBoardDialog";

export function ConnectedAccounts() {
  const { 
    account, 
    isConnected, 
    isMockMode, 
    isLoading, 
    boards,
    boardsLoading,
    connect, 
    disconnect, 
    isConnecting, 
    isDisconnecting,
    refetchBoards,
    createBoard,
    isCreatingBoard,
  } = usePinterestAccount();
  
  const { pendingCount, postedCount } = useScheduledPins();
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshBoards = async () => {
    setIsRefreshing(true);
    try {
      await refetchBoards();
    } finally {
      setIsRefreshing(false);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-primary" />
            Connected Accounts
          </CardTitle>
          <CardDescription>
            Connect your Pinterest account to schedule and auto-post pins
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isConnected && account ? (
            <div className="space-y-4">
              {/* Account Info */}
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border min-w-0 overflow-hidden">
                <Avatar className="h-12 w-12 shrink-0">
                  <AvatarImage src={account.profile_image || undefined} />
                  <AvatarFallback className="bg-gradient-to-br from-[#E60023] to-[#BD081C] text-white font-bold">
                    P
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold truncate">{account.username}</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Connected
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {boards.length} boards available
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => disconnect()}
                  disabled={isDisconnecting}
                  className="text-destructive hover:text-destructive shrink-0"
                >
                  {isDisconnecting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Unlink className="h-4 w-4 mr-1" />
                      Disconnect
                    </>
                  )}
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/30 border text-center">
                  <p className="text-2xl font-bold text-primary">{pendingCount}</p>
                  <p className="text-xs text-muted-foreground">Scheduled</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border text-center">
                  <p className="text-2xl font-bold text-green-600">{postedCount}</p>
                  <p className="text-xs text-muted-foreground">Posted</p>
                </div>
              </div>

              <Separator />

              {/* Boards - Full List */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <Layout className="h-4 w-4 text-muted-foreground" />
                    Your Boards ({boards.length})
                  </h4>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRefreshBoards}
                      disabled={isRefreshing || boardsLoading}
                      className="h-8 px-2"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowCreateBoard(true)}
                      className="h-8 px-3"
                    >
                      <Plus className="h-3.5 w-3.5 mr-1" />
                      New Board
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto overflow-x-hidden">
                  {boards.map((board) => (
                    <div 
                      key={board.board_id} 
                      className="flex items-center gap-2 p-2 rounded-md bg-muted/30 border text-xs"
                    >
                      <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0">
                        {board.thumbnail_url ? (
                          <img src={board.thumbnail_url} alt="" className="w-full h-full rounded object-cover" />
                        ) : (
                          <Layout className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{board.name}</p>
                        <p className="text-muted-foreground">{board.pin_count} pins</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.location.href = "/scheduled"}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Scheduled Pins
              </Button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#E60023] to-[#BD081C] flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Connect Pinterest</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Schedule pins and auto-post to your Pinterest boards.
                </p>
              </div>
              <Button 
                onClick={() => connect()} 
                disabled={isConnecting}
                className="bg-gradient-to-r from-[#E60023] to-[#BD081C] hover:opacity-90"
              >
                {isConnecting ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Link2 className="h-4 w-4 mr-2" />
                )}
                Connect Pinterest Account
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <CreateBoardDialog
        isOpen={showCreateBoard}
        onClose={() => setShowCreateBoard(false)}
        onCreateBoard={createBoard}
        isCreating={isCreatingBoard}
      />
    </>
  );
}