import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  ImageIcon, 
  Loader2, 
  Wand2, 
  Download,
  Globe,
  FileText,
  Layers
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SEOGenerator = () => {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageType, setImageType] = useState<"page" | "blog" | "pin">("page");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const generateMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke("generate-og-image", {
        body: {
          title,
          description,
          type: imageType,
        },
      });

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl);
        toast({
          title: "Image Generated!",
          description: "Your OG image has been created successfully.",
        });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const downloadImage = () => {
    if (!generatedImage) return;
    
    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `og-image-${imageType}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({ title: "Download Started" });
  };

  const typeDescriptions = {
    page: "General website Open Graph image for social sharing",
    blog: "Blog post header image with article styling",
    pin: "Pinterest-optimized image for pin sharing",
  };

  return (
    <AdminLayout title="SEO Image Generator" description="Generate Open Graph images, blog thumbnails, and Pinterest graphics with AI">
      <div className="max-w-4xl space-y-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-5 w-5" />
                Generate Image
              </CardTitle>
              <CardDescription>
                Enter your content details and let AI create the perfect image
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Image Type</Label>
                <Select value={imageType} onValueChange={(v) => setImageType(v as typeof imageType)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="page">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Page OG Image
                      </div>
                    </SelectItem>
                    <SelectItem value="blog">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Blog Featured Image
                      </div>
                    </SelectItem>
                    <SelectItem value="pin">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4" />
                        Pinterest Image
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {typeDescriptions[imageType]}
                </p>
              </div>

              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter the title or headline..."
                />
              </div>

              <div className="space-y-2">
                <Label>Description (optional)</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the content..."
                  rows={3}
                />
              </div>

              <Button
                onClick={() => generateMutation.mutate()}
                disabled={!title || generateMutation.isPending}
                className="w-full bg-gradient-to-r from-primary to-accent"
              >
                {generateMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Wand2 className="h-4 w-4 mr-2" />
                )}
                Generate Image
              </Button>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Preview
              </CardTitle>
              <CardDescription>
                {generatedImage 
                  ? "Your generated image is ready" 
                  : "Generated image will appear here"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="aspect-video rounded-lg border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-muted"
              >
                {generateMutation.isPending ? (
                  <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Generating image...</p>
                  </div>
                ) : generatedImage ? (
                  <img 
                    src={generatedImage} 
                    alt="Generated OG" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <ImageIcon className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No image generated yet</p>
                  </div>
                )}
              </div>

              {generatedImage && (
                <div className="flex gap-2 mt-4">
                  <Button
                    onClick={downloadImage}
                    className="flex-1"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PNG
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedImage);
                      toast({ title: "Copied to clipboard" });
                    }}
                  >
                    Copy URL
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use Generated Images</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2">Page OG Images</h4>
                <p className="text-sm text-muted-foreground">
                  Upload to your site and add the URL to your page's meta tags:
                </p>
                <code className="text-xs block mt-2 p-2 bg-background rounded">
                  {`<meta property="og:image" content="URL">`}
                </code>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2">Blog Featured Images</h4>
                <p className="text-sm text-muted-foreground">
                  Use as the featured image for your blog posts. Upload via Blog Admin.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-semibold mb-2">Pinterest Images</h4>
                <p className="text-sm text-muted-foreground">
                  Download and upload directly to Pinterest or use in the Pin Generator.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default SEOGenerator;
