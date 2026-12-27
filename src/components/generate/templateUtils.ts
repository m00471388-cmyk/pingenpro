import { PinData, FeedItem, ThemeSettings, themeToPalette, themeToStyleOverrides, THEME_PRESETS } from "./types";
import { PinType } from "./steps/TypeStep";
import { getCTAForPinType } from "./pinTypeTemplates";
import { PIN_TEMPLATE_IDS, BLOG_TEMPLATE_IDS } from "@/components/pin/templates";

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

const AVAILABLE_TEMPLATE_SET = new Set<number>(PIN_TEMPLATE_IDS);
const filterAvailable = (ids: number[]) => ids.filter((id) => AVAILABLE_TEMPLATE_SET.has(id));

// --- Unique template variant pool (shuffled available IDs) ---
const buildShuffledVariantPool = (): number[] => {
  // Only use Blog templates (IDs 7-180) for the Generate page
  const pool: number[] = [...BLOG_TEMPLATE_IDS];
  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
};

let _variantPool: number[] = [];
let _variantCursor = 0;

const getNextUniqueVariant = (): number => {
  if (_variantCursor >= _variantPool.length || _variantPool.length === 0) {
    _variantPool = buildShuffledVariantPool();
    _variantCursor = 0;
  }
  return _variantPool[_variantCursor++];
};

/** Call before each generation batch to reset the pool so every pin is unique */
export const resetVariantPool = () => {
  _variantPool = buildShuffledVariantPool();
  _variantCursor = 0;
};

// Decode HTML entities from RSS/HTML feed titles
export const decodeHtmlEntities = (text: string): string => {
  if (!text) return text;
  return text
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(parseInt(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
};

// Generate pin data using only the new px-only template system
export const generatePinDataWithTheme = (
  feedItem: FeedItem,
  _templateId: string,
  theme: ThemeSettings,
  variation: number = 0,
  brandName?: string,
  logoUrl?: string
): PinData => {
  const description = decodeHtmlEntities(feedItem.description?.replace(/<[^>]*>/g, "").substring(0, 200) || "");

  let websiteDisplay = "";
  try {
    websiteDisplay = feedItem.link ? new URL(feedItem.link).hostname.replace("www.", "") : "";
  } catch {
    websiteDisplay = "";
  }

  const templateVariant = getNextUniqueVariant();

  return {
    id: `pin-${Date.now()}-${generateId()}`,
    title: decodeHtmlEntities(feedItem.title),
    description,
    imageUrl: feedItem.image || "",
    websiteUrl: feedItem.link,
    websiteDisplay,
    templateId: "px-template",
    templateElements: [],
    canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
    palette: themeToPalette(theme),
    theme,
    templateVariant,
    brandName,
    logoUrl,
    ctaText: "Read More",
    styleOverrides: themeToStyleOverrides(theme),
  };
};

// Generate pin with variety using ThemeSettings
export const generatePinWithVarietyAndTheme = (
  feedItem: FeedItem,
  articleIndex: number,
  variationIndex: number,
  baseTheme: ThemeSettings,
  allThemes: ThemeSettings[],
  brandName?: string,
  logoUrl?: string
): PinData => {
  // Vary the theme for different variations
  const themeIndex = (allThemes.indexOf(baseTheme) + variationIndex) % allThemes.length;
  const theme = allThemes[themeIndex];

  const description = decodeHtmlEntities(feedItem.description?.replace(/<[^>]*>/g, "").substring(0, 200) || "");

  let websiteDisplay = "";
  try {
    websiteDisplay = feedItem.link ? new URL(feedItem.link).hostname.replace("www.", "") : "";
  } catch {
    websiteDisplay = "";
  }

  const templateVariant = getNextUniqueVariant();

  return {
    id: `pin-${articleIndex}-${variationIndex}-${Date.now()}-${generateId()}`,
    title: decodeHtmlEntities(feedItem.title),
    description,
    imageUrl: feedItem.image || "",
    websiteUrl: feedItem.link,
    websiteDisplay,
    templateId: "px-template",
    templateElements: [],
    canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
    palette: themeToPalette(theme),
    theme,
    templateVariant,
    brandName,
    logoUrl,
    ctaText: "Read More",
  };
};

// Get available templates (used by PinEditModal sidebar)
export const getAvailableTemplates = (): { id: string; name: string; thumbnail: string }[] => {
  return PIN_TEMPLATE_IDS.map((i) => ({ id: `px-${i}`, name: `Template ${i}`, thumbnail: "" }));
};

// Get templates filtered by pin type (returns template variant IDs)
export const getTemplatesForPinType = (pinType: PinType): number[] => {
  // Map pin types to template ranges in the new system
  switch (pinType) {
    case "blog":
      return filterAvailable([1, 2, 3, 4, 5]);
    case "tips":
      return filterAvailable([6, 7, 8, 9, 10]);
    case "product":
      return filterAvailable([21, 22, 23, 24, 25]);
    case "quote":
      return filterAvailable([16, 17, 18, 19, 20]);
    case "affiliate":
      return filterAvailable([21, 22, 23, 24, 25]);
    default:
      return [...PIN_TEMPLATE_IDS];
  }
};

// Generate pin with specific pin type awareness
export const generatePinForType = (
  feedItem: FeedItem,
  pinType: PinType,
  theme: ThemeSettings,
  variationIndex: number = 0,
  brandName?: string,
  logoUrl?: string
): PinData => {
  const cta = getCTAForPinType(pinType);
  const description = decodeHtmlEntities(feedItem.description?.replace(/<[^>]*>/g, "").substring(0, 200) || "");

  let websiteDisplay = "";
  try {
    websiteDisplay = feedItem.link ? new URL(feedItem.link).hostname.replace("www.", "") : "";
  } catch {
    websiteDisplay = "";
  }

  const templateVariant = getNextUniqueVariant();

  return {
    id: `pin-${pinType}-${variationIndex}-${Date.now()}-${generateId()}`,
    title: decodeHtmlEntities(feedItem.title),
    description,
    imageUrl: feedItem.image || "",
    websiteUrl: feedItem.link,
    websiteDisplay,
    templateId: "px-template",
    templateElements: [],
    canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
    palette: themeToPalette(theme),
    theme,
    templateVariant,
    brandName,
    logoUrl,
    ctaText: cta,
    styleOverrides: themeToStyleOverrides(theme),
  };
};

