export interface ElementStyles {
  backgroundColor?: string;
  background?: string;
  borderRadius?: number;
  // Individual border radius for arch frames
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
  opacity?: number;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string | number;
  fontStyle?: 'normal' | 'italic';
  textAlign?: 'left' | 'center' | 'right';
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
  color?: string;
  letterSpacing?: number;
  lineHeight?: number;
  writingMode?: 'horizontal-tb' | 'vertical-rl';
  borderColor?: string;
  borderWidth?: number;
  objectFit?: 'cover' | 'contain' | 'fill';
  boxShadow?: string;
  textDecoration?: 'none' | 'underline';
  // Image fill for shapes
  imageUrl?: string;
  imageFit?: 'cover' | 'contain' | 'fill';
  // Text background styling
  textBackground?: string;
  textBackgroundOpacity?: number;
  textBackgroundPadding?: number;
  textBackgroundRadius?: number;
}

// Dynamic element types for smart content replacement
export type DynamicType = 'title' | 'subtitle' | 'website' | 'image' | 'logo';

// Shape types for canvas elements
export type ShapeType = 'rectangle' | 'circle' | 'triangle' | 'star' | 'hexagon' | 'arrow' | 'line';

export interface CanvasElement {
  id: string;
  type: 'text' | 'image' | 'rectangle' | 'circle' | 'triangle' | 'star' | 'hexagon' | 'arrow' | 'line' | 'video' | 'svg';
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  styles: ElementStyles;
  content: string;
  // New: Dynamic type for smart elements
  dynamicType?: DynamicType;
  // New: Lock element from editing
  locked?: boolean;
  // New: Hide element visibility
  hidden?: boolean;
}

export interface CanvasSize {
  width: number;
  height: number;
  label: string;
}

export interface TemplateData {
  id: string;
  name: string;
  sharePublic: boolean;
  canvasSize: CanvasSize;
  elements: CanvasElement[];
  createdAt: string;
  updatedAt: string;
}

export const CANVAS_SIZES: CanvasSize[] = [
  { width: 1000, height: 1500, label: 'Pinterest (2:3)' },
  { width: 1000, height: 1800, label: 'Story (9:16)' },
  { width: 800, height: 1200, label: 'Standard (2:3)' },
  { width: 1080, height: 1080, label: 'Square (1:1)' },
];

export const FONT_FAMILIES = [
  'Inter',
  'Playfair Display',
  'Roboto',
  'Open Sans',
  'Lora',
  'Montserrat',
  'Poppins',
  'Raleway',
  'Oswald',
  'Merriweather',
];

// Dynamic element configurations
export const DYNAMIC_ELEMENTS: { type: DynamicType; label: string; placeholder: string; elementType: CanvasElement['type'] }[] = [
  { type: 'title', label: 'Title', placeholder: 'YOUR HEADLINE HERE', elementType: 'text' },
  { type: 'subtitle', label: 'Subtitle', placeholder: 'Your description text goes here', elementType: 'text' },
  { type: 'website', label: 'Website', placeholder: 'YOURWEBSITE.COM', elementType: 'text' },
  { type: 'image', label: 'Featured Image', placeholder: '/placeholder.svg', elementType: 'image' },
  { type: 'logo', label: 'Logo', placeholder: '/placeholder.svg', elementType: 'image' },
];

// Basic element configurations
export const BASIC_ELEMENTS: { type: CanvasElement['type']; label: string; icon?: string }[] = [
  { type: 'text', label: 'Text', icon: 'type' },
  { type: 'rectangle', label: 'Rectangle', icon: 'square' },
  { type: 'circle', label: 'Circle', icon: 'circle' },
  { type: 'triangle', label: 'Triangle', icon: 'triangle' },
  { type: 'star', label: 'Star', icon: 'star' },
  { type: 'hexagon', label: 'Hexagon', icon: 'hexagon' },
  { type: 'arrow', label: 'Arrow', icon: 'arrow-right' },
  { type: 'line', label: 'Line', icon: 'minus' },
  { type: 'image', label: 'Image', icon: 'image' },
];

// Canvas size preset interface
export interface CanvasSizePreset {
  name: string;
  width: number;
  height: number;
  platform: string;
}

