import React, { useRef, useState, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { CanvasElement } from '@/components/template-builder/types';
import { CanvasSize } from '@/components/template-builder/types';
import { PinData } from './types';
import { TemplateElement } from './TemplateElement';
import { RotateCw, Move } from 'lucide-react';

interface EditablePinCanvasProps {
  pin: PinData;
  scale?: number;
  selectedElementId: string | null;
  onElementSelect: (element: CanvasElement | null) => void;
  onPinUpdate: (updatedPin: PinData) => void;
  onDoubleClick?: (element: CanvasElement) => void;
  isEditMode?: boolean;
}

const HANDLE_SIZE = 6;
const MIN_SIZE = 20;

type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

export const EditablePinCanvas = ({
  pin,
  scale = 0.16,
  selectedElementId,
  onElementSelect,
  onPinUpdate,
  onDoubleClick,
  isEditMode = true,
}: EditablePinCanvasProps) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [hoveredElementId, setHoveredElementId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeHandle, setResizeHandle] = useState<ResizeHandle | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, elementX: 0, elementY: 0 });
  const [resizeStart, setResizeStart] = useState({ 
    x: 0, y: 0, width: 0, height: 0, elementX: 0, elementY: 0, fontSize: 0 
  });

  const elements = pin.templateElements || [];
  const canvasSize = pin.canvasSize || { width: 1000, height: 1500 };
  const scaledWidth = canvasSize.width * scale;
  const scaledHeight = canvasSize.height * scale;

  // Sort elements by zIndex for proper layering
  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

  // Determine which elements are editable (text and images, not backgrounds)
  const isEditableElement = (element: CanvasElement) => {
    if (element.type !== 'text' && element.type !== 'image') return false;
    const name = element.name?.toLowerCase() || '';
    if (name.includes('background') || name.includes('overlay') || name.includes('gradient')) return false;
    return true;
  };

  const selectedElement = elements.find(el => el.id === selectedElementId);

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onElementSelect(null);
    }
  };

  const handleElementMouseDown = useCallback((e: React.MouseEvent, element: CanvasElement) => {
    if (!isEditMode || !isEditableElement(element)) return;
    
    e.stopPropagation();
    onElementSelect(element);
    
    if (!isResizing) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX,
        y: e.clientY,
        elementX: element.x,
        elementY: element.y,
      });
    }
  }, [isEditMode, isResizing, onElementSelect]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent, handle: ResizeHandle) => {
    if (!selectedElement) return;
    
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);
    setResizeHandle(handle);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: selectedElement.width,
      height: selectedElement.height,
      elementX: selectedElement.x,
      elementY: selectedElement.y,
      fontSize: selectedElement.styles?.fontSize || 48,
    });
  }, [selectedElement]);

  const updateElement = useCallback((elementId: string, updates: Partial<CanvasElement>) => {
    const updatedElements = pin.templateElements?.map(el => {
      if (el.id !== elementId) return el;
      return { ...el, ...updates };
    }) || [];

    onPinUpdate({
      ...pin,
      templateElements: updatedElements,
    });
  }, [pin, onPinUpdate]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && selectedElement) {
        const dx = (e.clientX - dragStart.x) / scale;
        const dy = (e.clientY - dragStart.y) / scale;
        updateElement(selectedElement.id, {
          x: Math.round(dragStart.elementX + dx),
          y: Math.round(dragStart.elementY + dy),
        });
      }

      if (isResizing && selectedElement && resizeHandle) {
        const dx = (e.clientX - resizeStart.x) / scale;
        const dy = (e.clientY - resizeStart.y) / scale;

        let newWidth = resizeStart.width;
        let newHeight = resizeStart.height;
        let newX = resizeStart.elementX;
        let newY = resizeStart.elementY;

        switch (resizeHandle) {
          case 'e':
            newWidth = Math.max(MIN_SIZE, resizeStart.width + dx);
            break;
          case 'w':
            newWidth = Math.max(MIN_SIZE, resizeStart.width - dx);
            newX = resizeStart.elementX + (resizeStart.width - newWidth);
            break;
          case 's':
            newHeight = Math.max(MIN_SIZE, resizeStart.height + dy);
            break;
          case 'n':
            newHeight = Math.max(MIN_SIZE, resizeStart.height - dy);
            newY = resizeStart.elementY + (resizeStart.height - newHeight);
            break;
          case 'se':
            newWidth = Math.max(MIN_SIZE, resizeStart.width + dx);
            newHeight = Math.max(MIN_SIZE, resizeStart.height + dy);
            break;
          case 'sw':
            newWidth = Math.max(MIN_SIZE, resizeStart.width - dx);
            newHeight = Math.max(MIN_SIZE, resizeStart.height + dy);
            newX = resizeStart.elementX + (resizeStart.width - newWidth);
            break;
          case 'ne':
            newWidth = Math.max(MIN_SIZE, resizeStart.width + dx);
            newHeight = Math.max(MIN_SIZE, resizeStart.height - dy);
            newY = resizeStart.elementY + (resizeStart.height - newHeight);
            break;
          case 'nw':
            newWidth = Math.max(MIN_SIZE, resizeStart.width - dx);
            newHeight = Math.max(MIN_SIZE, resizeStart.height - dy);
            newX = resizeStart.elementX + (resizeStart.width - newWidth);
            newY = resizeStart.elementY + (resizeStart.height - newHeight);
            break;
        }

        // Scale font size proportionally for text elements
        let styleUpdates: Partial<CanvasElement['styles']> = {};
        if (selectedElement.type === 'text') {
          const scaleFactor = newWidth / resizeStart.width;
          const newFontSize = Math.max(12, Math.round(resizeStart.fontSize * scaleFactor));
          styleUpdates = { ...selectedElement.styles, fontSize: newFontSize };
        }

        updateElement(selectedElement.id, {
          x: Math.round(newX),
          y: Math.round(newY),
          width: Math.round(newWidth),
          height: Math.round(newHeight),
          ...(selectedElement.type === 'text' ? { styles: styleUpdates } : {}),
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setResizeHandle(null);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, resizeStart, resizeHandle, selectedElement, updateElement, scale]);

  const handleDoubleClick = (e: React.MouseEvent, element: CanvasElement) => {
    if (!isEditableElement(element)) return;
    e.stopPropagation();
    onDoubleClick?.(element);
  };

  const handles: { handle: ResizeHandle; cursor: string; position: React.CSSProperties }[] = [
    { handle: 'nw', cursor: 'nwse-resize', position: { top: -HANDLE_SIZE / 2, left: -HANDLE_SIZE / 2 } },
    { handle: 'n', cursor: 'ns-resize', position: { top: -HANDLE_SIZE / 2, left: '50%', transform: 'translateX(-50%)' } },
    { handle: 'ne', cursor: 'nesw-resize', position: { top: -HANDLE_SIZE / 2, right: -HANDLE_SIZE / 2 } },
    { handle: 'e', cursor: 'ew-resize', position: { top: '50%', right: -HANDLE_SIZE / 2, transform: 'translateY(-50%)' } },
    { handle: 'se', cursor: 'nwse-resize', position: { bottom: -HANDLE_SIZE / 2, right: -HANDLE_SIZE / 2 } },
    { handle: 's', cursor: 'ns-resize', position: { bottom: -HANDLE_SIZE / 2, left: '50%', transform: 'translateX(-50%)' } },
    { handle: 'sw', cursor: 'nesw-resize', position: { bottom: -HANDLE_SIZE / 2, left: -HANDLE_SIZE / 2 } },
    { handle: 'w', cursor: 'ew-resize', position: { top: '50%', left: -HANDLE_SIZE / 2, transform: 'translateY(-50%)' } },
  ];

  return (
    <div
      ref={canvasRef}
      className="relative overflow-hidden"
      style={{
        width: scaledWidth,
        height: scaledHeight,
        backgroundColor: pin.palette?.bg || '#f5f5f5',
      }}
      onClick={handleCanvasClick}
    >
      {sortedElements.map((element) => {
        const isEditable = isEditableElement(element);
        const isSelected = selectedElementId === element.id;
        const isHovered = hoveredElementId === element.id;

        return (
          <div
            key={element.id}
            className={cn(
              "absolute transition-all duration-75",
              isEditable && isEditMode && "cursor-move",
              isDragging && isSelected && "cursor-grabbing",
            )}
            style={{
              left: element.x * scale,
              top: element.y * scale,
              width: element.width * scale,
              height: element.height * scale,
              zIndex: element.zIndex + (isSelected ? 100 : isHovered ? 50 : 0),
            }}
            onMouseDown={(e) => handleElementMouseDown(e, element)}
            onMouseEnter={() => isEditable && setHoveredElementId(element.id)}
            onMouseLeave={() => setHoveredElementId(null)}
            onDoubleClick={(e) => handleDoubleClick(e, element)}
          >
            {/* Render the element */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                transform: `rotate(${element.rotation || 0}deg)`,
              }}
            >
              <TemplateElement element={element} scale={scale} />
            </div>

            {/* Selection border */}
            {isSelected && isEditable && isEditMode && (
              <>
                <div
                  className="absolute inset-0 border-2 border-primary pointer-events-none rounded-sm"
                />
                
                {/* Resize handles */}
                {handles.map(({ handle, cursor, position }) => (
                  <div
                    key={handle}
                    className="absolute bg-background border-2 border-primary rounded-sm shadow-sm z-10"
                    style={{
                      width: HANDLE_SIZE,
                      height: HANDLE_SIZE,
                      cursor,
                      ...position,
                    }}
                    onMouseDown={(e) => handleResizeMouseDown(e, handle)}
                  />
                ))}

                {/* Element type label */}
                <div
                  className="absolute -top-5 left-0 px-1.5 py-0.5 bg-primary text-primary-foreground text-[8px] font-medium rounded whitespace-nowrap shadow-sm"
                >
                  {element.type === 'text' ? 'Text' : 'Image'}
                </div>
              </>
            )}

            {/* Hover border */}
            {isHovered && !isSelected && isEditable && isEditMode && (
              <div
                className="absolute inset-0 border-2 border-primary/50 pointer-events-none rounded-sm"
              />
            )}
          </div>
        );
      })}

      {/* Edit mode indicator */}
      {isEditMode && (
        <div className="absolute bottom-1 right-1 flex items-center gap-1 px-1.5 py-0.5 bg-foreground/60 text-background text-[8px] rounded">
          <Move className="h-2 w-2" />
          Drag to edit
        </div>
      )}
    </div>
  );
};
