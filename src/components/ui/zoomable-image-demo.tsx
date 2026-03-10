import { ImageZoom } from "@/components/ui/zoomable-image";

function ImageZoomDemo() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <ImageZoom
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
          alt="Developer workspace"
        />

        <ImageZoom
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
          alt="Analytics dashboard on screens"
        />
      </div>
    </div>
  );
}

export { ImageZoomDemo };

