import { useState, useEffect, useRef } from "react";
import { useHomepageSocialProof } from "@/hooks/useHomepageContent";
import { TrendingUp, Users, LayoutTemplate, Shield, Quote } from "lucide-react";

const useCountUp = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting && !started) setStarted(true);},
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {setCount(target);clearInterval(timer);} else
      setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
};

const stats = [
{ icon: TrendingUp, value: 2000000, suffix: "+", label: "Pins Created", format: "2M" },
{ icon: Users, value: 50000, suffix: "+", label: "Active Users", format: "50K" },
{ icon: LayoutTemplate, value: 75, suffix: "+", label: "Templates", format: "75" },
{ icon: Shield, value: 99, suffix: "%", label: "Uptime", format: "99" }];


const testimonials = [
{ quote: "Saved me 10+ hours every week on Pinterest content", author: "@sarahcreates" },
{ quote: "The best Pinterest scheduling tool I've ever used", author: "@designwithemma" },
{ quote: "My Pinterest traffic tripled in just 2 months", author: "@blogbyjess" }];


const SocialProof = () => {
  const { data: content } = useHomepageSocialProof();
  const brands = content?.brands || ["Shopify", "Etsy", "WordPress", "Wix", "Squarespace"];

  const counter = useCountUp(50000, 2500);

  return null;






































};

export default SocialProof;