// Comprehensive platform size presets
export const CANVAS_SIZE_PRESETS: CanvasSizePreset[] = [
  // Pinterest
  { name: 'Pinterest pin', width: 1000, height: 1500, platform: 'pinterest' },
  { name: 'Pinterest square pin', width: 1000, height: 1000, platform: 'pinterest' },
  { name: 'Pinterest idea pin', width: 1080, height: 1920, platform: 'pinterest' },
  { name: 'Pinterest collection pin', width: 1000, height: 1500, platform: 'pinterest' },
  { name: 'Pinterest square collection pin', width: 1000, height: 1000, platform: 'pinterest' },
  { name: 'Pinterest ad', width: 1000, height: 1500, platform: 'pinterest' },
  { name: 'Pinterest carousel ad', width: 1080, height: 1920, platform: 'pinterest' },
  { name: 'Pinterest shopping ad', width: 1000, height: 1500, platform: 'pinterest' },
  
  // Instagram
  { name: 'Instagram profile picture', width: 320, height: 320, platform: 'instagram' },
  { name: 'Instagram post landscape', width: 1080, height: 566, platform: 'instagram' },
  { name: 'Instagram post portrait', width: 1080, height: 1350, platform: 'instagram' },
  { name: 'Instagram post square', width: 1080, height: 1080, platform: 'instagram' },
  { name: 'Instagram story', width: 1080, height: 1920, platform: 'instagram' },
  { name: 'Instagram reel', width: 1080, height: 1920, platform: 'instagram' },
  
  // Twitter
  { name: 'Twitter profile picture', width: 400, height: 400, platform: 'twitter' },
  { name: 'Twitter in-stream photo', width: 1600, height: 900, platform: 'twitter' },
  { name: 'Twitter header', width: 1500, height: 500, platform: 'twitter' },
  { name: 'Twitter website card', width: 800, height: 418, platform: 'twitter' },
  { name: 'Twitter app card', width: 800, height: 800, platform: 'twitter' },
  
  // Facebook
  { name: 'Facebook post', width: 1200, height: 630, platform: 'facebook' },
  { name: 'Facebook profile picture', width: 180, height: 180, platform: 'facebook' },
  { name: 'Facebook cover photo small', width: 820, height: 312, platform: 'facebook' },
  { name: 'Facebook cover photo large', width: 1640, height: 624, platform: 'facebook' },
  { name: 'Facebook story', width: 1080, height: 1920, platform: 'facebook' },
  { name: 'Facebook feed ad', width: 1200, height: 628, platform: 'facebook' },
  { name: 'Facebook right column ad', width: 1200, height: 1200, platform: 'facebook' },
  { name: 'Facebook instant article', width: 1200, height: 628, platform: 'facebook' },
  { name: 'Facebook marketplace ad', width: 1200, height: 1200, platform: 'facebook' },
  { name: 'Facebook search ad', width: 1200, height: 628, platform: 'facebook' },
  { name: 'Facebook sponsored message', width: 1200, height: 628, platform: 'facebook' },
  { name: 'Facebook messenger ad', width: 1200, height: 628, platform: 'facebook' },
  { name: 'Facebook messenger story ad', width: 1080, height: 1920, platform: 'facebook' },
  
  // LinkedIn
  { name: 'LinkedIn profile picture', width: 400, height: 400, platform: 'linkedin' },
  { name: 'LinkedIn cover photo', width: 1584, height: 396, platform: 'linkedin' },
  { name: 'LinkedIn blog post', width: 1200, height: 627, platform: 'linkedin' },
  { name: 'LinkedIn company logo', width: 300, height: 300, platform: 'linkedin' },
  { name: 'LinkedIn company page cover', width: 1128, height: 191, platform: 'linkedin' },
  
  // Snapchat
  { name: 'Snapchat story', width: 1080, height: 1920, platform: 'snapchat' },
  { name: 'Snapchat ad', width: 1080, height: 1920, platform: 'snapchat' },
  { name: 'Snapchat geofilter', width: 1080, height: 2340, platform: 'snapchat' },
  
  // YouTube
  { name: 'YouTube profile picture', width: 800, height: 800, platform: 'youtube' },
  { name: 'YouTube banner', width: 2560, height: 1440, platform: 'youtube' },
  { name: 'YouTube video', width: 1920, height: 1080, platform: 'youtube' },
  { name: 'YouTube video thumbnail', width: 1280, height: 720, platform: 'youtube' },
  
  // TikTok
  { name: 'TikTok profile picture', width: 200, height: 200, platform: 'tiktok' },
  { name: 'TikTok video', width: 1080, height: 1920, platform: 'tiktok' },
  
  // Other
  { name: 'Fleet', width: 1080, height: 1920, platform: 'other' },
];

// Platform tabs for filtering
export const PLATFORM_TABS = [
  { id: 'all', label: 'All' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'twitter', label: 'Twitter' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'snapchat', label: 'Snapchat' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'tiktok', label: 'TikTok' },
];
