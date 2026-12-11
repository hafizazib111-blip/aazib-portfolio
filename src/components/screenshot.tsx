import Image from "next/image";

export function Screenshot({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  return (
    <div className="screenshot">
      <Image alt={alt} fill sizes={sizes} src={src} />
    </div>
  );
}
