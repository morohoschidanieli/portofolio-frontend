import { useEffect, type RefObject } from "react";

export const useTouchMoveOutside = (
  ref: RefObject<HTMLElement | null>,
  callback: () => void
) => {
  const handleTouchMove = (e: TouchEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      callback();
    }
  };

  useEffect(() => {
    document.addEventListener("touchmove", handleTouchMove);

    return () => {
      document.removeEventListener("touchmove", handleTouchMove);
    };
  });
};
