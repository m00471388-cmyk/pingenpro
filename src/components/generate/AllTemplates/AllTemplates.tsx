import type { PinTemplateProps } from "./types";
import {
  BookMarked,
  ChevronRight,
  PenTool,
  ArrowRight,
  Trophy,
  Star,
  Heart,
  Flame,
  LayoutList,
  Gem,
  AlertCircle,
  ThumbsUp,
  Timer,
  DollarSign,
  BookOpen,
  Rocket,
  BadgeCheck,
  Percent,
  Megaphone,
  Play,
  Feather,
  Lightbulb,
  Target,
  Unlock,
  CheckCircle,
  FlaskConical,
  ClipboardCheck,
  Zap,
  Shield,
  User,
  ThumbsDown,
  Search as SearchIcon,
  Swords,
  Crown,
  Scale,
  Weight,
  HelpCircle,
  GraduationCap,
  Puzzle,
  Route,
  Award,
  Dumbbell,
  Hammer,
  Monitor,
  Download,
  Gift,
  FileDown,
  Layout,
  Bell,
  ArrowDownCircle,
  Sparkles,
  Wrench,
  CheckSquare,
  Layers,
} from "lucide-react";

// ═══════════════════════════════════════
// BLOG POST PINS
// ═══════════════════════════════════════

export const ClassicBlogPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[62%] w-full overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
    </div>
    <div className="flex flex-col items-start px-8 pt-3">
      <div className="mb-2 h-[3px] w-12 rounded-full bg-amber-500" />
      <h2
        data-field="title"
        className="text-center leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-6 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-amber-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-3 border-t border-gray-100 bg-white px-4 py-3">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-[0.55rem] font-black text-white">
        {siteName.charAt(0)}
      </div>
      <div className="flex flex-col">
        <span
          data-field="siteName"
          className="font-semibold text-gray-800"
          style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-gray-400"
          style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const NewspaperPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col">
      <div className="border-b-2 border-gray-300 px-5 py-3 text-center">
        <span
          data-field="siteName"
          className="uppercase tracking-[0.3em] text-gray-800"
          style={{
            fontSize: "clamp(0.55rem, 1.5vw, 0.9rem)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {siteName}
        </span>
        <div className="mt-1 h-[1px] w-full bg-gray-300" />
        <span
          data-field="siteURL"
          className="text-gray-400"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
      </div>
      <div className="relative h-[62%] overflow-hidden mx-4 mt-3 rounded-lg" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-5 py-3">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div className="mt-3">
          <div
            data-field="cta"
            className="rounded-lg bg-gray-900 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-gray-800 transition-colors"
          >
            <span
              className="text-white font-semibold uppercase tracking-wide"
              style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {cta}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const TornPaperPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[60%] w-full overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div
      className="relative -mt-4 rounded-t-3xl bg-white px-6 pt-6 pb-4 flex-1 flex flex-col"
      style={{ minHeight: "50%" }}
    >
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-rose-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-rose-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SidebarPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full">
      <div className="w-[12%] bg-gray-900 flex flex-col items-center justify-center gap-2 py-4">
        {siteName
          .split("")
          .slice(0, 6)
          .map((c, i) => (
            <span
              key={i}
              className="text-white/80 font-bold"
              style={{ fontSize: "clamp(0.3rem, 0.7vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {c}
            </span>
          ))}
      </div>
      <div className="flex-1 flex flex-col">
        <div className="h-[55%] overflow-hidden" data-field="image">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 flex flex-col p-4">
          <h2
            data-field="title"
            className="leading-tight text-gray-900"
            style={{
              fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
              lineHeight: "1.15",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
            }}
          >
            {title}
          </h2>
          <div className="mt-3">
            <div
              data-field="cta"
              className="rounded-lg bg-gray-900 px-3 py-1.5 text-center shadow-md cursor-pointer hover:bg-gray-800 transition-colors"
            >
              <span
                className="text-white font-semibold uppercase tracking-wide"
                style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
              >
                {cta}
              </span>
            </div>
          </div>
          <div className="mt-auto">
            <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)" }}>
              {siteURL}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const BookmarkPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-stone-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div
      className="absolute right-5 top-0 w-10 bg-red-500 flex items-center justify-center"
      style={{ height: "15%", clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)" }}
    >
      <span className="text-white text-[0.4rem] font-bold">SAVE</span>
    </div>
    <div className="h-[40%] overflow-hidden rounded-b-2xl mx-4 mt-4" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-5 pt-3">
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Lora', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-red-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-red-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-stone-200">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const BlogHeroPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.6rem)", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white/80 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ArticleCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-[42%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-5 pt-4">
      <span
        data-field="siteName"
        className="text-blue-500 font-semibold uppercase tracking-widest"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <h2
        data-field="title"
        className="mt-1 leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 text-center py-3">
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const ReadingListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-5 pt-5">
        <BookMarked
          style={{ width: "clamp(0.7rem, 1.5vw, 1rem)", height: "clamp(0.7rem, 1.5vw, 1rem)" }}
          className="text-amber-600"
        />
        <span
          className="font-bold uppercase tracking-widest text-amber-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Reading List
        </span>
        <span
          data-field="siteURL"
          className="ml-auto text-amber-500"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)" }}
        >
          {siteURL}
        </span>
      </div>
      <div className="px-5 pt-4">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-4 overflow-hidden rounded-xl shadow-lg" style={{ height: "35%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3 border-t border-amber-200 mt-auto">
        <span
          data-field="siteName"
          className="font-semibold text-amber-700"
          style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const FeaturedPostPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <span
        className="text-amber-400 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Featured
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-400 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-500 transition-colors"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white/80 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const EditorialSpreadPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-stone-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-[55%] flex-col justify-center px-6">
      <div className="mb-2 h-[2px] w-10 bg-red-500" />
      <h2
        data-field="title"
        className="italic leading-tight text-gray-900"
        style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.6rem)", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="uppercase tracking-[0.2em] text-red-500"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <div className="h-[1px] flex-1 bg-gray-300" />
      </div>
    </div>
    <div className="relative h-[35%] mx-6 overflow-hidden rounded-lg shadow-xl" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-6 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-red-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-red-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="flex items-center justify-center py-2">
      <span
        data-field="siteURL"
        className="uppercase tracking-[0.3em] text-gray-400"
        style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}
      >
        {siteURL}
      </span>
    </div>
  </div>
);

