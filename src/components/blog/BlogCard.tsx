import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight, User, Clock } from "lucide-react";
import { BlogThumbnail } from "./BlogThumbnail";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author: string;
  category: string;
  meta_title: string | null;
  meta_description: string | null;
  keywords: string[];
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "featured" | "compact";
}

// Calculate reading time
const calculateReadingTime = (content: string): number => {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

export const BlogCard = ({ post, variant = "default" }: BlogCardProps) => {
  const publishedDate = post.published_at 
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const readingTime = calculateReadingTime(post.content);

  if (variant === "featured") {
    return (
      <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-muted/50">
        <div className="grid md:grid-cols-2 gap-0">
          <Link to={`/blog/${post.slug}`} className="block">
            <BlogThumbnail
              title={post.title}
              category={post.category}
              featuredImage={post.featured_image}
              className="aspect-[4/3] md:aspect-auto md:h-full"
            />
          </Link>
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                {post.category}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {readingTime} min read
              </span>
            </div>
            <Link to={`/blog/${post.slug}`}>
              <h2 className="font-bold text-2xl md:text-3xl mb-4 group-hover:text-primary transition-colors leading-tight">
                {post.title}
              </h2>
            </Link>
            {post.excerpt && (
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {post.excerpt}
              </p>
            )}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-semibold text-primary">{post.author.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{post.author}</p>
                  {publishedDate && (
                    <p className="text-xs text-muted-foreground">{publishedDate}</p>
                  )}
                </div>
              </div>
              <Link 
                to={`/blog/${post.slug}`}
                className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                Read Article
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (variant === "compact") {
    return (
      <Link to={`/blog/${post.slug}`} className="group flex gap-4 items-start">
        <BlogThumbnail
          title={post.title}
          category={post.category}
          featuredImage={post.featured_image}
          className="w-20 h-20 rounded-lg flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium line-clamp-2 group-hover:text-primary transition-colors text-sm">
            {post.title}
          </h4>
          {publishedDate && (
            <p className="text-xs text-muted-foreground mt-1">{publishedDate}</p>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 h-full flex flex-col border-0 bg-card">
      <Link to={`/blog/${post.slug}`} className="block">
        <BlogThumbnail
          title={post.title}
          category={post.category}
          featuredImage={post.featured_image}
          className="aspect-video"
        />
      </Link>
      
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readingTime} min
          </span>
        </div>
        <Link to={`/blog/${post.slug}`}>
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
        </Link>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col">
        {post.excerpt && (
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
            {post.excerpt}
          </p>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {post.author}
            </span>
            {publishedDate && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {publishedDate}
              </span>
            )}
          </div>
          <Link 
            to={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-primary hover:underline font-medium"
          >
            Read
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
