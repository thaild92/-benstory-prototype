import Image from "next/image";

type MediaPlaceholderProps = {
  label: string;
  className?: string;
  src?: string;
  alt?: string;
  sizes?: string;
  preload?: boolean;
};

/**
 * Wireframe media area. Pass src when an official image is ready;
 * otherwise a neutral placeholder reserves the same layout space.
 */
export default function MediaPlaceholder({
  label,
  className = "aspect-video",
  src,
  alt,
  sizes = "(max-width: 1023px) 90vw, 45vw",
  preload = false,
}: MediaPlaceholderProps) {
  if (src) {
    return (
      <div className={`relative w-full overflow-hidden ${className}`}>
        <Image src={src} alt={alt ?? label} fill sizes={sizes} preload={preload} className="object-cover" />
      </div>
    );
  }

  return (
    <div role="img" aria-label={alt ?? label} className={`media-placeholder w-full ${className}`}>
      <span className="media-placeholder-label">{label}</span>
    </div>
  );
}
