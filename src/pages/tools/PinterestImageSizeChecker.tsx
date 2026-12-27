import { useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Image, Upload, CheckCircle2, XCircle, AlertCircle, HelpCircle, Target, TrendingUp, Zap, Type, FileText, Hash, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildWebApplication } from "@/lib/structuredData";

interface ImageCheck {
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
  isPinterestOptimal: boolean;
  recommendation: string;
}

const PinterestImageSizeChecker = () => {
  const [imageChecks, setImageChecks] = useState<ImageCheck[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const checkImage = (file: File) => {
    const img = new window.Image();
    img.onload = () => {
      const width = img.width;
      const height = img.height;
      const ratio = height / width;
      let aspectRatio = `${width}:${height}`;
      if (Math.abs(ratio - 1.5) < 0.1) aspectRatio = "2:3";
      else if (Math.abs(ratio - 2.1) < 0.1) aspectRatio = "1:2.1";
      else if (Math.abs(ratio - 1) < 0.1) aspectRatio = "1:1";
      const isPinterestOptimal = width >= 600 && width <= 1500 && ratio >= 1.5 && ratio <= 2.1;
      let recommendation = "";
      if (width < 600) recommendation = "Width should be at least 600px";
      else if (width > 1500) recommendation = "Consider resizing to 1000px width";
      else if (ratio < 1.5) recommendation = "Image is too wide — try 2:3 ratio";
      else if (ratio > 2.1) recommendation = "Image is too tall — max 1:2.1 ratio";
      else recommendation = "Perfect for Pinterest!";
      setImageChecks(prev => {
        const newChecks = [...prev, { name: file.name, width, height, aspectRatio, isPinterestOptimal, recommendation }];
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
        return newChecks;
      });
    };
    img.src = URL.createObjectURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    Array.from(e.dataTransfer.files).filter(f => f.type.startsWith("image/")).forEach(checkImage);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).forEach(checkImage);
  };

  const clearResults = () => setImageChecks([]);

  const pinterestSizes = [
    { name: "Standard Pin", size: "1000 × 1500 px", ratio: "2:3", recommended: true, h: 90 },
    { name: "Long Pin", size: "1000 × 2100 px", ratio: "1:2.1", recommended: false, h: 126 },
    { name: "Square Pin", size: "1000 × 1000 px", ratio: "1:1", recommended: false, h: 60 },
    { name: "Infographic", size: "600 × 1260 px", ratio: "1:2.1", recommended: false, h: 126 },
  ];

  const faqs = [
    { question: "What is the best image size for Pinterest pins?", answer: "The optimal Pinterest pin size is 1000 x 1500 pixels (2:3 aspect ratio). Pinterest recommends a minimum width of 600px." },
    { question: "Does image size affect Pinterest ranking?", answer: "Yes! Pinterest's algorithm favors high-quality, properly-sized images. 2:3 pins take up more space in the feed." },
    { question: "Can I use square images on Pinterest?", answer: "Yes, but they're not optimal. Square images take up less space in the feed." },
    { question: "What file formats does Pinterest support?", answer: "Pinterest supports JPG, PNG, GIF, and WebP formats. Keep file sizes under 20MB." },
    { question: "How do I resize images without losing quality?", answer: "Use tools like Canva, Photoshop, or free tools like GIMP. Start with high-resolution source images." }
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-image-size-checker" title="Pinterest Image Size Checker | Free Pin Dimension Tool" description="Check if your images are the right size for Pinterest. Free tool to verify dimensions, aspect ratio, and get recommendations for optimal pin sizes." />
      <StructuredData data={buildWebApplication({ name: "Pinterest Image Size Checker", description: "Check if your images are the right size for Pinterest. Free tool to verify dimensions and aspect ratios.", url: `${window.location.origin}/pinterest-image-size-checker`, category: "UtilityApplication" })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* ═══ HERO WITH DIMENSION LINES ═══ */}
        <section className="landing-hero min-h-[45vh] md:min-h-[60vh] flex items-center justify-center relative pt-40 md:pt-44 pb-20 md:pb-28 px-4">
          {/* Decorative dimension lines */}
          <div className="hidden md:block absolute left-[10%] top-1/3 bottom-1/3 border-l-2 border-dashed border-primary/15">
            <span className="absolute -left-1 top-0 w-2 h-0.5 bg-primary/15" />
            <span className="absolute -left-1 bottom-0 w-2 h-0.5 bg-primary/15" />
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-[10px] text-primary/30 font-mono -rotate-90">1500px</span>
          </div>
          <div className="hidden md:block absolute right-[10%] top-[40%] w-24 border-t-2 border-dashed border-primary/15">
            <span className="absolute right-0 -top-1 h-2 w-0.5 bg-primary/15" />
            <span className="absolute left-0 -top-1 h-2 w-0.5 bg-primary/15" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-5 text-[10px] text-primary/30 font-mono">1000px</span>
          </div>

          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-card/80 backdrop-blur-sm text-primary text-xs md:text-sm font-medium mb-4 md:mb-6 border border-primary/20 shadow-sm">
              <Ruler className="w-4 h-4" /> Free Tool — No Sign-up Required
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-5 text-foreground tracking-tight leading-[1.1]">
              Image Size<br /><span className="gradient-text">Checker</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed px-2">
              Drop your images to instantly check if they're optimized for Pinterest. Get dimension and aspect ratio feedback.
            </p>
          </div>
        </section>

        {/* ═══ UPLOAD ZONE — Animated border ═══ */}
        <section className="px-4 -mt-12 md:-mt-16 relative z-20 pb-12">
          <div className="container mx-auto max-w-2xl">
            <div
              className={`tool-input-card border-2 border-dashed text-center p-8 md:p-12 transition-all cursor-pointer ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-border/50 hover:border-primary/30"}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("file-upload")?.click()}
              style={isDragging ? {} : {}}
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-5">
                <Upload className={`w-8 h-8 text-primary ${isDragging ? "animate-bounce" : ""}`} />
              </div>
              <h3 className="font-bold text-lg mb-2 text-foreground">Drag & drop images here</h3>
              <p className="text-sm text-muted-foreground mb-5">or click anywhere to select files</p>
              <input type="file" accept="image/*" multiple onChange={handleFileSelect} className="hidden" id="file-upload" />
              <div className="flex items-center justify-center gap-2">
                {["JPG", "PNG", "GIF", "WebP"].map(fmt => (
                  <span key={fmt} className="px-2.5 py-1 rounded-full bg-muted text-[10px] font-medium text-muted-foreground">{fmt}</span>
                ))}
              </div>
            </div>

            {/* ═══ RESULTS ═══ */}
            <div ref={resultRef} className="scroll-mt-24">
              {imageChecks.length > 0 && (
                <div className="mt-8 stagger-enter">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-foreground">Results ({imageChecks.length})</h2>
                    <Button variant="ghost" size="sm" onClick={clearResults} className="text-xs">Clear All</Button>
                  </div>
                  <div className="space-y-3">
                    {imageChecks.map((check, index) => (
                      <div key={index} className="bg-card rounded-2xl p-5 border flex items-center gap-4 hover:shadow-md transition-shadow">
                        {/* Mini pin preview */}
                        <div className={`w-10 h-14 rounded-lg border-2 shrink-0 flex items-center justify-center text-[8px] font-mono ${check.isPinterestOptimal ? "border-emerald-500 bg-emerald-50" : "border-amber-500 bg-amber-50"}`}>
                          {check.aspectRatio}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {check.isPinterestOptimal ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />}
                            <p className="font-medium truncate text-foreground text-sm">{check.name}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-muted-foreground">{check.width} × {check.height} px</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${check.isPinterestOptimal ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>
                              {check.recommendation}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ═══ WHY SIZE MATTERS — Stat bars ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Why Image Size Matters</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">Properly sized images get more visibility, engagement, and clicks.</p>
            <div className="space-y-4">
              {[
                { icon: Target, label: "Feed Visibility", stat: "2x more space", desc: "Vertical pins take up more room in the feed, increasing engagement chances.", pct: 90, color: "bg-blue-500" },
                { icon: TrendingUp, label: "Algorithm Preference", stat: "Higher ranking", desc: "Pinterest favors properly formatted, high-quality images in distribution.", pct: 75, color: "bg-emerald-500" },
                { icon: Zap, label: "Mobile Experience", stat: "80%+ mobile users", desc: "Proper sizing ensures perfect display on all mobile devices.", pct: 85, color: "bg-amber-500" },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 border hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground">{item.label}</h3>
                        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full">{item.stat}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SIZE GUIDE — Perspective cards ═══ */}
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Pinterest Image Size Guide</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">The optimal dimensions for every pin format.</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {pinterestSizes.map((size, index) => (
                <div key={index} className={`bg-card rounded-2xl p-5 border text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 ${size.recommended ? "ring-2 ring-primary/20 border-primary/30" : ""}`}>
                  <div className={`w-16 mx-auto bg-gradient-to-b ${size.recommended ? "from-primary/20 to-primary/5" : "from-muted to-muted/50"} border rounded-xl mb-4 flex items-center justify-center`} style={{ height: size.h * 0.7 }}>
                    <span className="text-[10px] font-mono text-muted-foreground">{size.ratio}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className="font-bold text-sm text-foreground">{size.name}</span>
                    {size.recommended && <span className="text-[9px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">BEST</span>}
                  </div>
                  <p className="text-xs font-mono text-muted-foreground">{size.size}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ COMMON MISTAKES — Alternating flow ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Common Image Size Mistakes</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">Avoid these mistakes to maximize your pin performance.</p>
            <div className="space-y-4">
              {[
                { mistake: "Using horizontal/landscape images", fix: "Crop to vertical 2:3 format" },
                { mistake: "Images too small (under 600px wide)", fix: "Use source images at least 1000px wide" },
                { mistake: "Blurry or pixelated images", fix: "Start with high-resolution source files" },
                { mistake: "Inconsistent sizing across pins", fix: "Create templates with fixed dimensions" },
                { mistake: "File size too large (slow loading)", fix: "Compress images before uploading" }
              ].map((item, index) => (
                <div key={index} className={`flex items-center gap-3 md:gap-4 flex-col sm:flex-row ${index % 2 === 1 ? "sm:flex-row-reverse" : ""}`}>
                  <div className="flex-1 bg-card rounded-2xl p-5 border border-destructive/10">
                    <div className="flex items-center gap-2 mb-1">
                      <XCircle className="w-4 h-4 text-destructive shrink-0" />
                      <p className="text-sm font-medium text-foreground">{item.mistake}</p>
                    </div>
                  </div>
                  <div className="shrink-0 w-8 flex items-center justify-center hidden sm:flex">
                    <ArrowRight className={`w-4 h-4 text-primary ${index % 2 === 1 ? "rotate-180" : ""}`} />
                  </div>
                  <div className="flex-1 bg-card rounded-2xl p-5 border border-emerald-500/10">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <p className="text-sm font-medium text-foreground">{item.fix}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ COMPARISON TABLE ═══ */}
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-foreground">Complete Size Reference</h2>
            <div className="bg-card rounded-2xl border overflow-hidden shadow-lg overflow-x-auto">
              <div className="grid grid-cols-4 bg-foreground text-background p-3 md:p-4 text-[10px] md:text-xs font-semibold min-w-[400px]">
                <span>Format</span><span className="text-center">Dimensions</span><span className="text-center">Ratio</span><span className="text-center">Use Case</span>
              </div>
              {[
                { format: "Standard Pin", dim: "1000×1500", ratio: "2:3", use: "Best for most pins", rec: true },
                { format: "Long Pin", dim: "1000×2100", ratio: "1:2.1", use: "Infographics, lists", rec: false },
                { format: "Square Pin", dim: "1000×1000", ratio: "1:1", use: "Product showcases", rec: false },
                { format: "Story Pin", dim: "1080×1920", ratio: "9:16", use: "Idea pins, stories", rec: false },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-4 p-3 md:p-4 text-xs md:text-sm items-center border-t min-w-[400px] ${row.rec ? "bg-primary/5" : i % 2 === 0 ? "" : "bg-muted/20"}`}>
                  <span className="font-medium text-foreground flex items-center gap-1.5">
                    {row.format}
                    {row.rec && <span className="text-[9px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded font-bold">★</span>}
                  </span>
                  <span className="text-center text-muted-foreground font-mono text-xs">{row.dim}</span>
                  <span className="text-center text-muted-foreground text-xs">{row.ratio}</span>
                  <span className="text-center text-muted-foreground text-xs">{row.use}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ RELATED + FAQ + CTA ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Related Free Tools</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { href: "/pinterest-title-generator", icon: Type, title: "Title Generator", desc: "Create click-worthy titles" },
                { href: "/pinterest-description-generator", icon: FileText, title: "Description Generator", desc: "Write engaging descriptions" },
                { href: "/pinterest-character-counter", icon: Hash, title: "Character Counter", desc: "Check text limits" },
              ].map((tool, i) => (
                <Link key={i} to={tool.href} className="related-tool-card group">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <tool.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1 text-foreground">{tool.title}</h3>
                  <p className="text-sm text-muted-foreground">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-center mb-10">Everything about Pinterest image sizes</p>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-primary shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-20 px-4 bg-foreground">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="text-background">Create </span><span className="gradient-text">Perfect Pinterest Pins</span>
            </h2>
            <p className="text-background/60 mb-8">Our pin generator creates perfectly sized images automatically — no guesswork needed.</p>
            <Button size="lg" asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"><Link to="/pinterest-pin-generator">Try Pin Generator <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestImageSizeChecker;
