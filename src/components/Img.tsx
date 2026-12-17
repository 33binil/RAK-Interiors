import React from "react";
import { getImageProps } from "next/image";

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /** Hero / above-the-fold image: load right away with high priority */
  priority?: boolean;
};

/**
 * Plain <img> (same element, classes and CSS as before) but served through the
 * Next image optimizer: a resized srcset so each screen only downloads what it needs.
 * Remote URLs are passed through untouched.
 */
export default function Img({ src, alt = "", sizes = "100vw", priority, loading, ...rest }: ImgProps) {
  if (!src.startsWith("/")) {
    return <img src={src} alt={alt} sizes={sizes} loading={priority ? "eager" : loading} {...rest} />;
  }

  const { props } = getImageProps({
    src: decodeURI(src),
    alt,
    fill: true,
    sizes,
    loading: priority ? "eager" : loading ?? "lazy",
    fetchPriority: priority ? "high" : undefined,
  });
  // drop the inline "fill" positioning so the existing CSS keeps control of layout
  const { style: _fillStyle, ...img } = props;
  void _fillStyle;

  return <img {...img} {...rest} />;
}
