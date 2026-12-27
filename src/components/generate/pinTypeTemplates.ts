import { PinType } from "./steps/TypeStep";

// Map each pin type to specific numeric template IDs
export const PIN_TYPE_TEMPLATE_MAP: Record<PinType, number[]> = {
  blog: [
    7, 8, 9, 10, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    36, 38, 40, 42, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57,
    58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
    74, 75, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100,
  ],
  affiliate: [
    201, 202, 203, 204, 205, 206, 207, 208, 209, 210,
    211, 212, 213, 214, 215, 216, 217, 218, 219, 220,
  ],
  product: [
    221, 222, 223, 224, 225, 226, 227, 228, 229, 230,
    231, 232, 233, 234, 235, 236, 237, 238, 239, 240,
  ],
  quote: [
    241, 242, 243, 244, 245, 246, 247, 248, 249, 250,
    251, 252, 253, 254, 255, 256, 257, 258, 259, 260,
  ],
  tips: [
    261, 262, 263, 264, 265, 266, 267, 268, 269, 270,
    271, 272, 273, 274, 275, 276, 277, 278, 279, 280,
  ],
  custom: [], // Custom templates use user's saved canvas templates, not registry IDs
};

// CTA text options per pin type
export const PIN_TYPE_CTA: Record<PinType, string[]> = {
  blog: ['Read More', 'Learn More', 'See Full Post', 'Continue Reading', 'Read Article'],
  affiliate: ['Check Price', 'View Details', 'See Reviews', 'Shop Now', 'Compare Prices', 'Get Deal'],
  product: ['Buy Now', 'Shop Now', 'View Product', 'Add to Cart', 'Get Yours', 'Order Now'],
  quote: ['Save for Later', 'Pin It', 'Share', 'Inspire Others', 'Remember This'],
  tips: ['Get Ideas', 'See Tips', 'Learn More', 'Try This', 'Get Started', 'Discover How'],
  custom: ['Read More', 'Learn More', 'Click Here', 'Discover'],
};

// Get random CTA for a pin type
export const getCTAForPinType = (pinType: PinType): string => {
  const ctas = PIN_TYPE_CTA[pinType];
  return ctas[Math.floor(Math.random() * ctas.length)];
};

// Get templates for a specific pin type
export const getTemplateIdsForPinType = (pinType: PinType): number[] => {
  return PIN_TYPE_TEMPLATE_MAP[pinType] || PIN_TYPE_TEMPLATE_MAP.blog;
};

// Get a random template ID for a pin type
export const getRandomTemplateForPinType = (pinType: PinType): number => {
  const templates = getTemplateIdsForPinType(pinType);
  return templates[Math.floor(Math.random() * templates.length)];
};
