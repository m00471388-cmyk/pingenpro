import { CanvasElement, CanvasSize } from "@/components/template-builder/types";

// Legacy interface for backward compatibility
export interface ColorPalette {
  name: string;
  bg: string;
  text: string;
  accent: string;
}

// New enhanced theme settings with separate controls
export interface ThemeSettings {
  name: string;
  // Font Colors (independent control)
  titleColor: string;
  subtitleColor: string;
  websiteColor: string;
  // Shape/Accent Colors
  accentColor: string;
  footerBgColor: string;
  // Background mode
  backgroundMode: "template-default" | "custom";
  customBgColor: string;
}

// Style overrides for gallery template customization
export interface StyleOverrides {
  titleFontSize?: number;        // 48-120px
  titleFontFamily?: string;      // Font family name
  titleColor?: string;           // Hex color
  ctaColor?: string;             // Hex color
  siteNameColor?: string;        // Hex color
  bgColor?: string;              // Background color override
  ctaStyle?: 'underline' | 'button' | 'plain';
  itemsFontSize?: number;        // 18-36px for list items
  imagePosition?: 'top' | 'center' | 'bottom'; // object-position for images

  // Border customization
  borderStyle?: 'none' | 'solid' | 'dashed' | 'double' | 'gold-double';
  borderColor?: string;
  borderWidth?: number;          // 0-12px

  // CTA background
  ctaBgColor?: string;
  ctaBorderRadius?: number;      // 0-50px
  ctaPadding?: number;           // 4-24px

  // Title decoration
  titleDecoStyle?: 'none' | 'drop-cap' | 'accent-word' | 'underline' | 'italic-first' | 'two-tone';
  titleDecoColor?: string;

  // Background effects
  bgStyle?: 'solid' | 'gradient';
  bgGradientDirection?: 'to bottom' | 'to right' | 'to bottom right' | 'radial';
  bgGradientColor2?: string;

  // Image frame
  imageRadius?: number;          // 0-40px
  imageBorderWidth?: number;     // 0-8px
  imageBorderColor?: string;
  imageOpacity?: number;         // 0.3-1.0

  // Text effects
  textShadow?: 'none' | 'subtle' | 'medium' | 'strong';
  titleLetterSpacing?: number;   // -2 to 10px

  // Site name styling
  siteNameFontSize?: number;     // 14-35px
  siteNameFontFamily?: string;   // Font family for site name

  // Overlay
  overlayColor?: string;
  overlayOpacity?: number;       // 0-0.8
}

export interface PinData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  websiteDisplay: string;
  templateId: string;
  templateElements: CanvasElement[];
  canvasSize: CanvasSize;
  palette: ColorPalette;
  theme?: ThemeSettings;
  templateVariant?: number; // 1-75 maps to PinTemplatesBundle registry
  customTemplateId?: string;    // References user_templates table
  isCustomTemplate?: boolean;   // Flag to use canvas renderer
  styleOverrides?: StyleOverrides; // Gallery template customization
  brandName?: string;
  logoUrl?: string;
  ctaText?: string;
  items?: string[];
}

export interface FeedItem {
  title: string;
  description: string;
  link: string;
  image?: string;
  pubDate?: string;
}

// Legacy palettes for backward compatibility
export const COLOR_PALETTES: ColorPalette[] = [
  { name: "Rose", bg: "#FFF5F7", text: "#E11D48", accent: "#BE123C" },
  { name: "Ocean", bg: "#EFF6FF", text: "#2563EB", accent: "#1D4ED8" },
  { name: "Forest", bg: "#F0FDF4", text: "#16A34A", accent: "#15803D" },
  { name: "Sunset", bg: "#FFF7ED", text: "#EA580C", accent: "#C2410C" },
  { name: "Violet", bg: "#FAF5FF", text: "#9333EA", accent: "#7E22CE" },
  { name: "Slate", bg: "#F8FAFC", text: "#475569", accent: "#334155" },
  { name: "Gold", bg: "#FFFBEB", text: "#D97706", accent: "#B45309" },
  { name: "Teal", bg: "#F0FDFA", text: "#0D9488", accent: "#0F766E" },
];

