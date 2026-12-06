import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS height, e.g. "clamp(300px, 42vw, 620px)" */
  displayHeight: string;
  position?: string;
  sizes?: string;
  caption?: string;
  priority?: boolean;
};

export default function Photo({
  src,
  alt,
  width,
  height,
  displayHeight,
  position = "center",
  sizes = "(max-width: 860px) 100vw, 50vw",
  caption,
  priority,
}: Props) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="photo"
        style={{ height: displayHeight, objectPosition: position }}
      />
      {caption ? <figcaption className="label photo-caption">{caption}</figcaption> : null}
    </figure>
  );
}
