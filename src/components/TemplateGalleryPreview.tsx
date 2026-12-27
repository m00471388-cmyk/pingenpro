import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHomepageTemplateGallery, defaultTemplateGalleryContent } from "@/hooks/useHomepageContent";

import blogWorkspace from "@/assets/templates/blog-workspace.jpg";
import affiliateProducts from "@/assets/templates/affiliate-products.jpg";
import foodPasta from "@/assets/templates/food-pasta.jpg";
import lifestyleMorning from "@/assets/templates/lifestyle-morning.jpg";

const imageMap: Record<string, string> = {
  "/pinterest-blog-pin-templates": blogWorkspace,
  "/pinterest-affiliate-pin-templates": affiliateProducts,
  "/pinterest-recipe-pin-templates": foodPasta,
  "/pinterest-quote-pin-templates": lifestyleMorning,
};

const TemplateGalleryPreview = () => {
  const { data } = useHomepageTemplateGallery();
  const content = data || defaultTemplateGalleryContent;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            {content.badge}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {content.headline}{" "}
            <span className="gradient-text">{content.headline_gradient}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {content.categories.map((cat) => (
            <Link
              key={cat.href}
              to={cat.href}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] shadow-lg hover:shadow-xl transition-shadow"
            >
              <img
                src={imageMap[cat.href] || blogWorkspace}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} to-transparent`} />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <div className="text-xs font-semibold uppercase tracking-wider opacity-90 mb-1">
                  {cat.count} templates
                </div>
                <h3 className="text-lg font-bold">{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/templates">
            <Button variant="outline" className="px-8 py-6 rounded-xl font-semibold group">
              {content.cta_text}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TemplateGalleryPreview;
