import { useEffect, useRef } from "react";

/**
 * Scrolls the prompt box horizontally so the current character (`.char-current`)
 * stays visible — roughly centered in the viewport.
 */
export function useAutoScrollPrompt(inputLength: number) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const current = container.querySelector<HTMLElement>(".char-current");
    if (!current) return;

    const containerRect = container.getBoundingClientRect();
    const currentRect = current.getBoundingClientRect();

    const offset = currentRect.left - containerRect.left;
    const center = containerRect.width / 2;

    container.scrollTo({
      left: container.scrollLeft + offset - center,
      behavior: "smooth",
    });
  }, [inputLength]);

  return containerRef;
}
