import { useEffect, useState } from "react";
import FallbackProductImage from "./FallbackProductImage";

function getLocalProductSrc(src) {
  if (typeof src !== "string") {
    return "";
  }

  const trimmedSrc = src.trim();
  return trimmedSrc.startsWith("/products/") ? trimmedSrc : "";
}

function ProductImage({ src, alt, product }) {
  const imageSrc = getLocalProductSrc(src);
  const [failedSrc, setFailedSrc] = useState("");
  const shouldUseFallback = !imageSrc || failedSrc === imageSrc;

  useEffect(() => {
    setFailedSrc("");
  }, [imageSrc]);

  if (shouldUseFallback) {
    return <FallbackProductImage product={product} />;
  }

  return (
    <div className="h-[300px] overflow-hidden rounded-xl bg-ivory shadow-[0_18px_50px_rgba(0,0,0,0.16)]">
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain p-4 transition duration-500 hover:scale-[1.03]"
        onError={() => setFailedSrc(imageSrc)}
      />
    </div>
  );
}

export default ProductImage;
