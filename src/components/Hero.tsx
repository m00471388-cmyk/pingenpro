import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles, Zap, Copy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import pinItaly from "@/assets/pin-italy.jpg";
import pinPasta from "@/assets/pin-pasta.jpg";
import pinSummer from "@/assets/pin-summer.jpg";
import pinBlogging from "@/assets/pin-blogging.jpg";
import pinSkincare from "@/assets/pin-skincare.jpg";
import pinHappiness from "@/assets/pin-happiness.jpg";
import { useHomepageHero, defaultHeroContent } from "@/hooks/useHomepageContent";
import { usePromotions } from "@/hooks/usePromotions";
import CountdownTimer from "@/components/ui/CountdownTimer";

const rotatingWords = ["Automate", "Scale", "Grow"];

const Hero = () => {
  const { data: heroContent = defaultHeroContent } = useHomepageHero();
  const navigate = useNavigate();
  const { isActive, discountPercent, couponCode, promoTitle, showCountdown, timeRemaining, isLifetime, showOnHero } = usePromotions();
  const [copied, setCopied] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(rotatingWords[0]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(true);
      const currentWord = displayText;
      let charIndex = currentWord.length;

      // Erase current word
      const eraseInterval = setInterval(() => {
        charIndex--;
        setDisplayText(currentWord.slice(0, charIndex));
        if (charIndex <= 0) {
          clearInterval(eraseInterval);
          // Type next word
          const nextIndex = (wordIndex + 1) % rotatingWords.length;
          setWordIndex(nextIndex);
          const nextWord = rotatingWords[nextIndex];
          let typeIndex = 0;
          const typeInterval = setInterval(() => {
            typeIndex++;
            setDisplayText(nextWord.slice(0, typeIndex));
            if (typeIndex >= nextWord.length) {
              clearInterval(typeInterval);
              setIsTyping(false);
            }
          }, 80);
        }
      }, 60);
    }, 3000);
    return () => clearInterval(interval);
  }, [wordIndex, displayText]);

  const showPromo = isActive && showOnHero;

  const basePrice = 19;
  const discountedPrice = (basePrice * (1 - discountPercent / 100)).toFixed(2);
  const savings = (basePrice - parseFloat(discountedPrice)).toFixed(2);

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={`relative min-h-screen pt-40 sm:pt-44 md:pt-48 pb-12 md:pb-16 overflow-hidden ${
      showPromo ? "bg-gradient-to-br from-gray-900 via-primary to-primary/90" : "hero-gradient"
    }`}>
      {/* Dark overlay for promo */}
      {showPromo && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 pointer-events-none" />
      )}
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {showPromo ? (
          <>
            <div className="absolute top-20 left-[10%] w-80 h-80 bg-primary/15 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 right-[5%] w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
          </>
        ) : (
          <>
            <div className="absolute top-32 left-[5%] w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-pink-300/10 rounded-full blur-3xl" />
          </>
        )}
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-8 items-center min-h-0 lg:min-h-[80vh]">
          
          {/* LEFT - Content Section */}
          <div className="z-10 order-1 max-w-xl text-center lg:text-left mx-auto lg:mx-0">
            {/* Promo badges */}
            {showPromo && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="hidden sm:inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <span className="text-base sm:text-lg">🔥</span>
                  <span className="text-white font-semibold text-xs sm:text-sm">847 users grabbed this deal today</span>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-950 font-black text-xs sm:text-sm px-4 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.3)]">
                  ⚡ {discountPercent}% OFF
                </span>
              </div>
            )}

            {/* Eyebrow Text - hide when promo is active */}
            {!showPromo && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary font-semibold text-sm tracking-wide">
                  {heroContent.eyebrow}
                </span>
              </div>
            )}

            {/* Main Headline */}
            <h1 className={`text-xl sm:text-2xl md:text-3xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight mb-4 md:mb-5 text-center ${
              showPromo ? "text-white" : "text-foreground"
            }`}>
              {showPromo ? (
                <>
                  Stop Wasting Hours —{" "}
                    <span className="relative inline-block min-w-[120px]">
                      <span className="relative z-10 text-yellow-300 drop-shadow-[0_0_25px_rgba(253,224,71,0.5)]">
                        {displayText}
                        <span
                          className="inline-block w-[3px] h-[0.85em] bg-yellow-300 ml-0.5 align-middle rounded-full"
                          style={{
                            animation: 'blink 0.7s step-end infinite',
                          }}
                        />
                      </span>
                      <span className="absolute inset-x-0 -bottom-1 h-3 bg-yellow-400/20 rounded-full blur-sm" />
                    </span>
                  <span className="block mt-2">Your{" "}
                    <span className="relative inline-block">
                      <span className="relative z-10 text-white">Pinterest</span>
                    </span>{" "}Growth
                  </span>
                </>
              ) : (
                <>
                  Create &{" "}
                  <span className="relative">
                    <span className="relative z-10 gradient-text">Schedule</span>
                    <svg className="absolute -bottom-1 left-0 w-full h-3 text-primary/20" viewBox="0 0 200 12" preserveAspectRatio="none">
                      <path d="M0 6 Q50 0 100 6 T200 6" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <span className="block mt-1">Pinterest Pins 10x Faster</span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className={`text-base md:text-lg leading-relaxed mb-5 max-w-md mx-auto lg:mx-0 ${
              showPromo ? "text-white/80" : "text-muted-foreground"
            }`}>
              {showPromo
                ? "AI creates scroll-stopping pins, writes SEO titles & auto-posts to Pinterest. Join 2,800+ creators already saving 10+ hours/week."
                : heroContent.subheadline}
            </p>

            {/* Promo: Premium coupon card */}
            {showPromo && (
              <div className="relative mb-5 space-y-4">
                {/* Coupon + Price Card */}
                <div className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-4 sm:p-5 space-y-4">
                    {/* Coupon code row */}
                    {couponCode && (
                      <button
                        onClick={handleCopy}
                        className="group flex items-center justify-center gap-3 w-full px-4 py-3 rounded-xl border border-yellow-300/30 bg-white/5 hover:bg-white/10 transition-all"
                      >
                        <span className="text-white/60 text-xs font-semibold uppercase tracking-[0.15em]">Coupon</span>
                        <span className="text-yellow-300 font-black text-xl sm:text-2xl tracking-[0.3em] drop-shadow-[0_0_12px_rgba(253,224,71,0.3)]">{couponCode}</span>
                        {copied ? (
                          <span className="flex items-center gap-1 text-green-400 text-xs font-bold"><Check className="w-3.5 h-3.5" /> Copied!</span>
                        ) : (
                          <Copy className="w-4 h-4 text-white/30 group-hover:text-yellow-300 transition-colors" />
                        )}
                      </button>
                    )}

                    {/* Price row */}
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                      <span className="text-white/40 line-through text-base sm:text-lg font-medium">${basePrice}/mo</span>
                      <span className="text-white/25">→</span>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-3xl sm:text-4xl font-black text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]">${discountedPrice}</span>
                        <span className="text-sm text-white/50 font-medium">/mo</span>
                      </div>
                      <span className="bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-950 text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full shadow-lg">
                        Save ${savings}
                      </span>
                    </div>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mb-5 md:mb-6">
              {showPromo ? (
                <>
                  <Button
                    size="lg"
                    className="h-14 px-6 sm:h-16 sm:px-10 rounded-2xl text-base sm:text-lg font-bold bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-950 hover:from-yellow-300 hover:to-amber-300 shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all hover:shadow-[0_0_50px_rgba(250,204,21,0.5)] hover:-translate-y-1 gap-2"
                    onClick={() => navigate("/pricing")}
                  >
                    🔥 Grab {discountPercent}% OFF Now
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <button
                    onClick={() => navigate("/generate")}
                    className="text-sm text-white/70 hover:text-white transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-white/60 mt-2 sm:mt-auto sm:mb-2"
                  >
                    Try Free — No Credit Card Needed →
                  </button>
                </>
              ) : (
                <>
                  <Button
                    size="lg"
                    className="h-14 px-8 rounded-2xl text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/25 transition-all hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 gap-2"
                    onClick={() => navigate("/generate")}
                  >
                    <Zap className="w-5 h-5" />
                    {heroContent.cta_text}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 rounded-2xl text-base font-semibold border-2 border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all gap-2"
                    onClick={() => navigate("/templates")}
                  >
                    Browse Templates
                  </Button>
                </>
              )}
            </div>

            {/* Promo: Countdown timer pill */}
            {showPromo && showCountdown && timeRemaining.total > 0 && (
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
                <span className="text-sm font-semibold text-white/80">⏰ Deal ends in:</span>
                <div className="flex items-center gap-1">
                  {[
                    { value: timeRemaining.days, label: "d" },
                    { value: timeRemaining.hours, label: "h" },
                    { value: timeRemaining.minutes, label: "m" },
                    { value: timeRemaining.seconds, label: "s" },
                  ].map((item, i) => (
                    <span key={item.label} className="flex items-center">
                      <span className="bg-white/15 text-white font-mono font-bold text-sm px-2 py-1 rounded-md min-w-[32px] text-center">
                        {String(item.value).padStart(2, "0")}
                      </span>
                      {i < 3 && <span className="text-white/40 font-bold mx-0.5">:</span>}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Non-promo: Trust Signals */}
            {!showPromo && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {heroContent.trust_signals.map((signal, index) => (
                  <span key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    {signal}
                  </span>
                ))}
              </div>
            )}

            {/* Social Proof */}
            {!showPromo && (
              <div className="flex items-center gap-4 mt-6 md:mt-10 pt-6 md:pt-8 border-t border-border/40">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/40?img=1" alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/40?img=2" alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/40?img=3" alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/40?img=4" alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-1 font-semibold text-foreground">4.9</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{heroContent.social_proof_text}</p>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT - Premium Pin Cards Showcase */}
          <div className={`relative order-2 items-center justify-center lg:justify-end max-w-[90vw] mx-auto lg:max-w-none ${showPromo ? "hidden md:flex" : "flex"}`}>
            {/* Main Card Container with Glassmorphism */}
            <div className={`relative backdrop-blur-xl rounded-3xl p-6 shadow-2xl border ${
              showPromo ? "bg-white/10 border-yellow-400/30 shadow-yellow-500/10" : "bg-white/60 border-white/50"
            }`}>
              {/* Inner glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-pink-200/20 pointer-events-none" />
              
              {/* Pinterest Logo Floating */}
              <div className="absolute -top-3 -left-3 z-20">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center animate-float border border-border/10">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E60023]" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
                  </svg>
                </div>
              </div>

              {/* Promo floating badge */}
              {showPromo && (
                <div className="absolute -top-3 -right-3 z-20">
                  <div className="bg-yellow-400 text-red-900 font-black text-xs px-4 py-2 rounded-full shadow-xl rotate-12 animate-bounce">
                    {discountPercent}% OFF TODAY
                  </div>
                </div>
              )}

              {/* 3D Masonry Grid */}
              <div className="grid grid-cols-3 gap-3 md:gap-5 max-w-[320px] md:max-w-[460px] relative z-10" style={{ perspective: '1000px' }}>
                {/* Column 1 */}
                <div className="flex flex-col gap-5 pt-6" style={{ transform: 'rotateY(8deg)', transformStyle: 'preserve-3d' }}>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(20px)', boxShadow: '0 20px 40px -8px rgba(0,0,0,0.4), 0 8px 20px -4px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinItaly} alt="Italy travel pin" className="w-full h-auto" />
                  </div>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(40px)', boxShadow: '0 25px 50px -10px rgba(0,0,0,0.45), 0 10px 25px -5px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinHappiness} alt="Happiness tips pin" className="w-full h-auto" />
                  </div>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-5 -mt-4" style={{ transform: 'translateZ(60px)', transformStyle: 'preserve-3d' }}>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(30px)', boxShadow: '0 30px 60px -12px rgba(0,0,0,0.5), 0 12px 30px -6px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinPasta} alt="Pasta recipe pin" className="w-full h-auto" />
                  </div>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(15px)', boxShadow: '0 20px 40px -8px rgba(0,0,0,0.4), 0 8px 20px -4px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinBlogging} alt="Blogging tips pin" className="w-full h-auto" />
                  </div>
                </div>

                {/* Column 3 */}
                <div className="flex flex-col gap-5 pt-10" style={{ transform: 'rotateY(-8deg)', transformStyle: 'preserve-3d' }}>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(35px)', boxShadow: '0 25px 50px -10px rgba(0,0,0,0.45), 0 10px 25px -5px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinSummer} alt="Summer outfits pin" className="w-full h-auto" />
                  </div>
                  <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-1" style={{ transform: 'translateZ(25px)', boxShadow: '0 20px 40px -8px rgba(0,0,0,0.4), 0 8px 20px -4px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                    <img src={pinSkincare} alt="Skincare tips pin" className="w-full h-auto" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  </div>
                </div>
              </div>

              {/* Stats Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
                <div className="flex items-center gap-3 px-5 py-2.5 bg-white rounded-full shadow-xl border border-border/10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-foreground">
                      {showPromo ? "Join 2,847+ creators saving hours" : heroContent.stats_text}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
