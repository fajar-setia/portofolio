import { useGLTF, useTexture } from "@react-three/drei";

import cardModel from "./card.glb";
import strapTexture from "./lanyard.png";

export function preloadLanyardAssets(images = []) {
  useGLTF.preload(cardModel);
  useTexture.preload(strapTexture);

  [...new Set(images.filter(Boolean))].forEach((source) => {
    useTexture.preload(source);

    if (typeof document !== "undefined") {
      const selector = `link[data-lanyard-preload="${source}"]`;
      if (!document.head.querySelector(selector)) {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = source;
        link.dataset.lanyardPreload = source;
        document.head.appendChild(link);
      }
    }
  });
}
