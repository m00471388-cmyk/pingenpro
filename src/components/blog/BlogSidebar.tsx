import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import type { BlogPost } from "./BlogCard";

interface BlogSidebarProps {
  recentPosts: BlogPost[];
  categories: string[];
  currentCategory?: string;
}

export const BlogSidebar = ({ recentPosts, categories, currentCategory }: BlogSidebarProps) => {
  return (
    <aside className="space-y-6">
      {/* CTA Card */}
      <Card className="bg-gradient-to-br from-primary to-accent text-white">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5" />
            <span className="font-semibold">Try PinGen Free</span>
          </div>
          <p className="text-sm text-white/90 mb-4">
            Create beautiful Pinterest pins from your blog content in seconds.
          </p>
          <Button asChild variant="secondary" className="w-full">
            <Link to="/generate">
              Start Creating
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link key={category} to={`/blog?category=${encodeURIComponent(category)}`}>
                <Badge
                  variant={currentCategory === category ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {category}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Posts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentPosts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="block group"
            >
              <div className="flex gap-3">
                {post.featured_image && (
                  <div className="w-16 h-16 rounded bg-muted overflow-hidden flex-shrink-0">
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/placeholder.svg";
                      }}
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {post.published_at && new Date(post.published_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </aside>
  );
};

export default BlogSidebar;
