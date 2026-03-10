import type { ImgHTMLAttributes, ReactNode } from "react";
import Zoom, { type UncontrolledProps } from "react-medium-image-zoom";
import { cn } from "@/lib/utils";

export interface ImageZoomProps extends ImgHTMLAttributes<HTMLImageElement> {
  zoomInProps?: ImgHTMLAttributes<HTMLImageElement>;
  zoomProps?: UncontrolledProps;
  /** When set, this URL is shown in the zoom overlay; visible thumbnail uses `src`. */
  zoomSrc?: string;
  className?: string;
  children?: ReactNode;
}

export function ImageZoom({
  zoomInProps,
  zoomProps,
  zoomSrc,
  className,
  children,
  ...props
}: ImageZoomProps) {
  const src = (props.src ?? "") as string;
  const fullSizeSrc = zoomSrc ?? src;

  return (
    <Zoom
      classDialog={cn(
        "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm",
        "data-[state=open]:animate-in data-[state=closed]:animate-out",
        "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
      )}
      classOverlay={cn(
        "absolute inset-0 transition-colors bg-background/80",
        "cursor-zoom-out"
      )}
      closeText="Close"
      zoomMargin={20}
      wrapElement="span"
      {...zoomProps}
      zoomImg={{
        src: fullSizeSrc,
        className: cn(
          "image-rendering-high-quality cursor-zoom-out",
          zoomInProps?.className
        ),
        ...zoomInProps,
      }}
    >
      {children ?? (
        <img
          className={cn(
            "cursor-zoom-in rounded-md transition-all",
            className
          )}
          {...props}
        />
      )}
    </Zoom>
  );
}

