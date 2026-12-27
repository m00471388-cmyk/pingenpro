/**
 * Bake all critical computed styles into inline styles for every element
 * in a cloned document. This ensures html2canvas can render them faithfully
 * without relying on stylesheet resolution.
 */
export function bakeComputedStyles(clonedDoc: Document) {
  const win = clonedDoc.defaultView;
  if (!win) return;

  // Also copy CSS variables to the cloned root
  const originalStyles = getComputedStyle(document.documentElement);
  const clonedRoot = clonedDoc.documentElement;
  const cssVars = [
    '--background', '--foreground', '--primary', '--primary-foreground',
    '--accent', '--accent-foreground', '--muted', '--muted-foreground',
    '--border', '--secondary', '--secondary-foreground',
    '--card', '--card-foreground', '--popover', '--popover-foreground',
    '--destructive', '--destructive-foreground', '--ring', '--input',
    '--radius',
  ];
  cssVars.forEach(v => {
    clonedRoot.style.setProperty(v, originalStyles.getPropertyValue(v));
  });

  const allEls = clonedDoc.querySelectorAll('*');

  allEls.forEach((el) => {
    const htmlEl = el as HTMLElement;
    const s = htmlEl.style;

    let cs: CSSStyleDeclaration;
    try {
      cs = win.getComputedStyle(el);
    } catch {
      return;
    }

    // --- Background & gradients ---
    const bgImage = cs.backgroundImage;
    if (bgImage && bgImage !== 'none') {
      s.backgroundImage = bgImage;
    }
    const bgColor = cs.backgroundColor;
    if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
      s.backgroundColor = bgColor;
    }
    // backgroundSize & backgroundPosition for gradient/image rendering
    s.backgroundSize = cs.backgroundSize;
    s.backgroundPosition = cs.backgroundPosition;
    s.backgroundRepeat = cs.backgroundRepeat;

    // --- Border ---
    s.borderRadius = cs.borderRadius;
    s.borderWidth = cs.borderWidth;
    s.borderStyle = cs.borderStyle;
    s.borderColor = cs.borderColor;

    // --- Box shadow ---
    if (cs.boxShadow && cs.boxShadow !== 'none') {
      s.boxShadow = cs.boxShadow;
    }

    // --- Typography ---
    s.color = cs.color;
    s.fontSize = cs.fontSize;
    s.fontWeight = cs.fontWeight;
    s.fontFamily = cs.fontFamily;
    s.letterSpacing = cs.letterSpacing;
    s.lineHeight = cs.lineHeight;
    s.textTransform = cs.textTransform;
    s.textDecoration = cs.textDecoration;
    s.textAlign = cs.textAlign;

    // --- Layout ---
    s.display = cs.display;
    if (cs.display === 'flex' || cs.display === 'inline-flex') {
      s.flexDirection = cs.flexDirection;
      s.alignItems = cs.alignItems;
      s.justifyContent = cs.justifyContent;
      s.flexWrap = cs.flexWrap;
      s.gap = cs.gap;
      // Fallback: html2canvas doesn't always honor flex centering
      if (cs.justifyContent === 'center') {
        s.textAlign = 'center';
      }
    }

    // --- Spacing ---
    s.paddingTop = cs.paddingTop;
    s.paddingRight = cs.paddingRight;
    s.paddingBottom = cs.paddingBottom;
    s.paddingLeft = cs.paddingLeft;
    s.marginTop = cs.marginTop;
    s.marginRight = cs.marginRight;
    s.marginBottom = cs.marginBottom;
    s.marginLeft = cs.marginLeft;

    // --- Sizing ---
    s.width = cs.width;
    s.height = cs.height;
    s.minWidth = cs.minWidth;
    s.minHeight = cs.minHeight;
    s.maxWidth = cs.maxWidth;
    s.maxHeight = cs.maxHeight;

    // --- Positioning ---
    s.position = cs.position;
    if (cs.position !== 'static') {
      s.top = cs.top;
      s.left = cs.left;
      s.right = cs.right;
      s.bottom = cs.bottom;
    }

    // --- Visibility & stacking ---
    s.overflow = cs.overflow;
    s.opacity = cs.opacity;
    if (cs.zIndex !== 'auto') {
      s.zIndex = cs.zIndex;
    }

    // --- Transform & clip ---
    if (cs.transform && cs.transform !== 'none') {
      s.transform = cs.transform;
    }
    if (cs.clipPath && cs.clipPath !== 'none') {
      s.clipPath = cs.clipPath;
    }
    // Also handle webkitClipPath for broader support
    const webkitClip = (cs as any).webkitClipPath;
    if (webkitClip && webkitClip !== 'none') {
      (s as any).webkitClipPath = webkitClip;
    }
  });
}
