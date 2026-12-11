import Image from "next/image";
import { Reveal } from "@/components/reveal";
import type { WorkImage } from "@/content/images";

export function Shot({
  image,
  sizes,
  className = "",
  caption = false,
  priority = false,
}: {
  image: WorkImage;
  sizes: string;
  className?: string;
  caption?: boolean;
  priority?: boolean;
}) {
  return (
    <Reveal as="figure" className={`shot ${className}`}>
      <Image
        alt={image.alt}
        height={image.height}
        priority={priority}
        quality={90}
        sizes={sizes}
        src={image.src}
        width={image.width}
      />
      {caption && <figcaption>{image.caption}</figcaption>}
    </Reveal>
  );
}

export function Phone({ image, index }: { image: WorkImage; index: number }) {
  return (
    <Reveal as="figure" className="phone" index={index}>
      <div className="phone-frame">
        <Image
          alt={image.alt}
          height={image.height}
          quality={90}
          sizes="300px"
          src={image.src}
          width={image.width}
        />
      </div>
      <figcaption>{image.caption}</figcaption>
    </Reveal>
  );
}
