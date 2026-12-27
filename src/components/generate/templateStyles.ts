// Premium template style presets for AI-assisted template generation
export interface TemplateStylePreset {
  id: string;
  name: string;
  description: string;
  category: 'editorial' | 'lifestyle' | 'dynamic' | 'minimal';
  cssHints: {
    boxShadow?: string;
    borderRadius?: string;
    backdropFilter?: string;
    background?: string;
    textAlign?: string;
    display?: string;
    gridTemplateAreas?: string;
    filter?: string;
  };
  promptHints: string;
}

export const TEMPLATE_STYLE_PRESETS: TemplateStylePreset[] = [
  {
    id: 'modern-editorial',
    name: 'Modern Editorial',
    description: 'Boxed & Clean - Professional blog posts, high-authority guides',
    category: 'editorial',
    cssHints: {
      boxShadow: '8px 8px 0px #000',
      borderRadius: '0px',
      textAlign: 'center',
    },
    promptHints: 'Professional Pinterest Pin template, 2:3 aspect ratio. Layout: Central white floating box container with a slight drop shadow. Top: Large bold sans-serif headline. Middle: Integrated image placeholder. Bottom: Solid colored footer with sitelink URL in mono-font. Background: A minimalist geometric pattern with muted pastel colors. Design must be high-contrast, clean, and provide ample white space for readability.',
  },
  {
    id: 'dreamy-soft',
    name: 'Dreamy Soft',
    description: 'Cloudy & Blurry - Lifestyle, wellness, travel, inspirational quotes',
    category: 'lifestyle',
    cssHints: {
      backdropFilter: 'blur(10px)',
      background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
      borderRadius: '24px',
    },
    promptHints: 'Aesthetic Pinterest Pin design. Background: Deep cloudy aesthetic with ultra-soft blurred gradients in twilight blue and cream. Visuals: A large, central hero image with rounded pill-shaped corners and a soft frosted-glass border. Typography: Overlay a semi-transparent blurred text box in the lower third. Title in elegant serif font. High-end magazine feel, soft lighting.',
  },
  {
    id: 'dynamic-grid',
    name: 'Dynamic Grid',
    description: 'Multi-panel - Portfolio showcases, product roundups, top 10 lists',
    category: 'dynamic',
    cssHints: {
      display: 'grid',
      gridTemplateAreas: '"a b" "c c"',
      filter: 'contrast(1.05)',
    },
    promptHints: 'Pinterest Pin template with a Blog Post Grid architecture. Design: Multi-panel layout divided into four asymmetrical quadrants. Content: Two quadrants contain high-quality photography; one quadrant is a solid boxed color with a Read More call-to-action button; the final quadrant features a large, bold title. Styling: Use a grainy/noisy texture overlay for a vintage paper feel. Modern, edgy, and high-energy marketing design.',
  },
  {
    id: 'neo-brutalist',
    name: 'Neo Brutalist',
    description: 'Bold borders & shadows - Tech, startup, modern brands',
    category: 'editorial',
    cssHints: {
      boxShadow: '4px 4px 0px #000',
      borderRadius: '0px',
      background: 'linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%)',
    },
    promptHints: 'Neo-brutalist Pinterest Pin design. Strong black borders, offset shadows, bold typography. High contrast colors with raw, unpolished aesthetic. Sharp edges, no gradients. Text in bold sans-serif. Minimalist but impactful.',
  },
  {
    id: 'organic-natural',
    name: 'Organic Natural',
    description: 'Earth tones & textures - Wellness, sustainable, nature content',
    category: 'lifestyle',
    cssHints: {
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #F5F0E8 0%, #E8E0D5 100%)',
    },
    promptHints: 'Organic Pinterest Pin with natural earth tones. Warm beige, sage green, and terracotta accents. Subtle paper or linen texture overlay. Rounded corners, soft shadows. Typography in warm serif fonts. Calming, sustainable aesthetic.',
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    description: 'Frosted glass effects - Modern tech, premium apps, creative',
    category: 'minimal',
    cssHints: {
      backdropFilter: 'blur(20px)',
      background: 'rgba(255, 255, 255, 0.25)',
      borderRadius: '20px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    },
    promptHints: 'Glassmorphism Pinterest Pin. Frosted glass card effect with blurred colorful background. Semi-transparent white overlay with subtle border. Bold gradient text. Modern, tech-forward aesthetic. Clean and premium feel.',
  },
  {
    id: 'minimalist-mono',
    name: 'Minimalist Mono',
    description: 'Black & white - Typography-focused, quotes, editorial',
    category: 'minimal',
    cssHints: {
      background: '#FFFFFF',
      borderRadius: '0px',
    },
    promptHints: 'Minimalist black and white Pinterest Pin. Focus on typography. Large bold headline with thin subtitle. Generous white space. Simple geometric accents if any. Timeless, editorial magazine aesthetic.',
  },
  {
    id: 'gradient-bold',
    name: 'Gradient Bold',
    description: 'Vibrant gradients - Social media, creative, youth brands',
    category: 'dynamic',
    cssHints: {
      background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
      borderRadius: '24px',
    },
    promptHints: 'Bold gradient Pinterest Pin. Vibrant purple to blue gradient background. White bold text overlay. Modern geometric shapes as accents. Energetic, youthful, attention-grabbing design.',
  },
];

// Get CSS styles for a template preset
export const getPresetStyles = (presetId: string): React.CSSProperties => {
  const preset = TEMPLATE_STYLE_PRESETS.find(p => p.id === presetId);
  if (!preset) return {};
  
  return {
    boxShadow: preset.cssHints.boxShadow,
    borderRadius: preset.cssHints.borderRadius,
    backdropFilter: preset.cssHints.backdropFilter,
    background: preset.cssHints.background,
    textAlign: preset.cssHints.textAlign as 'left' | 'center' | 'right',
  };
};

export default TEMPLATE_STYLE_PRESETS;
