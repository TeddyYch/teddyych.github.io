import { useEffect, useRef } from "react";

export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.revealed = "";
      observer.disconnect();
    }, { threshold: .22 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}
