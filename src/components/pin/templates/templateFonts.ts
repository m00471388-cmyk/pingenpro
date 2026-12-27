/**
 * 20 premium Google Fonts distributed across 100 templates.
 * Each group of 5 templates shares a font.
 */

const TEMPLATE_FONTS: Record<number, string> = {};

const fontGroups: [string, number[]][] = [
  ["'Playfair Display', serif",   [1, 2, 3, 4, 5]],
  ["'Oswald', sans-serif",        [6, 7, 8, 9, 10]],
  ["'Lora', serif",               [11, 12, 13, 14, 15]],
  ["'Raleway', sans-serif",       [16, 17, 18, 19, 20]],
  ["'Merriweather', serif",       [21, 22, 23, 24, 25]],
  ["'Bebas Neue', sans-serif",    [26, 27, 28, 29, 30]],
  ["'Cormorant Garamond', serif", [31, 32, 33, 34, 35]],
  ["'Space Grotesk', sans-serif", [36, 37, 38, 39, 40]],
  ["'Crimson Text', serif",       [41, 42, 43, 44, 45]],
  ["'DM Sans', sans-serif",       [46, 47, 48, 49, 50]],
  ["'Poppins', sans-serif",       [51, 52, 53, 54, 55]],
  ["'Archivo Black', sans-serif", [56, 57, 58, 59, 60]],
  ["'Abril Fatface', serif",      [61, 62, 63, 64, 65]],
  ["'Righteous', sans-serif",     [66, 67, 68, 69, 70]],
  ["'Fredoka One', sans-serif",   [71, 72, 73, 74, 75]],
  ["'Permanent Marker', cursive", [76, 77, 78, 79, 80]],
  ["'Lobster', cursive",          [81, 82, 83, 84, 85]],
  ["'Satisfy', cursive",          [86, 87, 88, 89, 90]],
  ["'Pacifico', cursive",         [91, 92, 93, 94, 95]],
  ["'Bangers', cursive",          [96, 97, 98, 99, 100]],
  // Templates 101-150: cycle through the 20 fonts again
  ["'Playfair Display', serif",   [101, 102, 103, 104, 105]],
  ["'Oswald', sans-serif",        [106, 107, 108, 109, 110]],
  ["'Lora', serif",               [111, 112, 113, 114, 115]],
  ["'Raleway', sans-serif",       [116, 117, 118, 119, 120]],
  ["'Merriweather', serif",       [121, 122, 123, 124, 125]],
  ["'Bebas Neue', sans-serif",    [126, 127, 128, 129, 130]],
  ["'Cormorant Garamond', serif", [131, 132, 133, 134, 135]],
  ["'Space Grotesk', sans-serif", [136, 137, 138, 139, 140]],
  ["'Crimson Text', serif",       [141, 142, 143, 144, 145]],
  ["'DM Sans', sans-serif",       [146, 147, 148, 149, 150]],
  // Templates 151-180: cycle through fonts again
  ["'Playfair Display', serif",   [151, 152, 153, 154, 155]],
  ["'Oswald', sans-serif",        [156, 157, 158, 159, 160]],
  ["'Lora', serif",               [161, 162, 163, 164, 165]],
  ["'Raleway', sans-serif",       [166, 167, 168, 169, 170]],
  ["'Merriweather', serif",       [171, 172, 173, 174, 175]],
  ["'Bebas Neue', sans-serif",    [176, 177, 178, 179, 180]],
];

fontGroups.forEach(([font, ids]) => {
  ids.forEach((id) => {
    TEMPLATE_FONTS[id] = font;
  });
});

export function getTemplateFontFamily(templateNum: number): string {
  return TEMPLATE_FONTS[templateNum] || "'Montserrat', sans-serif";
}
