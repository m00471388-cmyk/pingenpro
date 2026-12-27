import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BlogThumbnail } from "@/components/blog/BlogThumbnail";
import { SEOHead } from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildArticle, buildBreadcrumbList } from "@/lib/structuredData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings } from "@/hooks/useSEO";
import { 
  Loader2, 
  Calendar, 
  ArrowLeft, 
  Clock,
  BookOpen,
  ChevronRight,
  Twitter,
  Linkedin,
  Facebook,
  Link2,
  Share2,
  Bookmark,
  ThumbsUp
} from "lucide-react";
import type { BlogPost as BlogPostType } from "@/components/blog/BlogCard";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: siteSettings } = useSiteSettings();
  const siteName = siteSettings?.branding?.site_name || "PinGen";

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async (): Promise<BlogPostType | null> => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!slug,
  });

  const { data: allPosts } = useQuery({
    queryKey: ["blog-posts-sidebar"],
    queryFn: async (): Promise<BlogPostType[]> => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(5);

      if (error) throw error;
      return data || [];
    },
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ["related-posts", post?.category],
    queryFn: async (): Promise<BlogPostType[]> => {
      if (!post) return [];
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .eq("category", post.category)
        .neq("id", post.id)
        .order("published_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      return data || [];
    },
    enabled: !!post,
  });

  const categories = [...new Set(allPosts?.map((p) => p.category) || [])];

  const calculateReadingTime = (content: string): number => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  const handleShare = async (platform?: string) => {
    const url = window.location.href;
    const title = post?.title || "";

    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, "_blank");
    } else if (platform === "linkedin") {
      window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank");
    } else if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || post.title,
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      navigator.clipboard.writeText(url);
    }
  };

  // No longer needed: content is rendered as HTML directly

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center items-center py-32">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-36 pb-16 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The blog post you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Link>
          </Button>
        </div>
        <FooterNew />
      </div>
    );
  }

  const publishedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const readingTime = calculateReadingTime(post.content);
  

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        pagePath={`/blog/${post.slug}`}
        title={post.meta_title || `${post.title} | ${siteName} Blog`}
        description={post.meta_description || post.excerpt || undefined}
        ogImage={post.featured_image || undefined}
      />
      <StructuredData data={[
        buildArticle({
          headline: post.title,
          author: post.author,
          datePublished: post.published_at || post.created_at,
          dateModified: post.updated_at,
          image: post.featured_image || undefined,
          description: post.excerpt || undefined,
          url: `${window.location.origin}/blog/${post.slug}`,
          publisherName: siteName,
        }),
        buildBreadcrumbList([
          { name: "Home", url: window.location.origin },
          { name: "Blog", url: `${window.location.origin}/blog` },
          { name: post.title, url: `${window.location.origin}/blog/${post.slug}` },
        ]),
      ]} />
      <Navbar />

      <main className="pt-28">
        {/* Hero Section */}
        <header className="relative bg-gradient-to-b from-primary/5 via-primary/3 to-background">
          <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
            <div className="max-w-4xl mx-auto">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground truncate max-w-[200px]">{post.title}</span>
              </nav>

              {/* Category & Reading Time */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge className="bg-primary text-primary-foreground px-3 py-1">
                  {post.category}
                </Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {readingTime} min read
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8 text-foreground">
                {post.title}
              </h1>

              {/* Excerpt */}
              {post.excerpt && (
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                  {post.excerpt}
                </p>
              )}

              {/* Author & Meta */}
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {post.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{post.author}</p>
                    {publishedDate && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {publishedDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleShare()} className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 -mt-4 mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <BlogThumbnail
                title={post.title}
                category={post.category}
                featuredImage={post.featured_image}
                className="aspect-video md:aspect-[2/1]"
              />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_300px] gap-12">
              {/* Main Content */}
              <article className="min-w-0">
                {/* Article Body */}
                <div 
                  className="article-content prose-custom"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags/Keywords */}
                {post.keywords && post.keywords.length > 0 && (
                  <div className="mt-12 pt-8 border-t">
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                      Related Topics
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {post.keywords.map((keyword) => (
                        <Badge key={keyword} variant="outline" className="rounded-full px-4 py-1.5">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Share Section */}
                <Card className="mt-10 p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-0">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <p className="font-semibold text-lg">Enjoyed this article?</p>
                      <p className="text-sm text-muted-foreground">Share it with your network</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("twitter")}
                        className="rounded-full h-10 w-10 hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2]"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("linkedin")}
                        className="rounded-full h-10 w-10 hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("facebook")}
                        className="rounded-full h-10 w-10 hover:bg-[#4267B2] hover:text-white hover:border-[#4267B2]"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare()}
                        className="rounded-full h-10 w-10"
                      >
                        <Link2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Author Card */}
                <Card className="mt-8 p-6 border-0 bg-muted/50">
                  <div className="flex items-start gap-5">
                    <Avatar className="h-16 w-16 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                        {post.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Written by</p>
                      <h4 className="font-bold text-xl">{post.author}</h4>
                      <p className="text-muted-foreground mt-2 leading-relaxed">
                        Pinterest marketing expert and content strategist helping businesses grow their presence on visual platforms. Follow for more tips on social media marketing.
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Related Posts */}
                {relatedPosts && relatedPosts.length > 0 && (
                  <div className="mt-12 pt-8 border-t">
                    <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      {relatedPosts.map((relatedPost) => (
                        <Link 
                          key={relatedPost.id} 
                          to={`/blog/${relatedPost.slug}`}
                          className="group"
                        >
                          <Card className="overflow-hidden h-full border-0 hover:shadow-lg transition-all">
                            <BlogThumbnail
                              title={relatedPost.title}
                              category={relatedPost.category}
                              featuredImage={relatedPost.featured_image}
                              className="aspect-video"
                            />
                            <div className="p-4">
                              <Badge variant="secondary" className="text-xs mb-2">
                                {relatedPost.category}
                              </Badge>
                              <h4 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                                {relatedPost.title}
                              </h4>
                            </div>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* Sidebar */}
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <BlogSidebar
                  recentPosts={allPosts || []}
                  categories={categories}
                  currentCategory={post.category}
                />
              </aside>
            </div>
          </div>
        </div>
      </main>

      <FooterNew />
    </div>
  );
};

export default BlogPost;