// New premium theme presets with separate color controls
export const THEME_PRESETS: ThemeSettings[] = [
  { 
    name: "Rose", 
    titleColor: "#881337", 
    subtitleColor: "#9F1239", 
    websiteColor: "#FFFFFF",
    accentColor: "#E11D48", 
    footerBgColor: "#881337",
    backgroundMode: "template-default",
    customBgColor: "#FFF5F7"
  },
  { 
    name: "Ocean", 
    titleColor: "#1E3A8A", 
    subtitleColor: "#1D4ED8", 
    websiteColor: "#FFFFFF",
    accentColor: "#2563EB", 
    footerBgColor: "#1E3A8A",
    backgroundMode: "template-default",
    customBgColor: "#EFF6FF"
  },
  { 
    name: "Forest", 
    titleColor: "#14532D", 
    subtitleColor: "#166534", 
    websiteColor: "#FFFFFF",
    accentColor: "#16A34A", 
    footerBgColor: "#14532D",
    backgroundMode: "template-default",
    customBgColor: "#F0FDF4"
  },
  { 
    name: "Sunset", 
    titleColor: "#7C2D12", 
    subtitleColor: "#9A3412", 
    websiteColor: "#FFFFFF",
    accentColor: "#EA580C", 
    footerBgColor: "#7C2D12",
    backgroundMode: "template-default",
    customBgColor: "#FFF7ED"
  },
  { 
    name: "Violet", 
    titleColor: "#581C87", 
    subtitleColor: "#6B21A8", 
    websiteColor: "#FFFFFF",
    accentColor: "#9333EA", 
    footerBgColor: "#581C87",
    backgroundMode: "template-default",
    customBgColor: "#FAF5FF"
  },
  { 
    name: "Slate", 
    titleColor: "#1E293B", 
    subtitleColor: "#334155", 
    websiteColor: "#FFFFFF",
    accentColor: "#475569", 
    footerBgColor: "#1E293B",
    backgroundMode: "template-default",
    customBgColor: "#F8FAFC"
  },
  { 
    name: "Gold", 
    titleColor: "#78350F", 
    subtitleColor: "#92400E", 
    websiteColor: "#FFFFFF",
    accentColor: "#D97706", 
    footerBgColor: "#78350F",
    backgroundMode: "template-default",
    customBgColor: "#FFFBEB"
  },
  { 
    name: "Teal", 
    titleColor: "#134E4A", 
    subtitleColor: "#115E59", 
    websiteColor: "#FFFFFF",
    accentColor: "#0D9488", 
    footerBgColor: "#134E4A",
    backgroundMode: "template-default",
    customBgColor: "#F0FDFA"
  },
];

// Helper to convert legacy palette to theme
export const paletteToTheme = (palette: ColorPalette): ThemeSettings => ({
  name: palette.name,
  titleColor: palette.text,
  subtitleColor: palette.accent,
  websiteColor: "#FFFFFF",
  accentColor: palette.accent,
  footerBgColor: palette.text,
  backgroundMode: "template-default",
  customBgColor: palette.bg,
});

// Convert ThemeSettings to StyleOverrides so templates actually render colors
export const themeToStyleOverrides = (theme: ThemeSettings): StyleOverrides => ({
  titleColor: theme.titleColor,
  ctaColor: theme.accentColor,
  siteNameColor: theme.websiteColor,
  ...(theme.backgroundMode === "custom" ? { bgColor: theme.customBgColor } : {}),
});

// Helper to convert theme to legacy palette
export const themeToPalette = (theme: ThemeSettings): ColorPalette => ({
  name: theme.name,
  bg: theme.customBgColor,
  text: theme.titleColor,
  accent: theme.accentColor,
});

// Pin design settings for borders and text backgrounds
export interface PinDesignSettings {
  // Image border settings
  imageBorderWidth: number; // 0-10 px
  imageBorderColor: string;
  
  // Per-element text background settings
  titleBgEnabled: boolean;
  subtitleBgEnabled: boolean;
  websiteBgEnabled: boolean;
  textBgColor: string;
  textBgOpacity: number; // 0-1
  textBgPadding: number; // px
  textBgRadius: number; // px
}

// Default design settings
export const DEFAULT_DESIGN_SETTINGS: PinDesignSettings = {
  imageBorderWidth: 0,
  imageBorderColor: '#ffffff',
  titleBgEnabled: false,
  subtitleBgEnabled: false,
  websiteBgEnabled: false,
  textBgColor: '#000000',
  textBgOpacity: 0.7,
  textBgPadding: 8,
  textBgRadius: 4,
};
