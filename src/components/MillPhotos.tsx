import Image from "next/image";
import { type MillPhoto, millPhotoSrc } from "@/content/mill";

type MillPhotosProps = {
  photos: MillPhoto[];
  /** "columns" keeps each photo's own shape; "strip" is one even row. */
  layout?: "columns" | "strip";
};

function Photo({ photo, sizes }: { photo: MillPhoto; sizes: string }) {
  return (
    <figure className="break-inside-avoid">
      <Image
        src={millPhotoSrc(photo)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="h-auto w-full rounded-xl border border-rule bg-parchment"
      />
      <figcaption className="mt-2.5 font-mono text-xs leading-relaxed text-ink-soft">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export function MillPhotos({ photos, layout = "columns" }: MillPhotosProps) {
  if (layout === "strip") {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo) => (
          <Photo
            key={photo.name}
            photo={photo}
            sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="columns-1 gap-5 space-y-6 sm:columns-2 lg:columns-3">
      {photos.map((photo) => (
        <Photo
          key={photo.name}
          photo={photo}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        />
      ))}
    </div>
  );
}
