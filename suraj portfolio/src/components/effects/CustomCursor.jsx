import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return undefined;
    }

    let animationFrame;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };

    const moveCursor = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
    };

    const animate = () => {
      ring.x += (mouse.x - ring.x) * 0.14;
      ring.y += (mouse.y - ring.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", moveCursor);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyanova/40 bg-cyanova/5 md:block"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[121] hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-biosignal shadow-[0_0_18px_rgba(61,255,174,0.75)] md:block"
      />
    </>
  );
}
