import { useState, type CSSProperties } from "react";
import { ImageOff } from "lucide-react";
import { photo, photoSet, imageAssets } from "./data";
export function Image({
  id,
  className = "",
  priority = false,
}: {
  id: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const asset = imageAssets[id];
  if (failed)
    return (
      <div className="media-failure" role="group" aria-label={asset.alt}>
        <ImageOff aria-hidden="true" />
        <span>Photograph unavailable</span>
        <small>{asset.alt}</small>
        <button onClick={() => setFailed(false)}>Try again</button>
      </div>
    );
  return (
    <img
      className={`art-directed ${className}`}
      src={photo(id)}
      srcSet={photoSet(id)}
      sizes="(max-width: 540px) 100vw, (max-width: 1100px) 55vw, 60vw"
      alt={asset.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      width={asset.width}
      height={asset.height}
      style={
        {
          "--image-position": asset.position,
          "--image-mobile-position": asset.mobilePosition,
        } as CSSProperties
      }
      onError={() => setFailed(true)}
    />
  );
}
