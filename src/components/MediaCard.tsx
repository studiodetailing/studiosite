import type { MediaType } from '@/lib/types';

export function MediaPreview({
  url,
  mediaType,
  alt,
  className = 'h-56 w-full object-cover',
}: {
  url: string;
  mediaType: MediaType;
  alt: string;
  className?: string;
}) {
  if (mediaType === 'VIDEO') {
    return (
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        className={`${className} bg-black`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={alt} loading="lazy" className={className} />
  );
}
