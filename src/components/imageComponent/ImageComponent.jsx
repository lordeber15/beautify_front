import { useEffect, useState } from "react";

const ImageComponent = ({ notFoundSrc, src, alt = "", ...imageAttributes }) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <img
      loading="lazy"
      {...imageAttributes}
      alt={alt}
      src={failed || !src ? notFoundSrc : src}
      onError={() => setFailed(true)}
    />
  );
};
export default ImageComponent;
