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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Plus } from "lucide-react";

interface CreateBoardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateBoard: (data: { boardName: string; boardDescription?: string; boardPrivacy?: string }) => void;
  isCreating: boolean;
}

export function CreateBoardDialog({ isOpen, onClose, onCreateBoard, isCreating }: CreateBoardDialogProps) {
  const [boardName, setBoardName] = useState("");
  const [boardDescription, setBoardDescription] = useState("");
  const [boardPrivacy, setBoardPrivacy] = useState("PUBLIC");

  const handleCreate = () => {
    if (!boardName.trim()) return;
    onCreateBoard({ 
      boardName: boardName.trim(), 
      boardDescription: boardDescription.trim(), 
      boardPrivacy 
    });
    setBoardName("");
    setBoardDescription("");
    setBoardPrivacy("PUBLIC");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Create New Board
          </DialogTitle>
          <DialogDescription>
            Create a new Pinterest board to organize your pins
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="boardName">Board Name *</Label>
            <Input
              id="boardName"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
              placeholder="e.g., Travel Inspiration"
              maxLength={50}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="boardDescription">Description</Label>
            <Textarea
              id="boardDescription"
              value={boardDescription}
              onChange={(e) => setBoardDescription(e.target.value)}
              placeholder="What is this board about?"
              rows={2}
              maxLength={500}
            />
          </div>

          <div className="space-y-2">
            <Label>Privacy</Label>
            <Select value={boardPrivacy} onValueChange={setBoardPrivacy}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PUBLIC">Public</SelectItem>
                <SelectItem value="SECRET">Secret</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={handleCreate}
            disabled={!boardName.trim() || isCreating}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            {isCreating ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Plus className="h-4 w-4 mr-2" />
            )}
            Create Board
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}