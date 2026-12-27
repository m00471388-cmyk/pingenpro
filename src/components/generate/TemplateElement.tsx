import { CanvasElement } from "@/components/template-builder/types";

interface TemplateElementProps {
  element: CanvasElement;
  scale?: number;
}

export const TemplateElement = ({ element, scale = 1 }: TemplateElementProps) => {
  const scaledStyles: React.CSSProperties = {
    position: "absolute",
    left: element.x * scale,
    top: element.y * scale,
    width: element.width * scale,
    height: element.height * scale,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    zIndex: element.zIndex,
  };

  // Helper to get border radius (supports individual corners for arch frames)
  const getBorderRadius = () => {
    const { styles } = element;
    
    // Check for individual corner radii (arch frame support)
    if (
      styles.borderTopLeftRadius !== undefined ||
      styles.borderTopRightRadius !== undefined ||
      styles.borderBottomLeftRadius !== undefined ||
      styles.borderBottomRightRadius !== undefined
    ) {
      const tl = (styles.borderTopLeftRadius || 0) * scale;
      const tr = (styles.borderTopRightRadius || 0) * scale;
      const bl = (styles.borderBottomLeftRadius || 0) * scale;
      const br = (styles.borderBottomRightRadius || 0) * scale;
      return `${tl}px ${tr}px ${br}px ${bl}px`;
    }
    
    // Fallback to uniform borderRadius
    return (styles.borderRadius || 0) * scale;
  };

  if (element.type === "rectangle") {
    // Check if this element has a gradient background
    const hasGradient = element.styles.background?.includes('gradient');
    const imageUrl = element.styles.imageUrl;
    
    return (
      <div
        style={{
          ...scaledStyles,
          backgroundColor: hasGradient ? undefined : element.styles.backgroundColor,
          background: element.styles.background,
          borderRadius: getBorderRadius(),
          opacity: element.styles.opacity ?? 1,
          borderColor: element.styles.borderColor,
          borderWidth: element.styles.borderWidth ? element.styles.borderWidth * scale : undefined,
          borderStyle: element.styles.borderWidth ? "solid" : undefined,
          boxShadow: element.styles.boxShadow,
          overflow: imageUrl ? "hidden" : undefined,
        }}
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: (element.styles.imageFit as React.CSSProperties["objectFit"]) || "cover",
            }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        )}
      </div>
    );
  }

  if (element.type === "text") {
    const fontSize = Math.max((element.styles.fontSize || 16) * scale, 4); // Minimum 4px for readability
    const styles = element.styles as { fontStyle?: string; textDecoration?: string } & typeof element.styles;
    
    return (
      <div
        style={{
          ...scaledStyles,
          fontFamily: element.styles.fontFamily || "Inter, sans-serif",
          fontSize,
          fontWeight: element.styles.fontWeight || "normal",
          fontStyle: styles.fontStyle || "normal",
          textDecoration: styles.textDecoration || "none",
          color: element.styles.color || "#000000",
          textAlign: element.styles.textAlign || "left",
          textTransform: element.styles.textTransform || "none",
          letterSpacing: element.styles.letterSpacing ? element.styles.letterSpacing * scale : undefined,
          lineHeight: element.styles.lineHeight || 1.1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: element.styles.textAlign === "center" ? "center" : 
                          element.styles.textAlign === "right" ? "flex-end" : "flex-start",
          whiteSpace: "pre-wrap",
          overflow: "hidden",
          wordBreak: "break-word",
          padding: 0,
          margin: 0,
        }}
      >
        {element.content}
      </div>
    );
  }

  if (element.type === "image") {
    // Calculate border radius for images (supports arch frames)
    const getImageBorderRadius = () => {
      const { styles } = element;
      if (
        styles.borderTopLeftRadius !== undefined ||
        styles.borderTopRightRadius !== undefined ||
        styles.borderBottomLeftRadius !== undefined ||
        styles.borderBottomRightRadius !== undefined
      ) {
        const tl = (styles.borderTopLeftRadius || 0) * scale;
        const tr = (styles.borderTopRightRadius || 0) * scale;
        const bl = (styles.borderBottomLeftRadius || 0) * scale;
        const br = (styles.borderBottomRightRadius || 0) * scale;
        return `${tl}px ${tr}px ${br}px ${bl}px`;
      }
      return (styles.borderRadius || 0) * scale;
    };

    return (
      <div style={{ ...scaledStyles, borderRadius: getImageBorderRadius(), overflow: 'hidden' }}>
        <img
          src={element.content}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: (element.styles.objectFit as React.CSSProperties["objectFit"]) || "cover",
          }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.backgroundColor = "#f3f4f6";
            target.style.display = "flex";
            target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='1'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpolyline points='21 15 16 10 5 21'/%3E%3C/svg%3E";
          }}
        />
      </div>
    );
  }

  return null;
};
