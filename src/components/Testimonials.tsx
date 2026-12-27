import { Star, Quote, ArrowRight } from "lucide-react";
import { useHomepageTestimonials, defaultTestimonialsContent } from "@/hooks/useHomepageContent";

const Testimonials = () => {
  const { data } = useHomepageTestimonials();
  const testimonials = data || defaultTestimonialsContent;

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 3).map((t, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white ring-2 ring-white"
                >
                  {t.avatar}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">Join 50,000+ creators</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Real Results from{" "}
            <span className="relative">
              <span className="gradient-text">Real Creators</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 4 150 4 198 10" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
              </svg>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            See how Pinterest creators are transforming their content strategy
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${testimonial.gradient} rounded-[2rem] opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
              
              <div className="relative bg-card rounded-[2rem] p-8 shadow-lg border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full flex flex-col">
                {/* Metric badge */}
                <div className="absolute -top-4 right-8">
                  <div className={`bg-gradient-to-br ${testimonial.gradient} text-white px-4 py-2 rounded-xl shadow-lg`}>
                    <div className="text-xl font-bold">{testimonial.metric}</div>
                    <div className="text-xs opacity-90">{testimonial.metric_label}</div>
                  </div>
                </div>

                {/* Quote icon */}
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground leading-relaxed flex-grow mb-6">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold shadow-md`}>
                    {testimonial.avatar}
                  </div>
                  <div className="flex-grow">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
