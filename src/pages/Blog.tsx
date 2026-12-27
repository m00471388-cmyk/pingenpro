import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { BlogCard, BlogPost } from "@/components/blog/BlogCard";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { SEOHead } from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildCollectionPage } from "@/lib/structuredData";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, BookOpen } from "lucide-react";
import BackToTop from "@/components/ui/BackToTop";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const Blog = () => {
  const { siteName } = useSiteBranding();
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");

  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async (): Promise<BlogPost[]> => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  const categories = useMemo(() => {
    if (!posts) return [];
    const cats = [...new Set(posts.map((p) => p.category))];
    return cats.sort();
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    if (!categoryFilter) return posts;
    return posts.filter((p) => p.category === categoryFilter);
  }, [posts, categoryFilter]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        pagePath="/blog"
        title={`Blog - Pinterest Marketing Tips & Strategies | ${siteName}`}
        description="Learn Pinterest marketing strategies, pin design tips, and content automation techniques to grow your blog traffic."
      />
      <StructuredData data={buildCollectionPage({
        name: `Pinterest Marketing Blog | ${siteName}`,
        description: "Expert guides on Pinterest marketing, pin design, SEO optimization, and automation to help you drive traffic and grow your business.",
        url: `${window.location.origin}/blog`,
      })} />
      <Navbar />

      <main className="container mx-auto px-4 pt-36 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              <BookOpen className="h-4 w-4" />
              Pinterest Marketing Blog
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Tips & Strategies for{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Pinterest Success
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Expert guides on Pinterest marketing, pin design, SEO optimization, and automation to help you drive traffic and grow your business.
            </p>
          </div>

          {/* Static SEO intro — always visible for crawlers */}
          <div className="max-w-3xl mx-auto mb-12 text-muted-foreground text-sm leading-relaxed space-y-2">
            <p>
              Discover proven Pinterest marketing strategies to grow your blog traffic, increase pin engagement, and build a profitable presence on Pinterest. Our guides cover everything from Pinterest SEO and keyword research to pin design best practices and content scheduling.
            </p>
            <p>
              Whether you're a beginner learning how to use Pinterest for business or an experienced creator looking to automate your workflow, our free Pinterest tools and in-depth tutorials will help you create pins that rank, get saved, and drive clicks to your website.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-12">
            {/* Posts */}
            <div className="space-y-8">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredPosts.length > 0 ? (
                <>
                  {/* Featured Post */}
                  {filteredPosts[0] && (
                    <BlogCard post={filteredPosts[0]} variant="featured" />
                  )}
                  
                  {/* Rest of Posts Grid */}
                  {filteredPosts.length > 1 && (
                    <div className="grid md:grid-cols-2 gap-6">
                      {filteredPosts.slice(1).map((post) => (
                        <BlogCard key={post.id} post={post} />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No posts found in this category.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <BlogSidebar
                recentPosts={posts || []}
                categories={categories}
                currentCategory={categoryFilter || undefined}
              />
            </aside>
          </div>
        </div>
      </main>

      <FooterNew />
      <BackToTop />
    </div>
  );
};

export default Blog;
