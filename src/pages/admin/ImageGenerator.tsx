import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Image, 
  Loader2, 
  Download, 
  Sparkles,
  Globe,
  FileImage,
  Pin,
  RefreshCw,
  CheckCircle
} from "lucide-react";

type ImageType = "favicon" | "og" | "blog_thumbnail" | "pin";
type ImageStyle = "modern" | "minimal" | "bold" | "gradient";

interface GeneratedImage {
  type: ImageType;
  imageUrl: string;
  prompt: string;
}

const ImageGenerator = () => {
  const { toast } = useToast();
  const [siteName, setSiteName] = useState("PinGenerator");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Pinterest Tips");
  const [style, setStyle] = useState<ImageStyle>("modern");
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [activeTab, setActiveTab] = useState<ImageType>("favicon");

  const generateMutation = useMutation({
    mutationFn: async (type: ImageType) => {
      const { data, error } = await supabase.functions.invoke("generate-branded-image", {
        body: { 
          type, 
          title: title || `${category} - ${siteName}`,
          category, 
          style, 
          siteName 
        },
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);
      return data as GeneratedImage;
    },
    onSuccess: (data) => {
      setGeneratedImages(prev => {
        const filtered = prev.filter(img => img.type !== data.type);
        return [...filtered, data];
      });
      toast({
        title: "Image Generated!",
        description: `Your ${data.type.replace("_", " ")} has been created.`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const generateAllMutation = useMutation({
    mutationFn: async () => {
      const types: ImageType[] = ["favicon", "og", "blog_thumbnail", "pin"];
      const results: GeneratedImage[] = [];
      
      for (const type of types) {
        const { data, error } = await supabase.functions.invoke("generate-branded-image", {
          body: { 
            type, 
            title: title || `${category} - ${siteName}`,
            category, 
            style, 
            siteName 
          },
        });

        if (error) throw error;
        if (data.error) throw new Error(data.error);
        results.push(data);
      }
      
      return results;
    },
    onSuccess: (results) => {
      setGeneratedImages(results);
      toast({
        title: "All Images Generated!",
        description: "Your complete brand asset set is ready.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDownload = (imageUrl: string, type: string) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${siteName.toLowerCase().replace(/\s+/g, "-")}-${type}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({ title: "Download Started" });
  };

  const imageTypeInfo = {
    favicon: { icon: Image, label: "Favicon", desc: "32x32 icon for browser tabs" },
    og: { icon: Globe, label: "Open Graph", desc: "1200x630 for social sharing" },
    blog_thumbnail: { icon: FileImage, label: "Blog Thumbnail", desc: "Featured image for articles" },
    pin: { icon: Pin, label: "Pinterest Pin", desc: "Vertical pin design" },
  };

  return (
    <AdminLayout title="AI Image Generator" description="Create branded images with AI">
      <div className="space-y-8">
        {/* Header Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            AI Image Generator
          </div>
        </div>

        <div className="grid lg:grid-cols-[350px_1fr] gap-8">
          {/* Settings Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Brand Settings</CardTitle>
              <CardDescription>Configure your branding for generated images</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">Site Name</Label>
                <Input
                  id="siteName"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="PinGenerator"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Content Title (optional)</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="10 Pinterest Marketing Tips"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pinterest Tips">Pinterest Tips</SelectItem>
                    <SelectItem value="Pin Design">Pin Design</SelectItem>
                    <SelectItem value="Pinterest SEO">Pinterest SEO</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Blogging">Blogging</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Visual Style</Label>
                <Select value={style} onValueChange={(v) => setStyle(v as ImageStyle)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="modern">Modern Clean</SelectItem>
                    <SelectItem value="minimal">Minimalist</SelectItem>
                    <SelectItem value="bold">Bold & Vibrant</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4 space-y-3">
                <Button
                  onClick={() => generateAllMutation.mutate()}
                  disabled={generateAllMutation.isPending || generateMutation.isPending}
                  className="w-full bg-gradient-to-r from-primary to-accent"
                >
                  {generateAllMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Sparkles className="h-4 w-4 mr-2" />
                  )}
                  Generate All Images
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Creates favicon, OG image, blog thumbnail, and pin
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Preview Area */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Generated Images</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ImageType)}>
                <TabsList className="grid grid-cols-4 mb-6">
                  {(Object.keys(imageTypeInfo) as ImageType[]).map((type) => {
                    const info = imageTypeInfo[type];
                    const hasImage = generatedImages.some(img => img.type === type);
                    return (
                      <TabsTrigger key={type} value={type} className="relative gap-1.5">
                        <info.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{info.label}</span>
                        {hasImage && (
                          <CheckCircle className="h-3 w-3 text-green-500 absolute -top-1 -right-1" />
                        )}
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                {(Object.keys(imageTypeInfo) as ImageType[]).map((type) => {
                  const info = imageTypeInfo[type];
                  const image = generatedImages.find(img => img.type === type);
                  
                  return (
                    <TabsContent key={type} value={type} className="mt-0">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold flex items-center gap-2">
                              <info.icon className="h-5 w-5 text-primary" />
                              {info.label}
                            </h3>
                            <p className="text-sm text-muted-foreground">{info.desc}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => generateMutation.mutate(type)}
                              disabled={generateMutation.isPending}
                            >
                              {generateMutation.isPending && generateMutation.variables === type ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <RefreshCw className="h-4 w-4" />
                              )}
                              <span className="ml-1 hidden sm:inline">
                                {image ? "Regenerate" : "Generate"}
                              </span>
                            </Button>
                            {image && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownload(image.imageUrl, type)}
                              >
                                <Download className="h-4 w-4" />
                                <span className="ml-1 hidden sm:inline">Download</span>
                              </Button>
                            )}
                          </div>
                        </div>

                        <div className={`
                          rounded-xl border-2 border-dashed overflow-hidden bg-muted/30 
                          flex items-center justify-center
                          ${type === "favicon" ? "aspect-square max-w-[200px]" : ""}
                          ${type === "og" ? "aspect-[1200/630]" : ""}
                          ${type === "blog_thumbnail" ? "aspect-video" : ""}
                          ${type === "pin" ? "aspect-[2/3] max-w-[300px]" : ""}
                        `}>
                          {image ? (
                            <img
                              src={image.imageUrl}
                              alt={`${info.label} preview`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-8">
                              <info.icon className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                              <p className="text-muted-foreground">
                                Click Generate to create your {info.label.toLowerCase()}
                              </p>
                            </div>
                          )}
                        </div>

                        {image && (
                          <Badge variant="secondary" className="text-xs">
                            AI Generated • {new Date().toLocaleDateString()}
                          </Badge>
                        )}
                      </div>
                    </TabsContent>
                  );
                })}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Generated Images Gallery */}
        {generatedImages.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>All Generated Assets</CardTitle>
              <CardDescription>Your complete brand asset library</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {generatedImages.map((img) => {
                  const info = imageTypeInfo[img.type];
                  return (
                    <div key={img.type} className="group relative">
                      <div className="rounded-lg overflow-hidden border bg-muted aspect-square">
                        <img
                          src={img.imageUrl}
                          alt={info.label}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleDownload(img.imageUrl, img.type)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm font-medium mt-2 text-center">{info.label}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
};

export default ImageGenerator;
