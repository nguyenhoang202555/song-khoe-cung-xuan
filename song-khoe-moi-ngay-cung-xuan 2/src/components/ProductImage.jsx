import { useMemo, useState } from "react";
import FallbackProductImage from "./FallbackProductImage";

function normalizeImageSrc(src) {
  if (!src) {
    return "";
  }

  if (src.includes("dropbox.com")) {
    return src.replace("?dl=0", "?raw=1").replace("&dl=0", "&raw=1");
  }

  return src;
}

function ProductImage({ src, alt, product }) {
  const [hasError, setHasError] = useState(false);
  const imageSrc = useMemo(() => normalizeImageSrc(src), [src]);

  if (!imageSrc || hasError) {
    return <FallbackProductImage product={product} />;
  }

  return (
    <div className="h-full min-h-[300px] overflow-hidden rounded-xl bg-ivory shadow-[0_18px_50px_rgba(0,0,0,0.16)]">
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-contain p-4 transition duration-500 hover:scale-[1.03]"
        onError={() => setHasError(true)}
      />
    </div>
  );
}

export default ProductImage;