export const CleanBlogPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-[42%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-6 pt-4">
      <div className="mb-2 h-1 w-8 bg-emerald-500 rounded-full" />
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Lora', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-emerald-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-emerald-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-3 border-t border-gray-100">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const ModernArticlePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-[40%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-6 pt-4">
      <span
        data-field="siteName"
        className="text-blue-400 font-semibold uppercase tracking-widest"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <h2
        data-field="title"
        className="mt-1 leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 text-center py-3">
      <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const TypewriterBlogPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col p-6">
      <div className="mb-3 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-red-400" />
        <div className="h-[1px] flex-1 bg-gray-300" />
      </div>
      <h2
        data-field="title"
        className="leading-relaxed text-gray-800"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600,
        }}
      >
        {title}
      </h2>
      <div className="mt-4 overflow-hidden rounded-lg shadow-lg" style={{ height: "35%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-800 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-gray-700 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-200">
        <span
          data-field="siteName"
          className="text-gray-600 font-medium"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const JournalEntryPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full w-full bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <PenTool style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-amber-300" />
          <span
            className="italic text-amber-300"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Journal Entry
          </span>
        </div>
        <span
          data-field="siteName"
          className="rounded-full bg-amber-400/20 px-2 py-0.5 text-amber-300 font-semibold"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div
        className="overflow-hidden rounded-md border-4 border-amber-200/20 shadow-inner"
        style={{ height: "35%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover opacity-90" />
      </div>
      <div className="my-3 flex items-center gap-2">
        <div className="h-[1px] flex-1 bg-amber-500/30" />
        <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        <div className="h-[1px] flex-1 bg-amber-500/30" />
      </div>
      <h2
        data-field="title"
        className="flex-1 leading-tight text-amber-100"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Libre Baskerville', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-400 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-300 transition-colors"
        >
          <span
            className="text-amber-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center pt-2">
        <span data-field="siteURL" className="text-amber-500/50" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const BlogSpotlightPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-900/60 to-transparent" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <span
        className="text-purple-300 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Spotlight
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-purple-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-purple-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white/80 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const MagazineStylePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-black/60" />
    <div className="absolute inset-3 rounded-xl border border-white/20" />
    <div className="relative flex h-full flex-col items-center justify-center px-10">
      <div className="mb-4 h-[2px] w-16 bg-amber-400" />
      <h2
        data-field="title"
        className="text-center italic leading-tight text-white"
        style={{ fontSize: "clamp(1rem, 2.8vw, 1.8rem)", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div className="mt-4 h-[2px] w-16 bg-amber-400" />
      <div className="mt-4">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-400 px-5 py-2 text-center shadow-md cursor-pointer hover:bg-amber-500 transition-colors"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 py-4">
      <span
        data-field="siteName"
        className="uppercase tracking-[0.25em] text-amber-400"
        style={{ fontSize: "clamp(0.45rem, 1.2vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
      >
        {siteName}
      </span>
      <span className="text-white/40">•</span>
      <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

// ═══════════════════════════════════════
// HOW-TO PINS
// ═══════════════════════════════════════

export const StepGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-900/60 to-indigo-800/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <span
        className="text-indigo-300 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Step-by-Step Guide
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-indigo-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-indigo-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-indigo-200 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-indigo-400/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const InfographicPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-sky-50 to-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-lg shadow-md" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-sky-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-sky-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const BlueprintPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-blue-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    />
    <div className="relative flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-lg border border-blue-400/30 shadow-lg" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover opacity-80" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors border border-blue-400/30"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-blue-300 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-blue-500/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const HowToStepsPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="h-[35%] overflow-hidden" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="px-5 pt-3">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-2 space-y-1 flex-1 min-h-0 overflow-hidden">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded bg-gray-50 px-3 py-1.5">
            <span
              className="text-blue-500 font-bold"
              style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Step {i}
            </span>
            <div className="h-[2px] flex-1 rounded-full bg-gray-200" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const NumberedGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-cyan-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-cyan-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-gray-300 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ProcessFlowPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-blue-50 to-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2 flex items-center justify-between">
        <span
          className="text-blue-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Process Flow
        </span>
        <span
          data-field="siteName"
          className="text-blue-400 font-semibold"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-3 overflow-hidden rounded-lg shadow-md" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1">
        {["Research", "Plan", "Execute", "Review"].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-blue-500 flex items-center justify-center text-white text-[0.5rem] font-bold">
              {i + 1}
            </div>
            <div className="h-[3px] flex-1 rounded-full bg-blue-100" />
            <ArrowRight style={{ width: "clamp(0.4rem, 0.8vw, 0.5rem)" }} className="text-blue-300" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-2">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DIYCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-orange-400 to-red-500 p-5 flex flex-col">
      <span
        className="text-white/80 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        DIY Project
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-orange-600 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const InstructionCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="bg-violet-500 px-5 py-2.5">
        <span
          className="text-white font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Instructions
        </span>
      </div>
      <div className="px-5 pt-3">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-3 flex-1 overflow-hidden rounded-lg shadow-md" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-violet-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-violet-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const MethodPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-violet-950 via-violet-950/70 to-violet-950/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <div className="mb-2 flex items-center gap-1.5">
        <Lightbulb style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-violet-300" />
        <span
          className="text-violet-300 uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          Method
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-violet-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-violet-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-violet-200"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-violet-400/50" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ActionGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-rose-500 to-pink-700 p-5 flex flex-col">
      <span
        className="text-white/80 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Action Guide
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-rose-600 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SkillBuilderPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-emerald-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <span
        className="text-emerald-600 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Skill Builder
      </span>
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-lg border border-emerald-200" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-emerald-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-emerald-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const HowToChecklistPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="h-[25%] overflow-hidden" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="px-5 pt-3">
        <div className="flex items-center gap-1.5 mb-2">
          <CheckSquare style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-green-500" />
          <span
            className="text-green-600 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            How-To Checklist
          </span>
        </div>
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(0.7rem, 1.8vw, 1.15rem)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-md bg-green-50 px-3 py-1.5">
            <div className="h-3.5 w-3.5 rounded border-2 border-green-400 flex items-center justify-center">
              {i <= 2 && <div className="h-1.5 w-1.5 rounded-sm bg-green-500" />}
            </div>
            <div className="h-[2px] flex-1 rounded-full bg-green-200" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-green-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-green-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-2 border-t border-gray-100">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span className="mx-2 text-gray-300">|</span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const MiniTutorialPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-rose-500 to-pink-600 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-white/80" />
        <span
          className="text-white/80"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          MINI TUTORIAL
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-rose-600 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-white"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-white/50 rounded-full bg-white/10 px-2 py-0.5"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const QuickGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-teal-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <span
        className="text-teal-600 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Quick Guide
      </span>
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-lg border border-teal-200" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-teal-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-teal-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const HandsOnGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-900/60 to-amber-800/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <span
        className="text-amber-300 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Hands-On Guide
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-amber-200 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-amber-400/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ChalkboardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3", background: "linear-gradient(145deg, #2d3a2d, #1a2e1a, #2a3528)" }}
  >
    <div
      className="absolute inset-0 opacity-10"
      style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }}
    />
    <div className="relative flex h-full flex-col items-center justify-center px-10 text-center">
      <div className="mb-4 h-20 w-20 overflow-hidden rounded-full border-2 border-white/30" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mb-3 flex items-center gap-2">
        <span className="text-white/40">✦</span>
        <span
          data-field="siteName"
          className="font-bold uppercase tracking-[0.2em] text-yellow-300/80"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span className="text-white/40">✦</span>
      </div>
      <h2
        data-field="title"
        className="mb-4 font-bold leading-tight text-white/90"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-full border border-white/30 px-5 py-1.5 cursor-pointer hover:bg-white/10 transition-colors"
      >
        <span
          className="text-white/70 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3">
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// LISTICLE PINS
// ═══════════════════════════════════════

export const ListiclePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-[35%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-5 pt-3">
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-5 mt-2 space-y-1 flex-1">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-2 rounded bg-gray-50 px-3 py-1">
          <span className="text-blue-500 font-bold" style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)" }}>
            {i}.
          </span>
          <div className="h-[2px] flex-1 rounded-full bg-gray-200" />
        </div>
      ))}
    </div>
    <div className="mx-5 mt-2">
      <div
        data-field="cta"
        className="rounded-lg bg-blue-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="flex items-center justify-between px-5 py-2 border-t border-gray-100 mt-2">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const ChecklistPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-green-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-lg shadow-md" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-green-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-green-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const StackedCardsPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-lg" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-900 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-gray-800 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const TopTenListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="h-[32%] overflow-hidden relative" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
        <div
          className="absolute bottom-3 left-4 text-red-500 font-black"
          style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontFamily: "'Playfair Display', serif" }}
        >
          TOP 10
        </div>
      </div>
      <div className="px-5 pt-2">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded bg-gray-50 px-3 py-1">
            <span className="text-red-500 font-black" style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)" }}>
              {i}.
            </span>
            <div className="h-[2px] flex-1 rounded-full bg-gray-200" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-red-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-red-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-2 border-t border-gray-100 flex items-center gap-2">
        <div className="h-4 w-4 rounded-full bg-red-500 flex items-center justify-center text-white text-[0.3rem] font-bold">
          {siteName.charAt(0)}
        </div>
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-gray-400 ml-auto"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const BulletListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-amber-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-gray-300 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const RankedListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 flex items-center gap-3">
        <Trophy style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-yellow-400" />
        <span
          className="text-yellow-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Ranked
        </span>
        <span
          data-field="siteURL"
          className="text-gray-600 ml-auto"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
        >
          {siteURL}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="leading-tight text-white"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-3 overflow-hidden rounded-lg shadow-xl" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1">
        {[
          { n: "#1", c: "bg-yellow-500" },
          { n: "#2", c: "bg-gray-400" },
          { n: "#3", c: "bg-amber-600" },
        ].map(({ n, c }) => (
          <div key={n} className="flex items-center gap-2 rounded bg-gray-800 px-3 py-1">
            <span
              className={`${c} text-white rounded px-1.5 py-0.5 font-bold`}
              style={{ fontSize: "clamp(0.3rem, 0.7vw, 0.45rem)" }}
            >
              {n}
            </span>
            <div className="h-[2px] flex-1 rounded-full bg-gray-700" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-yellow-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-yellow-600 transition-colors"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-2 border-t border-gray-800 text-center">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const IconListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-purple-50 to-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <span
          data-field="siteName"
          className="text-purple-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <h2
          data-field="title"
          className="mt-1 leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "28%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1.5">
        {[Star, Heart, Flame].map((Icon, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 shadow-sm border border-purple-100"
          >
            <Icon style={{ width: "clamp(0.4rem, 1vw, 0.65rem)" }} className="text-purple-500" />
            <div className="h-[2px] flex-1 rounded-full bg-purple-100" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-purple-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-purple-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-2">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const GridListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center justify-between mb-1">
          <span
            className="text-orange-500 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Collection
          </span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 grid grid-cols-2 gap-2 flex-1 min-h-0 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-lg shadow-sm border border-gray-100"
            data-field={i === 0 ? "image" : undefined}
          >
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              style={{ filter: i > 0 ? `hue-rotate(${i * 60}deg)` : "none" }}
            />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-orange-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-orange-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-2 border-t border-gray-100 text-center">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const NumberedCardsPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-indigo-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-lg" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-indigo-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-indigo-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const PicksListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-rose-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5">
      <div className="flex items-center gap-1.5 mb-2">
        <Heart style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-rose-500 fill-rose-500" />
        <span
          className="text-rose-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Our Picks
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
    </div>
    <div
      className="mx-5 overflow-hidden rounded-xl shadow-lg border-2 border-rose-200"
      style={{ height: "30%" }}
      data-field="image"
    >
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-5 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-rose-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-rose-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const RoundupListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-emerald-500 to-teal-700 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <LayoutList style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-white/80" />
        <span
          className="text-white/80 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          ROUNDUP
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-emerald-700 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CuratedListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-stone-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5">
      <div className="flex items-center gap-1.5 mb-2">
        <Gem style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-stone-500" />
        <span
          className="text-stone-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Curated
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-stone-900"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "30%" }} data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-5 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-stone-700 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-stone-800 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-stone-200">
      <span
        data-field="siteName"
        className="font-semibold text-stone-600"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-stone-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const EssentialsListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" data-field="image" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
    <div className="relative flex h-full flex-col p-5">
      <div className="flex items-center gap-1.5 mb-2">
        <AlertCircle style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-orange-400" />
        <span
          className="text-orange-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Essentials
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div className="mt-auto space-y-1">
        {["Essential #1", "Essential #2", "Essential #3"].map((e) => (
          <div
            key={e}
            className="flex items-center gap-2 rounded bg-white/10 backdrop-blur-sm px-3 py-1 border border-white/5"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            <div className="h-[2px] flex-1 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-orange-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-orange-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-white/70 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const MustHaveListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-fuchsia-500 to-purple-700 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center gap-1.5 mb-2">
        <ThumbsUp style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-white/80" />
        <span
          className="text-white/80 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          MUST-HAVES
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-white/20" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-white px-4 py-2 text-center shadow-md cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-purple-700 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CountdownListPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center gap-1.5 mb-2">
        <Timer style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-red-400" />
        <span
          className="text-red-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Countdown
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-3"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="overflow-hidden rounded-lg shadow-xl mb-3" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="flex-1 space-y-1">
        {[5, 4, 3].map((n) => (
          <div key={n} className="flex items-center gap-2 rounded bg-gray-800 px-3 py-1 border border-gray-700">
            <span className="text-red-400 font-black" style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)" }}>
              {n}
            </span>
            <div className="h-[2px] flex-1 rounded-full bg-gray-700" />
          </div>
        ))}
      </div>
      <div className="mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-red-500 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-red-600 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-gray-800 pt-2 mt-2">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const OutlinePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-lg border-2 border-gray-200" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-900 px-6 py-3 text-center shadow-md cursor-pointer hover:bg-gray-800 transition-colors"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// AFFILIATE / PRODUCT PINS
// ═══════════════════════════════════════

export const MinimalCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
    <div className="relative flex h-full flex-col items-center justify-center px-6">
      <div className="w-full rounded-3xl border border-white/20 bg-white/95 px-7 py-10 shadow-2xl backdrop-blur-md">
        <div className="mb-4 flex justify-center">
          <div className="h-1 w-10 rounded-full bg-violet-500" />
        </div>
        <h2
          data-field="title"
          className="text-center font-bold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div className="mt-4">
          <div
            data-field="cta"
            className="rounded-lg bg-violet-500 px-6 py-3 text-center cursor-pointer hover:bg-violet-600 transition-colors shadow-md"
          >
            <span
              className="text-white font-semibold uppercase tracking-wide"
              style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {cta}
            </span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 text-[0.4rem] font-bold text-white">
            {siteName.charAt(0)}
          </div>
          <span
            data-field="siteName"
            className="font-medium text-gray-600"
            style={{ fontSize: "clamp(0.45rem, 1.2vw, 0.65rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-4 left-0 right-0 text-center">
      <span
        data-field="siteURL"
        className="rounded-full bg-black/40 px-3 py-1 text-white/80 backdrop-blur-sm"
        style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}
      >
        {siteURL}
      </span>
    </div>
  </div>
);

export const RibbonBannerPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[55%] w-full overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div className="absolute -right-8 top-6 rotate-45 bg-rose-500 px-10 py-1.5 shadow-lg">
        <span
          className="font-bold uppercase tracking-wider text-white"
          style={{ fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          New Post
        </span>
      </div>
    </div>
    <div className="flex h-[55%] flex-col justify-between px-7 py-5">
      <div>
        <div className="mb-3 h-1 w-10 rounded-full bg-rose-500" />
        <h2
          data-field="title"
          className="font-bold leading-tight text-gray-900"
          style={{ fontSize: "clamp(0.85rem, 2.3vw, 1.4rem)", fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>
      </div>
      <div className="mb-2">
        <div
          data-field="cta"
          className="rounded-lg bg-rose-500 px-6 py-3 text-center cursor-pointer hover:bg-rose-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-[0.4rem] font-bold text-white">
            {siteName.charAt(0)}
          </div>
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
        </div>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SpotlightPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div
      className="absolute left-1/2 top-[30%] h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.1)]"
      data-field="image"
    >
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="absolute left-1/2 top-[30%] h-[60%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
    <div className="relative flex h-full flex-col justify-end px-7 pb-8">
      <div className="mb-3">
        <span
          className="rounded-full bg-amber-500/20 px-3 py-1 font-semibold uppercase tracking-widest text-amber-400"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Featured
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 font-bold leading-tight text-white"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div className="mb-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center cursor-pointer hover:bg-amber-600 transition-colors shadow-md"
        >
          <span
            className="text-gray-950 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          data-field="siteName"
          className="font-medium text-gray-400"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          • {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ProductShowcasePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[55%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div
        className="absolute top-3 right-3 rounded-full bg-red-500 px-3 py-1 text-white shadow-lg"
        style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
      >
        BEST PICK
      </div>
    </div>
    <div className="px-5 pt-4">
      <h2
        data-field="title"
        className="leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div className="mt-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <div key={s} className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        ))}
      </div>
      <div className="mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-red-500 px-6 py-3 text-center cursor-pointer hover:bg-red-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-gray-100">
      <span
        data-field="siteName"
        className="text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const DealCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-red-500 to-rose-600 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-white/80 font-bold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          🔥 DEAL ALERT
        </span>
        <span
          data-field="siteName"
          className="rounded-full bg-white/20 px-2 py-0.5 text-white/70 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-4"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border-2 border-white/20" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white px-4 py-2.5 text-center cursor-pointer hover:bg-red-50 transition-colors shadow-lg"
      >
        <span
          className="text-red-600 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteURL"
          className="text-white/50"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const PriceTagPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-emerald-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5">
      <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 mb-3">
        <DollarSign style={{ width: "clamp(0.4rem, 1vw, 0.6rem)" }} className="text-white" />
        <span
          className="text-white font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          BEST VALUE
        </span>
      </div>
      <h2
        data-field="title"
        className="font-extrabold leading-tight text-gray-900"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
    </div>
    <div
      className="mx-5 overflow-hidden rounded-xl shadow-lg border border-emerald-200"
      style={{ height: "35%" }}
      data-field="image"
    >
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-5 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-emerald-500 px-6 py-3 text-center cursor-pointer hover:bg-emerald-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-emerald-100">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const BestPickPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <div className="mb-2 flex items-center gap-1.5">
        <Award style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-yellow-400" />
        <span
          className="text-yellow-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          #1 Best Pick
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-yellow-400 px-6 py-3.5 text-center cursor-pointer hover:bg-yellow-500 transition-colors shadow-lg"
      >
        <span
          className="text-gray-900 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-white/70 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-white/40"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ShopNowPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-pink-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Recommended
        </span>
        <span
          data-field="siteURL"
          className="text-gray-600"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white mb-4"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-gray-800" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-pink-500 px-6 py-3.5 text-center cursor-pointer hover:bg-pink-600 transition-colors shadow-lg"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const ProductReviewPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="bg-orange-500 px-5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-white fill-white" />
          <span
            className="text-white font-bold"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            PRODUCT REVIEW
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-white/70 font-medium"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="mx-5 mt-4 overflow-hidden rounded-lg shadow-md" style={{ height: "35%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="px-5 pt-4 flex-1">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div className="mt-2 flex items-center gap-0.5">
          {[1, 2, 3, 4].map((s) => (
            <Star
              key={s}
              style={{ width: "clamp(0.4rem, 0.9vw, 0.6rem)" }}
              className="text-orange-400 fill-orange-400"
            />
          ))}
          <Star style={{ width: "clamp(0.4rem, 0.9vw, 0.6rem)" }} className="text-orange-200" />
        </div>
      </div>
      <div className="mx-5 mb-2">
        <div
          data-field="cta"
          className="rounded-lg bg-orange-500 px-6 py-3 text-center cursor-pointer hover:bg-orange-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3 border-t border-gray-100">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const TopPickPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-indigo-600 to-indigo-900 p-5 flex flex-col">
      <div className="flex items-center gap-1.5 mb-2">
        <ThumbsUp style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-indigo-200" />
        <span
          className="text-indigo-200 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          TOP PICK
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white/20 backdrop-blur-sm px-4 py-2.5 text-center cursor-pointer hover:bg-white/30 transition-colors border border-white/10"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span
          data-field="siteName"
          className="text-indigo-200 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="text-indigo-300/50 text-center" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        <span data-field="siteURL">{siteURL}</span>
      </div>
    </div>
  </div>
);

export const BuyGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <BookOpen style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-amber-600" />
            <span
              className="text-amber-600 font-bold uppercase tracking-widest"
              style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Buying Guide
            </span>
          </div>
          <span data-field="siteURL" className="text-amber-500" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 overflow-hidden rounded-xl shadow-lg border border-amber-200"
        style={{ height: "30%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center cursor-pointer hover:bg-amber-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3 border-t border-amber-100 mt-auto">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const DiscountBannerPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-600/90 via-fuchsia-700/70 to-fuchsia-900/95" />
    <div className="relative flex h-full flex-col p-6">
      <div className="rounded-full bg-white/20 px-3 py-0.5 self-start mb-3">
        <span
          data-field="siteName"
          className="text-white font-bold"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <Percent style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white" />
        <span
          className="text-white font-bold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          EXCLUSIVE DEAL
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white flex-1"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-xl bg-white p-4 shadow-xl text-center cursor-pointer hover:bg-fuchsia-50 transition-colors"
      >
        <span
          className="text-fuchsia-600 font-black"
          style={{ fontSize: "clamp(0.5rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const AffiliateHeroPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="h-[55%] overflow-hidden relative" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        <div className="absolute top-3 left-4 rounded-full bg-cyan-500/20 px-2.5 py-0.5 backdrop-blur-sm">
          <span
            data-field="siteName"
            className="text-cyan-300 font-bold"
            style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
        </div>
      </div>
      <div className="px-5 pt-3 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 mb-2">
          <Rocket style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-cyan-400" />
          <span
            className="text-cyan-400 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Must Have
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-white flex-1"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mb-3 rounded-lg bg-cyan-500 px-6 py-3.5 text-center cursor-pointer hover:bg-cyan-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="text-center py-2 border-t border-gray-800">
          <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const PromoCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-violet-500 to-purple-700 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Megaphone style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
          <span
            className="text-white/80 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            PROMO
          </span>
        </div>
        <span
          data-field="siteURL"
          className="text-white/40 rounded-full bg-white/10 px-2 py-0.5"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
        >
          {siteURL}
        </span>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-4 rounded-xl bg-white/10 backdrop-blur-sm p-4 border border-white/10">
        <h2
          data-field="title"
          className="font-bold leading-tight text-white"
          style={{
            fontSize: "clamp(1.2rem, 2.8vw, 2.2rem)",
            lineHeight: "1.2",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-white px-4 py-2 text-center cursor-pointer hover:bg-purple-50 transition-colors shadow-md"
      >
        <span
          className="text-purple-700 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const ValuePickPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-teal-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center gap-1.5 mb-2">
          <BadgeCheck style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-teal-600" />
          <span
            className="text-teal-600 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Value Pick
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 overflow-hidden rounded-xl shadow-md border border-teal-200"
        style={{ height: "32%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-teal-500 px-6 py-3 text-center cursor-pointer hover:bg-teal-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-3 border-t border-teal-100 mt-auto">
        <div className="flex items-center gap-2 justify-center">
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span className="text-gray-300">·</span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// QUOTE PINS
// ═══════════════════════════════════════

export const QuotePinTemplate = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gray-900/80" />
    <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
      <div
        className="mb-3 text-amber-400/50"
        style={{ fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 1, fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <h2
        data-field="title"
        className="mb-3 italic leading-tight text-white"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div
        className="mb-4 text-amber-400/50"
        style={{ fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 0.5, fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <div
        data-field="cta"
        className="rounded-full bg-amber-400/20 backdrop-blur-sm px-5 py-1.5 cursor-pointer hover:bg-amber-400/30 transition-colors"
      >
        <span
          className="text-amber-300 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="h-[1px] w-12 bg-amber-400/40 mt-3 mb-3" />
      <div className="flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-amber-300"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span className="text-gray-500">|</span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const BoldTypographyPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-black/25" />
    <div className="relative flex h-full flex-col items-center justify-center">
      <div className="relative w-full">
        <div className="absolute inset-0 bg-rose-600/90 blur-sm" />
        <div className="relative bg-rose-600/90 px-6 py-8">
          <div className="mb-2 flex justify-center">
            <span
              className="rounded-full bg-white/20 px-3 py-0.5 uppercase tracking-[0.2em] text-white/90"
              style={{
                fontSize: "clamp(0.7rem, 1.2vw, 1rem)",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 500,
              }}
            >
              Must Read
            </span>
          </div>
          <h2
            data-field="title"
            className="text-center uppercase leading-tight tracking-wide text-white"
            style={{
              fontSize: "clamp(0.8rem, 2.2vw, 1.4rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
            }}
          >
            {title}
          </h2>
          <div className="mt-3 flex justify-center">
            <div
              data-field="cta"
              className="rounded-full bg-white/20 px-5 py-1.5 cursor-pointer hover:bg-white/30 transition-colors"
            >
              <span
                className="text-white font-semibold uppercase tracking-wide"
                style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
              >
                {cta}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
      <div className="flex items-center gap-2 rounded-full bg-black/50 px-4 py-1.5 backdrop-blur-sm">
        <span
          data-field="siteName"
          className="text-white"
          style={{ fontSize: "clamp(0.45rem, 1.2vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
        <span className="text-white/40">|</span>
        <span data-field="siteURL" className="text-white/60" style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const WatercolorPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-rose-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-rose-200/60 blur-3xl" />
    <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-sky-200/60 blur-3xl" />
    <div className="relative flex h-full flex-col items-center justify-center px-8">
      <div
        className="mb-5 h-[35%] w-[75%] overflow-hidden rounded-3xl border-4 border-white/80 shadow-lg"
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mb-3 flex items-center gap-2">
        <div className="h-[1px] w-10 bg-rose-300" />
        <div className="text-rose-300" style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.7rem)" }}>
          ✿
        </div>
        <div className="h-[1px] w-10 bg-rose-300" />
      </div>
      <h2
        data-field="title"
        className="mb-3 text-center font-semibold leading-tight text-gray-800"
        style={{
          fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-full bg-rose-400 px-5 py-1.5 shadow-md cursor-pointer hover:bg-rose-500 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="font-medium text-rose-400"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span className="text-rose-300">·</span>
        <span data-field="siteURL" className="text-rose-300" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const InspirationQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-rose-900/90 via-rose-800/60 to-rose-700/30" />
    <div className="relative flex h-full flex-col justify-center items-center p-8 text-center">
      <div
        className="text-rose-200"
        style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <h2
        data-field="title"
        className="italic leading-tight text-white"
        style={{ fontSize: "clamp(0.8rem, 2.2vw, 1.4rem)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div
        className="text-rose-200"
        style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-full bg-white/20 backdrop-blur-sm px-5 py-1.5 cursor-pointer hover:bg-white/30 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 h-[1px] w-16 bg-rose-300/50" />
      <span
        data-field="siteName"
        className="mt-3 text-rose-200 font-semibold"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-rose-300/40" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const MotivationalCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-6">
      <div className="flex items-center gap-2 mb-4">
        <Flame style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-orange-500 fill-orange-500" />
        <span
          className="text-orange-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Motivation
        </span>
      </div>
      <div className="flex-1 flex items-center">
        <h2
          data-field="title"
          className="leading-tight text-white"
          style={{ fontSize: "clamp(1rem, 2.8vw, 1.8rem)", fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
        >
          {title}
        </h2>
      </div>
      <div className="overflow-hidden rounded-xl shadow-xl mt-4" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-orange-500 px-6 py-3 text-center cursor-pointer hover:bg-orange-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-gray-800 pt-3">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const WisdomQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-stone-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-6">
      <Feather
        style={{ width: "clamp(0.8rem, 2vw, 1.3rem)", height: "clamp(0.8rem, 2vw, 1.3rem)" }}
        className="text-stone-400 mb-4"
      />
      <div className="flex-1 flex items-center">
        <h2
          data-field="title"
          className="italic leading-relaxed text-stone-800"
          style={{
            fontSize: "clamp(0.85rem, 2.3vw, 1.5rem)",
            fontFamily: "'Libre Baskerville', serif",
            fontWeight: 700,
          }}
        >
          "{title}"
        </h2>
      </div>
      <div className="overflow-hidden rounded-lg shadow-md" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-stone-700 px-6 py-3 text-center cursor-pointer hover:bg-stone-800 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="h-[1px] flex-1 bg-stone-300" />
        <span
          data-field="siteName"
          className="text-stone-500"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <div className="h-[1px] flex-1 bg-stone-300" />
      </div>
      <div className="mt-1 text-center text-stone-400" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        <span data-field="siteURL">{siteURL}</span>
      </div>
    </div>
  </div>
);

export const SpeechBubblePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-sky-400 to-blue-600 p-5 flex flex-col items-center justify-center">
      <div className="w-full rounded-2xl bg-white p-5 shadow-xl relative">
        <h2
          data-field="title"
          className="leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div className="absolute -bottom-3 left-8 h-6 w-6 rotate-45 bg-white" />
      </div>
      <div
        className="mt-6 overflow-hidden rounded-full border-3 border-white/30 shadow-lg"
        style={{ width: "clamp(2.5rem, 7vw, 4.5rem)", height: "clamp(2.5rem, 7vw, 4.5rem)" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <span
        data-field="siteName"
        className="mt-2 text-white"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
      >
        {siteName}
      </span>
      <div
        data-field="cta"
        className="mt-2 rounded-full bg-white/20 backdrop-blur-sm px-5 py-1.5 cursor-pointer hover:bg-white/30 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <span data-field="siteURL" className="mt-1 text-white/50" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const TypeQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-6 justify-center items-center text-center">
      <div className="text-gray-600 font-mono" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: "0.8" }}>
        &lt;
      </div>
      <h2
        data-field="title"
        className="font-mono leading-tight text-white my-4"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
          lineHeight: "1.15",
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div className="text-gray-600 font-mono" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: "0.8" }}>
        /&gt;
      </div>
      <div
        className="mt-4 overflow-hidden rounded-md shadow-md"
        style={{ width: "60%", height: "18%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-green-500 px-5 py-1.5 cursor-pointer hover:bg-green-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-green-400 font-mono"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)" }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-gray-600 font-mono"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}
        >
          // {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ScriptQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-pink-200/80 via-pink-100/90 to-white/95" />
    <div className="relative flex h-full flex-col justify-center p-7 text-center">
      <div
        className="text-pink-400"
        style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontFamily: "'Dancing Script', cursive" }}
      >
        "
      </div>
      <h2
        data-field="title"
        className="italic leading-relaxed text-gray-800"
        style={{
          fontSize: "clamp(0.85rem, 2.3vw, 1.5rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600,
        }}
      >
        {title}
      </h2>
      <div
        className="text-pink-400"
        style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontFamily: "'Dancing Script', cursive" }}
      >
        "
      </div>
      <div
        data-field="cta"
        className="mt-2 mx-auto rounded-full bg-pink-400 px-5 py-1.5 cursor-pointer hover:bg-pink-500 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 mx-auto h-[1px] w-20 bg-pink-300" />
      <span
        data-field="siteName"
        className="mt-3 text-pink-500"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-pink-300" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const MinimalQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-8 justify-center">
      <div className="h-1 w-8 bg-gray-900 mb-6" />
      <h2
        data-field="title"
        className="leading-relaxed text-gray-900"
        style={{
          fontSize: "clamp(0.85rem, 2.3vw, 1.5rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 400,
        }}
      >
        {title}
      </h2>
      <div className="mt-4">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-900 px-6 py-3 text-center cursor-pointer hover:bg-gray-800 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-6 h-[1px] w-full bg-gray-200" />
      <div className="mt-4 flex items-center gap-3">
        <div className="h-8 w-8 overflow-hidden rounded-full" data-field="image">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div>
          <span
            data-field="siteName"
            className="text-gray-900 block"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
          >
            {siteName}
          </span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const FloralQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-green-50/90 via-green-50/95 to-green-100/90" />
    <div className="relative flex h-full flex-col items-center justify-center p-7 text-center">
      <div className="rounded-2xl border-2 border-green-300/50 p-5">
        <h2
          data-field="title"
          className="italic leading-relaxed text-green-900"
          style={{
            fontSize: "clamp(0.8rem, 2.2vw, 1.4rem)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
          }}
        >
          "{title}"
        </h2>
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-full bg-green-500 px-5 py-1.5 shadow-md cursor-pointer hover:bg-green-600 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <span
        data-field="siteName"
        className="mt-3 text-green-700 font-semibold"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-green-500/50" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const DarkQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gray-950/85" />
    <div className="relative flex h-full flex-col justify-center items-center p-8 text-center">
      <div
        className="text-gray-600"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <h2
        data-field="title"
        className="leading-relaxed text-gray-200"
        style={{ fontSize: "clamp(0.8rem, 2.2vw, 1.4rem)", fontFamily: "'Lora', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div
        className="text-gray-600"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-full bg-gray-700 px-5 py-1.5 cursor-pointer hover:bg-gray-600 transition-colors"
      >
        <span
          className="text-gray-200 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 h-[1px] w-12 bg-gray-700" />
      <span
        data-field="siteName"
        className="mt-3 text-gray-500"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-700" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const GradientQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 p-6 flex flex-col justify-center items-center text-center">
      <div
        className="text-white/30"
        style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: "0.6", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white my-4"
        style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.6rem)", fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
      >
        {title}
      </h2>
      <div
        className="text-white/30 rotate-180"
        style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: "0.6", fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>
      <div
        className="mt-4 overflow-hidden rounded-lg shadow-xl"
        style={{ width: "50%", height: "15%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-full bg-white/20 backdrop-blur-sm px-5 py-1.5 cursor-pointer hover:bg-white/30 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white/80"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
          · {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const FramedQuotePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <div className="flex-1 border-2 border-amber-300 rounded-lg p-4 flex flex-col">
        <div className="flex-1 border border-amber-200 rounded p-4 flex flex-col justify-center items-center text-center">
          <div className="text-amber-400 font-serif" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
            "
          </div>
          <h2
            data-field="title"
            className="font-serif font-bold italic leading-relaxed text-amber-900"
            style={{
              fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
              lineHeight: "1.15",
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            {title}
          </h2>
          <div className="text-amber-400 font-serif rotate-180" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
            "
          </div>
          <div
            data-field="cta"
            className="mt-2 rounded-full bg-amber-500 px-5 py-1.5 cursor-pointer hover:bg-amber-600 transition-colors shadow-md"
          >
            <span
              className="text-white font-semibold uppercase tracking-wide"
              style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {cta}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="h-6 w-6 overflow-hidden rounded-full border border-amber-300" data-field="image">
              <img src={image} alt={title} className="h-full w-full object-cover" />
            </div>
            <span
              data-field="siteName"
              className="font-serif text-amber-700"
              style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)" }}
            >
              {siteName}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 text-center">
        <span data-field="siteURL" className="text-amber-400" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const PoemCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/80 via-indigo-800/70 to-indigo-950/90" />
    <div className="relative flex h-full flex-col justify-center p-7">
      <div className="border-l-2 border-indigo-400 pl-4">
        <h2
          data-field="title"
          className="italic leading-loose text-indigo-100"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-full bg-indigo-400/30 backdrop-blur-sm px-5 py-1.5 text-center cursor-pointer hover:bg-indigo-400/50 transition-colors self-start"
      >
        <span
          className="text-indigo-100 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-[1px] flex-1 bg-indigo-500/30" />
        <div className="flex flex-col items-center">
          <span
            data-field="siteName"
            className="text-indigo-300"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span data-field="siteURL" className="text-indigo-500/40" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
            {siteURL}
          </span>
        </div>
        <div className="h-[1px] flex-1 bg-indigo-500/30" />
      </div>
    </div>
  </div>
);

export const PastelDreamPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-pink-100 via-purple-50 to-sky-100 shadow-xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col items-center justify-center px-7">
      <div className="mb-4 h-[30%] w-[70%] overflow-hidden rounded-[2rem] shadow-lg" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mb-3 rounded-full bg-white/70 px-4 py-1 shadow-sm">
        <span
          data-field="siteName"
          className="text-purple-500"
          style={{
            fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)",
            fontFamily: "'Dancing Script', cursive",
            fontWeight: 700,
          }}
        >
          ✨ {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 text-center leading-tight text-gray-700"
        style={{
          fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-full bg-purple-400 px-6 py-2 shadow-md cursor-pointer hover:bg-purple-500 transition-colors"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <span data-field="siteURL" className="mt-3 text-gray-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const BrutalistPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-none border-4 border-black bg-white shadow-[8px_8px_0_#000] border-[6px]"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col">
      <div className="border-b-4 border-black bg-yellow-400 px-4 py-2">
        <span
          data-field="siteName"
          className="font-mono font-black uppercase tracking-wider text-black"
          style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)" }}
        >
          {siteName}
        </span>
      </div>
      <div className="h-[35%] border-b-4 border-black" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <h2
          data-field="title"
          className="font-mono font-black uppercase leading-tight text-black"
          style={{ fontSize: "clamp(0.85rem, 2.3vw, 1.4rem)" }}
        >
          {title}
        </h2>
        <div>
          <div
            data-field="cta"
            className="border-4 border-black bg-yellow-400 px-6 py-3 text-center cursor-pointer hover:bg-yellow-300 transition-colors"
          >
            <span
              className="font-mono font-black uppercase text-black"
              style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)" }}
            >
              {cta}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t-4 border-black pt-3">
          <span className="font-mono font-bold text-black" style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}>
            ★
          </span>
          <span
            data-field="siteURL"
            className="font-mono text-gray-600"
            style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}
          >
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// REVIEW PINS
// ═══════════════════════════════════════

export const ExecutivePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="absolute inset-0 bg-gray-950" />
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "20px 20px",
      }}
    />
    <div className="relative flex h-[60%] items-end justify-center pb-2">
      <div
        className="overflow-hidden rounded-full border-[3px] border-amber-400/50 shadow-xl shadow-amber-400/10"
        style={{ width: "clamp(5rem, 40%, 9rem)", height: "clamp(5rem, 40%, 9rem)" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
    </div>
    <div className="relative flex h-[60%] flex-col items-center justify-start px-8 pt-4">
      <div className="mb-3 flex items-center gap-3">
        <div className="h-[1px] w-8 bg-amber-400/60" />
        <span
          className="uppercase tracking-[0.3em] text-amber-400/80"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
        >
          Executive Insights
        </span>
        <div className="h-[1px] w-8 bg-amber-400/60" />
      </div>
      <h2
        data-field="title"
        className="mb-3 text-center leading-tight text-white"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-lg bg-amber-400 px-6 py-3 text-center cursor-pointer hover:bg-amber-500 transition-colors shadow-md"
      >
        <span
          className="text-gray-900 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-auto flex flex-col items-center pb-4">
        <span
          data-field="siteName"
          className="tracking-wider text-amber-400"
          style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="mt-1 text-gray-500" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const FramedElegancePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-stone-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col p-5">
      <div className="relative h-[60%] overflow-hidden rounded-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-3 pt-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-[1.5px] w-6 bg-stone-400" />
          <div className="h-1.5 w-1.5 rounded-full bg-amber-600" />
          <div className="h-[1.5px] w-6 bg-stone-400" />
        </div>
        <h2
          data-field="title"
          className="mb-3 text-center leading-tight text-stone-800"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Libre Baskerville', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="rounded-lg bg-amber-600 px-6 py-3 text-center cursor-pointer hover:bg-amber-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-stone-200 pt-3">
        <span
          data-field="siteName"
          className="text-stone-700"
          style={{
            fontSize: "clamp(0.45rem, 1.2vw, 0.65rem)",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
          }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-stone-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DarkLuxePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3", background: "linear-gradient(160deg, #0f0f1a, #1a1025, #0d0d1a)" }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
    <div className="relative flex h-full flex-col p-7">
      <div className="mb-4 flex items-center gap-2">
        <div className="h-1 w-1 rounded-full bg-purple-400 shadow-[0_0_6px_rgba(168,85,247,0.5)]" />
        <span
          data-field="siteName"
          className="uppercase tracking-[0.2em] text-purple-300/70"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
      </div>
      <div className="mb-5 h-[35%] overflow-hidden rounded-xl border border-white/5" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <h2
        data-field="title"
        className="mb-4 leading-tight"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          background: "linear-gradient(135deg, #e2e8f0, #c4b5fd, #e2e8f0)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-center cursor-pointer hover:bg-purple-400/20 transition-colors self-start"
      >
        <span
          className="text-purple-300"
          style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-auto">
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const StarRatingPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-4">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <div className="h-[30%] mx-5 mt-3 overflow-hidden rounded-lg relative" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
      </div>
      <div className="px-5 pt-2 flex-1">
        <div className="flex gap-0.5 mb-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }}
              className={s <= 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}
            />
          ))}
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mb-2">
        <div
          data-field="cta"
          className="rounded-lg bg-yellow-400 px-6 py-3 text-center cursor-pointer hover:bg-yellow-500 transition-colors shadow-md"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mx-5 mb-4 rounded-lg bg-yellow-50 px-3 py-2 border border-yellow-100">
        <span
          className="text-yellow-700 font-bold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          ⭐ 4.5/5 — Highly Recommended
        </span>
      </div>
    </div>
  </div>
);

export const ProsConsPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="rounded-full bg-gray-200 px-2.5 py-0.5 self-start inline-block mb-2">
          <span
            data-field="siteName"
            className="text-gray-600 font-bold"
            style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "22%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3 grid grid-cols-2 gap-2 flex-1 min-h-0">
        <div className="rounded-lg bg-green-50 p-3 border border-green-200">
          <div className="flex items-center gap-1 mb-2">
            <ThumbsUp style={{ width: "clamp(0.4rem, 0.9vw, 0.6rem)" }} className="text-green-500" />
            <span
              className="text-green-600 font-bold"
              style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              PROS
            </span>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[2px] w-full rounded-full bg-green-200 mb-1.5" />
          ))}
        </div>
        <div className="rounded-lg bg-red-50 p-3 border border-red-200">
          <div className="flex items-center gap-1 mb-2">
            <ThumbsDown style={{ width: "clamp(0.4rem, 0.9vw, 0.6rem)" }} className="text-red-500" />
            <span
              className="text-red-600 font-bold"
              style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              CONS
            </span>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[2px] w-full rounded-full bg-red-200 mb-1.5" />
          ))}
        </div>
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-800 px-6 py-3 text-center cursor-pointer hover:bg-gray-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-2 border-t border-gray-200">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const VerdictCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/70 to-emerald-800/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <div className="flex items-center gap-1.5 mb-2">
        <CheckCircle style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-emerald-400" />
        <span
          className="text-emerald-400 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Final Verdict
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-emerald-500 px-6 py-3 text-center cursor-pointer hover:bg-emerald-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-emerald-200 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-emerald-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const RatingBarPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="bg-indigo-600 px-5 py-2.5">
      <span
        className="text-white font-bold"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        REVIEW
      </span>
    </div>
    <div className="mx-5 mt-4 overflow-hidden rounded-lg shadow-md" style={{ height: "25%" }} data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="px-5 pt-3">
      <h2
        data-field="title"
        className="font-extrabold leading-tight text-gray-900"
        style={{ fontSize: "clamp(0.7rem, 1.8vw, 1.15rem)", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-5 mt-2 space-y-1.5">
      {[
        { l: "Quality", v: 85 },
        { l: "Value", v: 90 },
        { l: "Design", v: 75 },
      ].map(({ l, v }) => (
        <div key={l}>
          <div className="flex justify-between mb-0.5">
            <span
              className="text-gray-600"
              style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {l}
            </span>
            <span className="text-indigo-600 font-bold" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
              {v}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full bg-indigo-500" style={{ width: `${v}%` }} />
          </div>
        </div>
      ))}
    </div>
    <div className="mx-5 mt-2">
      <div
        data-field="cta"
        className="rounded-lg bg-indigo-600 px-6 py-3 text-center cursor-pointer hover:bg-indigo-700 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-gray-100">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const ExpertReviewPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-slate-800 to-slate-950 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Shield style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-blue-400" />
          <span
            className="text-blue-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            EXPERT REVIEW
          </span>
        </div>
        <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3 rounded-lg bg-blue-500/10 border border-blue-500/20 p-3">
        <div className="flex items-center justify-between">
          <span
            className="text-blue-300 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Expert Score
          </span>
          <span className="text-white font-black" style={{ fontSize: "clamp(0.5rem, 1.3vw, 0.85rem)" }}>
            9.2/10
          </span>
        </div>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-blue-500 px-6 py-3 text-center cursor-pointer hover:bg-blue-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const UserReviewPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-orange-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="h-8 w-8 rounded-full bg-orange-200 flex items-center justify-center">
          <User style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-orange-600" />
        </div>
        <div>
          <span
            data-field="siteName"
            className="text-orange-700 font-bold block"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            User Review
          </span>
          <span className="text-orange-400" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
            {siteName}
          </span>
        </div>
      </div>
      <h2
        data-field="title"
        className="font-bold leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
    </div>
    <div
      className="mx-5 overflow-hidden rounded-xl shadow-md border border-orange-200"
      style={{ height: "30%" }}
      data-field="image"
    >
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-5 mt-3">
      <div
        data-field="cta"
        className="rounded-lg bg-orange-500 px-6 py-3 text-center cursor-pointer hover:bg-orange-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center px-5 py-3">
      <span data-field="siteURL" className="text-orange-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const ScoreCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-900/80 to-purple-800/30" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <div className="mb-3 flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-4 border-purple-400 flex items-center justify-center bg-purple-900/50">
          <span
            className="text-white"
            style={{
              fontSize: "clamp(0.7rem, 1.8vw, 1.2rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
            }}
          >
            A+
          </span>
        </div>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-white text-center"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-purple-400 px-6 py-3 text-center cursor-pointer hover:bg-purple-500 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="text-purple-300"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span
          data-field="siteURL"
          className="text-purple-500/50 ml-2"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const TestResultPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-cyan-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5">
      <div className="flex items-center gap-1.5 mb-2">
        <FlaskConical style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-cyan-600" />
        <span
          className="text-cyan-600 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Test Result
        </span>
      </div>
      <h2
        data-field="title"
        className="font-extrabold leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "25%" }} data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="mx-5 mt-3 space-y-1">
      {[
        { l: "Performance", s: "PASS", c: "bg-green-100 text-green-600" },
        { l: "Durability", s: "PASS", c: "bg-green-100 text-green-600" },
        { l: "Value", s: "GOOD", c: "bg-yellow-100 text-yellow-600" },
      ].map(({ l, s, c }) => (
        <div key={l} className="flex items-center justify-between rounded bg-white px-3 py-1.5 border border-cyan-100">
          <span
            className="text-gray-600"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {l}
          </span>
          <span className={`${c} rounded px-2 py-0.5 font-bold`} style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
            {s}
          </span>
        </div>
      ))}
    </div>
    <div className="mx-5 mt-2">
      <div
        data-field="cta"
        className="rounded-lg bg-cyan-500 px-6 py-3 text-center cursor-pointer hover:bg-cyan-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-cyan-100">
      <span
        data-field="siteName"
        className="font-semibold text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const CompactReviewPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-rose-500 to-rose-700 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <span
          className="text-white/80 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          QUICK REVIEW
        </span>
        <span
          data-field="siteName"
          className="rounded-full bg-white/20 px-2 py-0.5 text-white/70"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-3"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[
          { l: "Score", v: "9/10" },
          { l: "Price", v: "$$" },
          { l: "Rating", v: "★★★★" },
        ].map(({ l, v }) => (
          <div key={l} className="rounded-lg bg-white/10 p-2 text-center">
            <div className="text-white/60" style={{ fontSize: "clamp(0.2rem, 0.6vw, 0.35rem)" }}>
              {l}
            </div>
            <div className="text-white font-bold" style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)" }}>
              {v}
            </div>
          </div>
        ))}
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-white px-4 py-2 text-center cursor-pointer hover:bg-rose-50 transition-colors shadow-md"
      >
        <span
          className="text-rose-600 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DetailedReviewPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <SearchIcon style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-gray-500" />
            <span
              className="text-gray-500 font-bold uppercase tracking-widest"
              style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              In-Depth Review
            </span>
          </div>
          <span
            data-field="siteName"
            className="text-gray-400 font-medium"
            style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "22%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden space-y-1">
        {["Overview", "Features", "Performance", "Verdict"].map((s, i) => (
          <div key={s} className="flex items-center gap-2 rounded bg-gray-50 px-3 py-1.5">
            <span className="text-gray-400 font-bold" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
              {i + 1}
            </span>
            <span
              className="text-gray-700 font-medium"
              style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {s}
            </span>
            <div className="h-[2px] flex-1 rounded-full bg-gray-200" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-800 px-6 py-3 text-center cursor-pointer hover:bg-gray-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-2 border-t border-gray-100">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const QuickVerdictPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/70 to-gray-800/20" />
    <div className="relative flex h-full flex-col">
      <div className="p-5">
        <span
          data-field="siteName"
          className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/60 backdrop-blur-sm font-semibold"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="flex-1" />
      <div className="p-6 pt-0">
        <div className="flex items-center gap-1.5 mb-2">
          <Zap style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-yellow-400 fill-yellow-400" />
          <span
            className="text-yellow-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            QUICK VERDICT
          </span>
        </div>
        <h2
          data-field="title"
          className="font-black leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 rounded-full bg-green-500 px-6 py-3 text-center cursor-pointer hover:bg-green-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mt-3 text-center">
          <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const ReviewSummaryPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <ClipboardCheck style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-amber-600" />
            <span
              className="text-amber-600 font-bold uppercase tracking-widest"
              style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Review Summary
            </span>
          </div>
          <span data-field="siteURL" className="text-amber-500" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 flex gap-3" style={{ height: "25%" }}>
        <div className="w-1/2 overflow-hidden rounded-lg shadow-md" data-field="image">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="w-1/2 flex flex-col justify-center gap-1.5">
          {[
            { l: "Overall", v: "9/10" },
            { l: "Value", v: "8/10" },
            { l: "Quality", v: "9.5/10" },
          ].map(({ l, v }) => (
            <div key={l} className="rounded bg-white px-2 py-1 shadow-sm border border-amber-100">
              <div className="text-amber-500" style={{ fontSize: "clamp(0.2rem, 0.6vw, 0.35rem)" }}>
                {l}
              </div>
              <div className="text-gray-900 font-bold" style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)" }}>
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-amber-500 px-6 py-3 text-center cursor-pointer hover:bg-amber-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="text-center px-5 py-3">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const MonochromePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div
      className="absolute right-0 top-0 h-[60%] w-[60%] bg-black"
      style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
    />
    <div className="relative flex h-full flex-col p-7">
      <div className="mb-4 h-[35%] overflow-hidden rounded-xl grayscale" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <h2
        data-field="title"
        className="mb-3 leading-tight text-black"
        style={{ fontSize: "clamp(0.9rem, 2.4vw, 1.5rem)", fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mb-3 rounded-lg bg-black px-4 py-2 text-center cursor-pointer hover:bg-gray-800 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-black text-center text-[0.4rem] font-bold leading-6 text-white">
            {siteName.charAt(0)}
          </div>
          <span
            data-field="siteName"
            className="text-black"
            style={{
              fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
            }}
          >
            {siteName}
          </span>
        </div>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CorporateBandPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-slate-900/95 px-7 py-8 backdrop-blur-sm">
      <div className="mb-2">
        <span
          data-field="siteName"
          className="rounded bg-sky-500 px-2 py-0.5 uppercase tracking-wider text-white"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.4rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 leading-tight text-white"
        style={{ fontSize: "clamp(0.85rem, 2.3vw, 1.4rem)", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-lg bg-sky-500 px-6 py-3 text-center cursor-pointer hover:bg-sky-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-[2px] w-8 bg-sky-400" />
        <span data-field="siteURL" className="text-sky-300/70" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// COMPARISON PINS
// ═══════════════════════════════════════

export const BeforeAfterPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-100 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col p-5">
      <div className="mb-3 text-center">
        <span
          className="rounded-full bg-rose-500 px-3 py-1 font-bold uppercase tracking-wider text-white"
          style={{ fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Transformation
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 text-center font-bold leading-tight text-gray-900"
        style={{ fontSize: "clamp(0.8rem, 2.1vw, 1.3rem)", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex flex-1 gap-2" data-field="image">
        <div className="relative flex-1 overflow-hidden rounded-xl">
          <img src={image} alt="Before" className="h-full w-full object-cover grayscale" />
          <div className="absolute bottom-2 left-2 rounded bg-gray-900/70 px-2 py-0.5">
            <span className="font-bold text-white" style={{ fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)" }}>
              BEFORE
            </span>
          </div>
        </div>
        <div className="relative flex-1 overflow-hidden rounded-xl">
          <img src={image} alt="After" className="h-full w-full object-cover" />
          <div className="absolute bottom-2 left-2 rounded bg-rose-500/90 px-2 py-0.5">
            <span className="font-bold text-white" style={{ fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)" }}>
              AFTER
            </span>
          </div>
        </div>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-rose-500 px-6 py-3 text-center cursor-pointer hover:bg-rose-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-medium text-gray-600"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SplitLayoutPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[60%] w-full overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div
        className="absolute -bottom-1 left-0 right-0 h-12 bg-teal-800"
        style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </div>
    <div className="flex h-[60%] flex-col items-start justify-center bg-teal-800 px-8">
      <div className="mb-3 flex items-center gap-2">
        <div className="h-[3px] w-8 rounded-full bg-amber-400" />
        <span
          className="uppercase tracking-[0.2em] text-amber-400"
          style={{ fontSize: "clamp(0.4rem, 1.1vw, 0.6rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          Featured
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.1vw, 2.5rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-lg bg-amber-400 px-6 py-3 text-center cursor-pointer hover:bg-amber-500 transition-colors shadow-md"
      >
        <span
          className="text-teal-900 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-teal-200"
          style={{ fontSize: "clamp(0.45rem, 1.2vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-teal-400/60" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          | {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DuotonePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/80 to-purple-700/80 mix-blend-multiply" />
    <div className="relative flex h-full flex-col justify-between p-7">
      <div className="flex">
        <div className="rounded-md bg-white px-3 py-1">
          <span
            className="uppercase tracking-wider text-purple-700"
            style={{
              fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
            }}
          >
            Trending
          </span>
        </div>
      </div>
      <div>
        <h2
          data-field="title"
          className="mb-3 leading-tight text-white drop-shadow-lg"
          style={{
            fontSize: "clamp(0.95rem, 2.6vw, 1.6rem)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mb-3 rounded-lg bg-white px-4 py-2 text-center cursor-pointer hover:bg-purple-50 transition-colors shadow-md"
        >
          <span
            className="text-purple-700 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span
            data-field="siteName"
            className="text-white"
            style={{
              fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
            }}
          >
            {siteName}
          </span>
          <span data-field="siteURL" className="text-white/60" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const VsCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full p-5">
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-3"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 flex gap-2" data-field="image">
        <div className="w-1/2 overflow-hidden rounded-xl border border-gray-700">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="w-1/2 overflow-hidden rounded-xl border border-gray-700">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            style={{ filter: "hue-rotate(180deg)" }}
          />
        </div>
      </div>
      <div className="my-3 flex items-center justify-center">
        <div className="rounded-full bg-red-500 p-2 shadow-lg shadow-red-500/30">
          <Swords style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white" />
        </div>
      </div>
      <div
        data-field="cta"
        className="rounded-lg bg-red-500 px-6 py-3 text-center cursor-pointer hover:bg-red-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SideBySidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <span
          className="text-blue-500 font-bold uppercase tracking-widest"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Comparison
        </span>
        <h2
          data-field="title"
          className="mt-1 font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 flex gap-2" style={{ height: "28%" }} data-field="image">
        <div className="w-1/2 overflow-hidden rounded-lg shadow-md border-2 border-blue-200">
          <img src={image} alt="A" className="h-full w-full object-cover" />
        </div>
        <div className="w-1/2 overflow-hidden rounded-lg shadow-md border-2 border-orange-200">
          <img src={image} alt="B" className="h-full w-full object-cover" style={{ filter: "saturate(0.5)" }} />
        </div>
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-blue-500 px-6 py-3 text-center cursor-pointer hover:bg-blue-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="text-center px-5 py-3 border-t border-gray-100">
        <span
          data-field="siteName"
          className="text-gray-600 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span className="mx-2 text-gray-300">·</span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CompareTablePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "18%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex-1 min-h-0 overflow-hidden">
        <div className="grid grid-cols-3 gap-0 rounded-lg overflow-hidden border border-gray-200">
          <div className="bg-gray-200 px-2 py-1.5">
            <span className="text-gray-500 font-bold" style={{ fontSize: "clamp(0.25rem, 0.6vw, 0.35rem)" }}>
              Feature
            </span>
          </div>
          <div className="bg-blue-100 px-2 py-1.5 text-center">
            <span className="text-blue-600 font-bold" style={{ fontSize: "clamp(0.25rem, 0.6vw, 0.35rem)" }}>
              A
            </span>
          </div>
          <div className="bg-red-100 px-2 py-1.5 text-center">
            <span className="text-red-600 font-bold" style={{ fontSize: "clamp(0.25rem, 0.6vw, 0.35rem)" }}>
              B
            </span>
          </div>
          {["Price", "Quality", "Speed"].map((f, i) => (
            <div key={f} className="contents">
              <div className="bg-white px-2 py-1 border-t border-gray-100">
                <span className="text-gray-600" style={{ fontSize: "clamp(0.2rem, 0.6vw, 0.35rem)" }}>
                  {f}
                </span>
              </div>
              <div className="bg-white px-2 py-1 border-t border-gray-100 text-center">
                <span className="text-blue-500" style={{ fontSize: "clamp(0.2rem, 0.6vw, 0.35rem)" }}>
                  {i % 2 === 0 ? "★★★★" : "★★★"}
                </span>
              </div>
              <div className="bg-white px-2 py-1 border-t border-gray-100 text-center">
                <span className="text-red-500" style={{ fontSize: "clamp(0.2rem, 0.6vw, 0.35rem)" }}>
                  {i % 2 === 0 ? "★★★" : "★★★★"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-800 px-6 py-3 text-center cursor-pointer hover:bg-gray-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-2 border-t border-gray-200">
        <div className="flex items-center gap-2 justify-center">
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span className="text-gray-300">·</span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const PickWinnerPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/90 via-yellow-800/60 to-yellow-700/20" />
    <div className="relative flex h-full flex-col">
      <div className="flex-1" />
      <div className="p-6 pt-0">
        <Crown style={{ width: "clamp(1rem, 2.5vw, 1.8rem)" }} className="text-yellow-400 mb-3" />
        <span
          className="text-yellow-400 font-bold uppercase tracking-widest mb-1 block"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          And The Winner Is...
        </span>
        <h2
          data-field="title"
          className="font-black leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 rounded-lg bg-yellow-500 px-6 py-3 text-center cursor-pointer hover:bg-yellow-600 transition-colors shadow-md"
        >
          <span
            className="text-yellow-900 font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span
            data-field="siteName"
            className="text-yellow-200 font-semibold"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span
            data-field="siteURL"
            className="text-yellow-300/40"
            style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}
          >
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const OptionABPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full flex flex-col">
      <div className="h-[40%] flex" data-field="image">
        <div className="w-1/2 bg-blue-500 overflow-hidden relative">
          <img src={image} alt="A" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-black" style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}>
              A
            </span>
          </div>
        </div>
        <div className="w-1/2 bg-red-500 overflow-hidden relative">
          <img
            src={image}
            alt="B"
            className="h-full w-full object-cover opacity-70"
            style={{ filter: "hue-rotate(90deg)" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-black" style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}>
              B
            </span>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-white p-5 flex flex-col justify-between">
        <div>
          <span
            className="text-gray-400 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Which is better?
          </span>
          <h2
            data-field="title"
            className="mt-1 font-extrabold leading-tight text-gray-900"
            style={{
              fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
              lineHeight: "1.15",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            {title}
          </h2>
        </div>
        <div
          data-field="cta"
          className="rounded-lg bg-gray-900 px-6 py-3 text-center cursor-pointer hover:bg-gray-800 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const FaceOffPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-gray-900 to-gray-950 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <span
          className="text-red-500 font-black uppercase tracking-widest"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Face-Off
        </span>
        <span
          data-field="siteName"
          className="text-gray-600"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 relative overflow-hidden rounded-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-red-500 px-3 py-1 shadow-lg shadow-red-500/40">
            <span className="text-white font-black" style={{ fontSize: "clamp(0.5rem, 1.3vw, 0.85rem)" }}>
              VS
            </span>
          </div>
        </div>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-red-500 px-6 py-3 text-center cursor-pointer hover:bg-red-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const MatchUpPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-indigo-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center gap-1.5 mb-2">
          <Scale style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-indigo-500" />
          <span
            className="text-indigo-500 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Match-Up
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 flex gap-3" style={{ height: "28%" }} data-field="image">
        <div className="w-1/2 overflow-hidden rounded-xl shadow-md border-2 border-indigo-300">
          <img src={image} alt="A" className="h-full w-full object-cover" />
        </div>
        <div className="w-1/2 overflow-hidden rounded-xl shadow-md border-2 border-pink-300">
          <img src={image} alt="B" className="h-full w-full object-cover" style={{ filter: "sepia(0.5)" }} />
        </div>
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-indigo-500 px-6 py-3 text-center cursor-pointer hover:bg-indigo-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="text-center px-5 py-3">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span className="mx-2 text-gray-300">·</span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const ContrastCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full flex flex-col">
      <div className="h-1/2 bg-white p-5 flex flex-col justify-center">
        <span
          className="text-gray-400 font-bold uppercase tracking-widest mb-1"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Before
        </span>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{ fontSize: "clamp(0.7rem, 1.8vw, 1.15rem)", fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>
        <div className="mt-2 h-14 overflow-hidden rounded-lg shadow-sm border border-gray-200" data-field="image">
          <img src={image} alt={title} className="h-full w-full object-cover grayscale" />
        </div>
      </div>
      <div className="h-1/2 bg-gray-900 p-5 flex flex-col justify-center">
        <span
          className="text-gray-500 font-bold uppercase tracking-widest mb-1"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          After
        </span>
        <h2
          className="font-extrabold leading-tight text-white"
          style={{ fontSize: "clamp(0.7rem, 1.8vw, 1.15rem)", fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-2 rounded-lg bg-white px-4 py-1.5 text-center cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <span
            className="text-gray-900 font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 px-2 py-1 shadow-lg z-10">
      <span className="text-white font-bold" style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)" }}>
        VS
      </span>
    </div>
    <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
      <span
        data-field="siteName"
        className="text-gray-400 font-semibold"
        style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const WeighInPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-teal-500 to-cyan-700 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Weight style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
          <span
            className="text-white/80 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            WEIGH IN
          </span>
        </div>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-white px-4 py-2 text-center cursor-pointer hover:bg-teal-50 transition-colors shadow-md"
      >
        <span
          className="text-teal-700 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const BattleCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-red-900/80 via-red-800/60 to-red-950/90" />
    <div className="relative flex h-full flex-col justify-center items-center p-6 text-center">
      <span
        className="text-red-300 font-black uppercase tracking-[0.3em] mb-3"
        style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Ultimate Battle
      </span>
      <div className="text-white font-black" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: "0.9" }}>
        VS
      </div>
      <div className="my-3 h-[2px] w-20 bg-red-400" />
      <h2
        data-field="title"
        className="font-black leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/10 cursor-pointer hover:bg-white/20 transition-colors"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-red-200 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-red-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const TwoColumnPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 overflow-hidden rounded-lg shadow-md" style={{ height: "20%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-2 flex gap-3 flex-1 min-h-0 overflow-hidden">
        <div className="w-1/2">
          <div className="rounded-t-lg bg-blue-500 px-3 py-1.5 text-center">
            <span className="text-white font-bold" style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)" }}>
              Column A
            </span>
          </div>
          <div className="space-y-1 rounded-b-lg border border-t-0 border-blue-200 p-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[2px] w-full rounded-full bg-blue-100" />
            ))}
          </div>
        </div>
        <div className="w-1/2">
          <div className="rounded-t-lg bg-orange-500 px-3 py-1.5 text-center">
            <span className="text-white font-bold" style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)" }}>
              Column B
            </span>
          </div>
          <div className="space-y-1 rounded-b-lg border border-t-0 border-orange-200 p-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[2px] w-full rounded-full bg-orange-100" />
            ))}
          </div>
        </div>
      </div>
      <div className="mx-5 mt-2">
        <div
          data-field="cta"
          className="rounded-lg bg-gray-800 px-6 py-3 text-center cursor-pointer hover:bg-gray-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-2 border-t border-gray-100 flex items-center justify-between">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DecisionCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-amber-500 to-orange-600 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <HelpCircle style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
          <span
            className="text-white/80 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            DECISION GUIDE
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-white/50"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white px-4 py-2.5 text-center cursor-pointer hover:bg-orange-50 transition-colors shadow-md"
      >
        <span
          className="text-orange-600 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const GeometricPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="absolute -right-10 -top-10 h-40 w-40 rotate-45 border-4 border-emerald-400/20" />
    <div className="absolute -left-8 bottom-20 h-24 w-24 rounded-full border-4 border-pink-400/20" />
    <div className="relative flex h-full flex-col p-7">
      <div
        className="mb-5 h-[35%] overflow-hidden rounded-xl"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mb-3 inline-flex self-start rounded bg-emerald-500/20 px-2.5 py-1">
        <span
          data-field="siteName"
          className="uppercase tracking-wider text-emerald-400"
          style={{
            fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
          }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 leading-tight text-white"
        style={{ fontSize: "clamp(0.85rem, 2.3vw, 1.4rem)", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-lg bg-emerald-500 px-6 py-3 text-center cursor-pointer hover:bg-emerald-600 transition-colors shadow-md self-start"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-auto flex items-center gap-2">
        <div className="h-[2px] w-6 bg-emerald-400" />
        <span data-field="siteURL" className="text-gray-500" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// TUTORIAL PINS
// ═══════════════════════════════════════

export const TimelinePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-slate-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-[32%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
    </div>
    <div className="relative flex flex-1 flex-col px-7 py-4">
      <div className="absolute bottom-5 left-10 top-5 w-[2px] bg-indigo-200" />
      <div className="relative mb-3 flex items-start gap-3 pl-5">
        <div className="absolute left-[1px] top-0.5 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white" />
        <h2
          data-field="title"
          className="font-bold leading-tight text-gray-900"
          style={{ fontSize: "clamp(0.8rem, 2.1vw, 1.3rem)", fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>
      </div>
      <div className="relative mb-2 pl-5">
        <div className="absolute left-[3px] top-1 h-2 w-2 rounded-full bg-indigo-300" />
        <span className="text-gray-500" style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}>
          Read the full article
        </span>
      </div>
      <div className="mt-2 pl-5">
        <div
          data-field="cta"
          className="rounded-lg bg-indigo-500 px-6 py-3 text-center cursor-pointer hover:bg-indigo-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span
          data-field="siteName"
          className="font-medium text-gray-600"
          style={{ fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CollagePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="grid h-[55%] grid-cols-2 grid-rows-2 gap-1 p-2" data-field="image">
      <div className="overflow-hidden rounded-lg">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="overflow-hidden rounded-lg">
        <img src={image} alt={title} className="h-full w-full object-cover scale-125" />
      </div>
      <div className="overflow-hidden rounded-lg">
        <img src={image} alt={title} className="h-full w-full object-cover scale-110 object-bottom" />
      </div>
      <div className="overflow-hidden rounded-lg">
        <img src={image} alt={title} className="h-full w-full object-cover grayscale" />
      </div>
    </div>
    <div className="flex h-[55%] flex-col justify-center px-7">
      <div className="mb-2">
        <span
          className="rounded bg-emerald-500 px-2 py-0.5 uppercase tracking-wider text-white"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.4rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          Gallery
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-3 leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mb-2 rounded-lg bg-emerald-500 px-6 py-3 text-center cursor-pointer hover:bg-emerald-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-gray-400"
          style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const StepByStepPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="relative h-[30%] overflow-hidden" data-field="image">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
    </div>
    <div className="px-5 pt-2">
      <span
        className="text-violet-500 uppercase tracking-widest"
        style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
      >
        Step by Step
      </span>
      <h2
        data-field="title"
        className="mt-1 leading-tight text-gray-900"
        style={{
          fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
    </div>
    <div className="mx-5 mt-2 space-y-1">
      {["Step 1: Prepare", "Step 2: Execute", "Step 3: Review"].map((s, i) => (
        <div key={s} className="flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-1.5 border border-violet-100">
          <div className="h-4 w-4 rounded-full bg-violet-500 text-white flex items-center justify-center text-[0.4rem] font-bold">
            {i + 1}
          </div>
          <span
            className="text-violet-700"
            style={{
              fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500,
            }}
          >
            {s}
          </span>
        </div>
      ))}
    </div>
    <div className="mx-5 mt-2">
      <div
        data-field="cta"
        className="rounded-lg bg-violet-500 px-6 py-3 text-center cursor-pointer hover:bg-violet-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 border-t border-gray-100">
      <span
        data-field="siteName"
        className="text-gray-700"
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
      >
        {siteName}
      </span>
      <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
        {siteURL}
      </span>
    </div>
  </div>
);

export const VideoTutorialPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/50 to-gray-800/20" />
    <div className="relative flex h-full flex-col items-center justify-center p-6">
      <div className="rounded-full bg-red-500 p-4 shadow-xl shadow-red-500/30 mb-4">
        <Play
          style={{ width: "clamp(1rem, 2.5vw, 1.8rem)", height: "clamp(1rem, 2.5vw, 1.8rem)" }}
          className="text-white fill-white"
        />
      </div>
      <span
        className="text-red-400 font-bold uppercase tracking-widest mb-2"
        style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
      >
        Video Tutorial
      </span>
      <h2
        data-field="title"
        className="font-black leading-tight text-white text-center"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-red-500 px-5 py-2 text-center cursor-pointer hover:bg-red-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white/70 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const LessonCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-b from-blue-600 to-blue-800 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <GraduationCap style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-blue-200" />
          <span
            className="text-blue-200 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            LESSON
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-blue-300/60"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white/20 backdrop-blur-sm px-4 py-2 text-center cursor-pointer hover:bg-white/30 transition-colors border border-white/10"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span data-field="siteURL" className="text-blue-300/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const CoursePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <BookOpen style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-emerald-400" />
          <span
            className="text-emerald-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            FREE COURSE
          </span>
        </div>
        <span
          data-field="siteName"
          className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-emerald-300 font-semibold"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-gray-800" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-emerald-500 px-6 py-3 text-center cursor-pointer hover:bg-emerald-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center border-t border-gray-800 pt-2">
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const SkillCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-orange-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2">
        <div className="flex items-center gap-1.5 mb-2">
          <Puzzle style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-orange-500" />
          <span
            className="text-orange-500 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Skill Card
          </span>
        </div>
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 overflow-hidden rounded-xl shadow-lg border border-orange-200"
        style={{ height: "28%" }}
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-orange-500 px-6 py-3 text-center cursor-pointer hover:bg-orange-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="px-5 py-3 border-t border-orange-100">
        <div className="flex items-center gap-2 justify-center">
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span className="text-gray-300">·</span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const LearnHowPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-sky-900/90 via-sky-800/60 to-sky-700/20" />
    <div className="relative flex h-full flex-col">
      <div className="p-5">
        <span
          data-field="siteName"
          className="rounded-full bg-white/10 px-2.5 py-0.5 text-sky-200 backdrop-blur-sm font-semibold"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="flex-1" />
      <div className="p-6 pt-0">
        <Lightbulb style={{ width: "clamp(0.8rem, 2vw, 1.3rem)" }} className="text-yellow-300 mb-3" />
        <span
          className="text-sky-300 font-bold uppercase tracking-widest mb-1 block"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Learn How
        </span>
        <h2
          data-field="title"
          className="font-black leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 rounded-lg bg-sky-500 px-6 py-3 text-center cursor-pointer hover:bg-sky-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mt-3 text-center">
          <span data-field="siteURL" className="text-sky-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const GuidedStepsPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-rose-50 to-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Route style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-rose-500" />
          <span
            className="text-rose-500 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Guided Steps
          </span>
        </div>
        <span data-field="siteURL" className="text-rose-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="mx-5 mt-3 overflow-hidden rounded-lg shadow-md" style={{ height: "25%" }} data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-rose-500 px-6 py-3 text-center cursor-pointer hover:bg-rose-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-semibold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="text-center px-5 py-3">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const MasterClassPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/50 to-gray-900/90" />
    <div className="relative flex h-full flex-col p-6">
      <div className="flex items-center justify-between mb-auto">
        <div className="flex items-center gap-2">
          <Award style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-amber-400" />
          <span
            className="text-amber-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            MASTERCLASS
          </span>
        </div>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white"
        style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.6rem)", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="mt-3 h-[1px] w-16 bg-amber-400" />
      <div
        data-field="cta"
        className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-center cursor-pointer hover:bg-amber-400/20 transition-colors"
      >
        <span
          className="text-amber-400 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="text-white/70 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const TrainingCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-green-500 to-emerald-700 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Dumbbell style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
          <span
            className="text-white/80 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            TRAINING
          </span>
        </div>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white px-4 py-2 text-center cursor-pointer hover:bg-green-50 transition-colors shadow-md"
      >
        <span
          className="text-emerald-700 font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const WorkshopPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Hammer style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-amber-600" />
          <span
            className="text-amber-600 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Workshop
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-amber-500"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 mt-3 overflow-hidden rounded-xl shadow-lg border-2 border-amber-200 flex-1 min-h-0"
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-xl bg-amber-500 p-3 text-center shadow-md cursor-pointer hover:bg-amber-600 transition-colors"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3 border-t border-amber-100">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DemoCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Monitor style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-cyan-400" />
          <span
            className="text-cyan-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            LIVE DEMO
          </span>
        </div>
        <span
          data-field="siteName"
          className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-cyan-300"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-extrabold leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-gray-700 relative" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute top-2 left-2 flex gap-1">
          <div className="h-2 w-2 rounded-full bg-red-500" />
          <div className="h-2 w-2 rounded-full bg-yellow-500" />
          <div className="h-2 w-2 rounded-full bg-green-500" />
        </div>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-cyan-500 px-6 py-3 text-center cursor-pointer hover:bg-cyan-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 text-center border-t border-gray-800 pt-2">
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const PracticePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-lime-400 to-green-600 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Target style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
        <span
          className="text-white/80 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          PRACTICE
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-white/20 backdrop-blur-sm p-3 text-center border border-white/10 cursor-pointer hover:bg-white/30 transition-colors"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2 justify-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const PolaroidPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-amber-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex h-full flex-col items-center justify-center p-6">
      <div className="w-[85%] rotate-[-2deg] rounded-sm bg-white p-3 shadow-[4px_6px_20px_rgba(0,0,0,0.15)]">
        <div className="aspect-square w-full overflow-hidden" data-field="image">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="px-2 pb-2 pt-4">
          <h2
            data-field="title"
            className="leading-tight text-gray-800"
            style={{
              fontSize: "clamp(1.2rem, 2.8vw, 2.2rem)",
              lineHeight: "1.2",
              fontFamily: "'Libre Baskerville', serif",
              fontWeight: 700,
            }}
          >
            {title}
          </h2>
        </div>
      </div>
      <div
        data-field="cta"
        className="mt-3 rounded-full bg-amber-500 px-5 py-1.5 cursor-pointer hover:bg-amber-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-semibold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-amber-700"
          style={{
            fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)",
            fontFamily: "'Dancing Script', cursive",
            fontWeight: 700,
          }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-amber-400" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
          | {siteURL}
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════
// FREEBIE PINS
// ═══════════════════════════════════════

export const GradientMeshPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400" />
    <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/40 blur-3xl" />
    <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-yellow-400/30 blur-3xl" />
    <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
      <div className="mb-6 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
        <span
          data-field="siteName"
          className="uppercase tracking-[0.2em] text-white/90"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="mb-6 leading-tight text-white"
        style={{ fontSize: "clamp(1.1rem, 3vw, 1.8rem)", fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-lg bg-white/20 backdrop-blur-sm px-5 py-2 cursor-pointer hover:bg-white/30 transition-colors border border-white/20"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <div className="h-[2px] w-8 bg-white/40" />
        <span
          data-field="siteURL"
          className="text-white/70"
          style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteURL}
        </span>
        <div className="h-[2px] w-8 bg-white/40" />
      </div>
    </div>
  </div>
);

export const NeonGlowPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gray-950/75" />
    <div className="absolute inset-4 rounded-xl border border-cyan-400/40 shadow-[inset_0_0_30px_rgba(34,211,238,0.08)]" />
    <div className="relative flex h-full flex-col justify-between p-8">
      <div className="flex justify-between items-start">
        <span
          data-field="siteName"
          className="font-mono uppercase tracking-widest text-cyan-400"
          style={{ fontSize: "clamp(0.4rem, 1.1vw, 0.65rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
        <div className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
      </div>
      <div className="flex flex-col items-center px-2">
        <h2
          data-field="title"
          className="text-center leading-tight text-white"
          style={{
            fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            textShadow: "0 0 30px rgba(34,211,238,0.15)",
          }}
        >
          {title}
        </h2>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div
          data-field="cta"
          className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 backdrop-blur-sm cursor-pointer hover:bg-cyan-400/20 transition-colors"
        >
          <span
            className="text-cyan-300 font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <span
          data-field="siteURL"
          className="font-mono text-cyan-300"
          style={{ fontSize: "clamp(0.5rem, 1.2vw, 0.75rem)" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const GlassmorphPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover scale-110" />
    <div className="absolute inset-0 bg-black/20" />
    <div className="relative flex h-full flex-col justify-between p-5">
      <div className="rounded-2xl border border-white/20 bg-white/15 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[0.45rem] font-bold text-white backdrop-blur-sm">
            {siteName.charAt(0)}
          </div>
          <span
            data-field="siteName"
            className="text-white"
            style={{
              fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
            }}
          >
            {siteName}
          </span>
        </div>
      </div>
      <div className="rounded-2xl border border-white/20 bg-white/15 px-6 py-6 backdrop-blur-md">
        <h2
          data-field="title"
          className="mb-3 leading-tight text-white"
          style={{
            fontSize: "clamp(0.85rem, 2.3vw, 1.4rem)",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="rounded-lg bg-white/20 px-4 py-2 text-center cursor-pointer hover:bg-white/30 transition-colors"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mt-2">
          <span data-field="siteURL" className="text-white/60" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const FreeDownloadPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/70 to-blue-800/20" />
    <div className="relative flex h-full flex-col">
      <div className="p-5">
        <span
          data-field="siteName"
          className="rounded-full bg-blue-400/20 px-2.5 py-0.5 text-blue-200 backdrop-blur-sm font-bold"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="flex-1" />
      <div className="p-6 pt-0">
        <span
          className="text-blue-300 font-bold uppercase tracking-widest mb-1 block"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          Free Download
        </span>
        <h2
          data-field="title"
          className="font-black leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 justify-center cursor-pointer hover:bg-blue-600 transition-colors shadow-md"
        >
          <Download style={{ width: "clamp(0.4rem, 1vw, 0.6rem)" }} className="text-white" />
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mt-3 text-center">
          <span data-field="siteURL" className="text-blue-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const GiveawayCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-pink-500 to-rose-600 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Gift style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white/80" />
          <span
            className="text-white/80 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            GIVEAWAY
          </span>
        </div>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border-2 border-white/20" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-xl bg-white p-3 text-center shadow-lg cursor-pointer hover:bg-rose-50 transition-colors"
      >
        <span
          className="text-rose-600 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const FreeResourcePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-violet-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <FileDown style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-violet-500" />
          <span
            className="text-violet-500 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Free Resource
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-violet-400"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 mt-3 overflow-hidden rounded-xl shadow-lg border border-violet-200 flex-1 min-h-0"
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-xl bg-violet-500 p-3 text-center shadow-md cursor-pointer hover:bg-violet-600 transition-colors"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3 border-t border-violet-100">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const TemplateOfferPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Layout style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-emerald-400" />
          <span
            className="text-emerald-400 font-bold"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            FREE TEMPLATE
          </span>
        </div>
        <span data-field="siteURL" className="text-gray-600" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-gray-800" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg border border-emerald-500 bg-emerald-500/10 px-4 py-2 text-center cursor-pointer hover:bg-emerald-500/20 transition-colors"
      >
        <span
          className="text-emerald-400 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="text-gray-400 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const FreebieAlertPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-red-500 to-orange-500 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Bell style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white" />
          <span
            className="text-white font-bold"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            FREEBIE ALERT!
          </span>
        </div>
        <span
          data-field="siteName"
          className="rounded-full bg-white/20 px-2 py-0.5 text-white/70"
          style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-xl bg-white p-3 text-center shadow-lg cursor-pointer hover:bg-red-50 transition-colors"
      >
        <span
          className="text-red-600 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const DownloadNowPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="h-[35%] overflow-hidden relative" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
      </div>
      <div className="px-5 pt-2 flex flex-col items-center text-center flex-1">
        <ArrowDownCircle
          style={{ width: "clamp(1rem, 2.5vw, 1.8rem)", height: "clamp(1rem, 2.5vw, 1.8rem)" }}
          className="text-blue-500 mb-2"
        />
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 rounded-full bg-blue-500 px-6 py-2 shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="px-5 py-3 border-t border-gray-100">
        <div className="flex items-center gap-2 justify-center">
          <span
            data-field="siteName"
            className="font-semibold text-gray-700"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {siteName}
          </span>
          <span className="text-gray-300">·</span>
          <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const FreeGuidePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-900/70 to-teal-800/20" />
    <div className="relative flex h-full flex-col">
      <div className="p-5 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-teal-200 font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-teal-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <div className="flex-1" />
      <div className="p-6 pt-0">
        <div className="mb-2 flex items-center gap-1.5">
          <BookOpen style={{ width: "clamp(0.5rem, 1.2vw, 0.8rem)" }} className="text-teal-300" />
          <span
            className="text-teal-300 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Free Guide
          </span>
        </div>
        <h2
          data-field="title"
          className="font-black leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="mt-3 rounded-lg bg-teal-500 px-6 py-3 text-center cursor-pointer hover:bg-teal-600 transition-colors shadow-md"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const BonusContentPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-purple-600 to-indigo-800 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-yellow-300" />
        <span
          className="text-yellow-300 font-bold"
          style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          BONUS CONTENT
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", lineHeight: "1.15", fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border border-white/10" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-xl bg-yellow-400 p-3 text-center shadow-lg cursor-pointer hover:bg-yellow-500 transition-colors"
      >
        <span
          className="text-purple-900 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 justify-center">
        <span
          data-field="siteName"
          className="text-white font-semibold"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const FreeToolPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-slate-50 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="flex flex-col h-full">
      <div className="p-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Wrench style={{ width: "clamp(0.5rem, 1.1vw, 0.7rem)" }} className="text-slate-600" />
          <span
            className="text-slate-600 font-bold uppercase tracking-widest"
            style={{ fontSize: "clamp(0.3rem, 0.8vw, 0.45rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Free Tool
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-slate-400 font-medium"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <div className="px-5">
        <h2
          data-field="title"
          className="font-extrabold leading-tight text-gray-900"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {title}
        </h2>
      </div>
      <div
        className="mx-5 mt-3 overflow-hidden rounded-lg shadow-md border border-slate-200 flex-1 min-h-0"
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="mx-5 mt-3">
        <div
          data-field="cta"
          className="rounded-lg bg-slate-800 px-6 py-3.5 text-center cursor-pointer hover:bg-slate-700 transition-colors shadow-md"
        >
          <span
            className="text-white font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
      </div>
      <div className="text-center px-5 py-3">
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const OpenAccessPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-900/70 to-green-800/20" />
    <div className="relative flex h-full flex-col justify-end p-6">
      <Unlock style={{ width: "clamp(0.8rem, 2vw, 1.3rem)" }} className="text-green-300 mb-3" />
      <span
        className="text-green-300 uppercase tracking-widest mb-1"
        style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
      >
        Open Access
      </span>
      <h2
        data-field="title"
        className="leading-tight text-white"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mt-3 rounded-lg bg-green-500 px-6 py-3 text-center cursor-pointer hover:bg-green-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span
          data-field="siteName"
          className="text-green-200"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-green-400/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const NoChargePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="rounded-full bg-green-100 px-4 py-1">
          <span
            className="text-green-600 font-bold"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            $0 — FREE
          </span>
        </div>
        <span data-field="siteURL" className="text-gray-400" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
      <h2
        data-field="title"
        className="leading-tight text-gray-900 mb-3"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.4rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-md border border-gray-200" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-lg bg-green-500 px-6 py-3.5 text-center cursor-pointer hover:bg-green-600 transition-colors shadow-md"
      >
        <span
          className="text-white font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span
          data-field="siteName"
          className="font-semibold text-gray-700"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
    </div>
  </div>
);

export const GiftCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="h-full bg-gradient-to-br from-amber-400 to-orange-500 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Gift style={{ width: "clamp(0.6rem, 1.3vw, 0.85rem)" }} className="text-white" />
          <span
            className="text-white font-bold"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            FREE GIFT
          </span>
        </div>
        <span
          data-field="siteName"
          className="text-white/50"
          style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {siteName}
        </span>
      </div>
      <h2
        data-field="title"
        className="font-black leading-tight text-white mb-4"
        style={{
          fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </h2>
      <div className="flex-1 overflow-hidden rounded-xl shadow-xl border-2 border-white/20" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div
        data-field="cta"
        className="mt-4 rounded-xl bg-white p-3 text-center shadow-lg cursor-pointer hover:bg-orange-50 transition-colors"
      >
        <span
          className="text-orange-600 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="mt-3 text-center">
        <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.5rem, 1.1vw, 0.7rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const OverlayGradientPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/50 to-transparent" />
    <div className="absolute left-4 top-4">
      <div className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
        <span
          className="uppercase tracking-widest text-white/90"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          Blog Post
        </span>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 flex flex-col px-7 pb-8">
      <h2
        data-field="title"
        className="mb-3 leading-tight text-white"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="mb-3 rounded-lg bg-amber-400 px-6 py-3 text-center cursor-pointer hover:bg-amber-500 transition-colors shadow-md"
      >
        <span
          className="text-indigo-950 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span
          data-field="siteName"
          className="text-white"
          style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.9rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}
        >
          {siteName}
        </span>
        <span data-field="siteURL" className="text-white/50" style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}>
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const RetroBadgePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-amber-950/70" />
    <div className="relative flex h-full items-center justify-center p-8">
      <div className="flex aspect-square w-[85%] flex-col items-center justify-center rounded-full border-4 border-double border-amber-400/60 p-8">
        <div className="flex w-full flex-col items-center rounded-full border-2 border-amber-400/30 p-6">
          <span
            data-field="siteName"
            className="mb-2 uppercase tracking-[0.25em] text-amber-400"
            style={{
              fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
            }}
          >
            ★ {siteName} ★
          </span>
          <h2
            data-field="title"
            className="mb-2 text-center leading-tight text-white"
            style={{
              fontSize: "clamp(1.2rem, 2.8vw, 2.2rem)",
              lineHeight: "1.2",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
            }}
          >
            {title}
          </h2>
          <div className="h-[1px] w-12 bg-amber-400/50 my-1" />
          <div
            data-field="cta"
            className="mt-2 rounded-full bg-amber-400 px-4 py-1 cursor-pointer hover:bg-amber-500 transition-colors shadow-sm"
          >
            <span
              className="text-amber-950 font-bold uppercase tracking-wide"
              style={{ fontSize: "clamp(0.6rem, 1vw, 0.8rem)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {cta}
            </span>
          </div>
          <span
            data-field="siteURL"
            className="mt-2 text-amber-300/70"
            style={{ fontSize: "clamp(0.35rem, 0.8vw, 0.45rem)" }}
          >
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const LuxeGoldPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <div className="absolute inset-3 rounded-xl border border-amber-500/40" />
    <div className="absolute inset-5 rounded-lg border border-amber-500/20" />
    <div className="relative flex h-full flex-col items-center justify-between p-10">
      <div className="flex flex-col items-center">
        <div className="mb-1 text-amber-500/60" style={{ fontSize: "clamp(0.6rem, 1.5vw, 1rem)" }}>
          ♦
        </div>
        <span
          data-field="siteName"
          className="uppercase tracking-[0.3em] text-amber-400"
          style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
        >
          {siteName}
        </span>
      </div>
      <div className="h-[30%] w-[70%] overflow-hidden rounded-lg border-2 border-amber-500/30" data-field="image">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="text-center">
        <h2
          data-field="title"
          className="mb-3 leading-tight"
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            color: "#d4af37",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div
          data-field="cta"
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 cursor-pointer hover:bg-amber-500/20 transition-colors"
        >
          <span
            className="text-amber-400 font-bold uppercase tracking-wide"
            style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </span>
        </div>
        <div className="mx-auto mt-2 h-[1px] w-16 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
        <span
          data-field="siteURL"
          className="mt-2 inline-block text-amber-600/60"
          style={{ fontSize: "clamp(0.4rem, 1vw, 0.55rem)" }}
        >
          {siteURL}
        </span>
      </div>
    </div>
  </div>
);

export const StoryCardPin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3" }}
  >
    <img src={image} alt={title} data-field="image" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
    <div className="relative flex h-full flex-col justify-between p-5">
      <div className="flex gap-1">
        <div className="h-[3px] flex-1 rounded-full bg-white/80" />
        <div className="h-[3px] flex-1 rounded-full bg-white/30" />
        <div className="h-[3px] flex-1 rounded-full bg-white/30" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-[0.45rem] font-bold text-white ring-2 ring-white/30">
          {siteName.charAt(0)}
        </div>
        <div>
          <span
            data-field="siteName"
            className="block text-white"
            style={{
              fontSize: "clamp(0.6rem, 1.3vw, 0.85rem)",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
            }}
          >
            {siteName}
          </span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="rounded-2xl bg-white/15 p-5 backdrop-blur-md">
        <h2
          data-field="title"
          className="mb-3 leading-tight text-white"
          style={{
            fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
            lineHeight: "1.15",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}
        >
          {title}
        </h2>
        <div className="flex items-center justify-between">
          <div
            data-field="cta"
            className="rounded-full bg-white/20 px-3 py-1 text-white/80 cursor-pointer hover:bg-white/30 transition-colors"
            style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {cta}
          </div>
          <span data-field="siteURL" className="text-white/40" style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}>
            {siteURL}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const VaporwavePin = ({ siteName, siteURL, image, title, cta }: PinTemplateProps) => (
  <div
    className="relative w-full overflow-hidden rounded-2xl shadow-2xl border-[6px] border-white"
    style={{ aspectRatio: "2/3", background: "linear-gradient(180deg, #0d001a, #1a0033, #330066)" }}
  >
    <div
      className="absolute bottom-0 left-0 right-0 h-[40%] opacity-30"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,0,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,255,0.4) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
        transform: "perspective(200px) rotateX(40deg)",
        transformOrigin: "bottom",
      }}
    />
    <div className="absolute left-1/2 top-[30%] h-32 w-32 -translate-x-1/2 rounded-full bg-gradient-to-b from-pink-500 to-orange-400 opacity-60 blur-xl" />
    <div className="relative flex h-full flex-col items-center justify-center px-7 text-center">
      <div
        className="mb-5 h-[25%] w-[65%] overflow-hidden rounded-lg border border-pink-500/30 shadow-[0_0_20px_rgba(236,72,153,0.2)]"
        data-field="image"
      >
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <span
        data-field="siteName"
        className="mb-2 uppercase tracking-[0.3em] text-pink-400"
        style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
      >
        {siteName}
      </span>
      <h2
        data-field="title"
        className="mb-4 leading-tight text-white"
        style={{
          fontSize: "clamp(1.5rem, 3.3vw, 2.7rem)",
          lineHeight: "1.15",
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
        }}
      >
        {title}
      </h2>
      <div
        data-field="cta"
        className="rounded-full border border-pink-400/30 bg-pink-400/10 px-5 py-2 backdrop-blur-sm cursor-pointer hover:bg-pink-400/20 transition-colors"
      >
        <span
          className="text-pink-300 font-bold uppercase tracking-wide"
          style={{ fontSize: "clamp(0.7rem, 1.2vw, 1rem)", fontFamily: "'Montserrat', sans-serif" }}
        >
          {cta}
        </span>
      </div>
      <span
        data-field="siteURL"
        className="mt-3 font-mono text-cyan-400/60"
        style={{ fontSize: "clamp(0.35rem, 0.9vw, 0.5rem)" }}
      >
        {siteURL}
      </span>
    </div>
  </div>
);
