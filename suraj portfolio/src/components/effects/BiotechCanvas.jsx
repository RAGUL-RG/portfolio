import { useEffect, useRef } from "react";

export default function BiotechCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let animationFrame;

    const particles = Array.from({ length: 54 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 2.6 + 0.8,
      speed: Math.random() * 0.0015 + 0.0005
    }));

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (timestamp) => {
      const time = timestamp * 0.00055;
      context.clearRect(0, 0, width, height);

      context.fillStyle = "rgba(4, 17, 29, 0.1)";
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < 2; i += 1) {
        const laneOffset = i === 0 ? width * 0.22 : width * 0.38;

        context.beginPath();
        for (let index = 0; index < 30; index += 1) {
          const y = (index / 29) * height;
          const x = laneOffset + Math.sin(time * 3 + index * 0.45 + (i ? Math.PI : 0)) * 42;

          if (index === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.lineWidth = 3;
        context.strokeStyle = i === 0 ? "rgba(100, 228, 255, 0.58)" : "rgba(61, 255, 174, 0.55)";
        context.stroke();
      }

      for (let index = 0; index < 26; index += 1) {
        const progress = index / 25;
        const y = progress * height;
        const x1 = width * 0.22 + Math.sin(time * 3 + index * 0.52) * 42;
        const x2 = width * 0.38 + Math.sin(time * 3 + index * 0.52 + Math.PI) * 42;

        context.beginPath();
        context.moveTo(x1, y);
        context.lineTo(x2, y);
        context.lineWidth = 1.2;
        context.strokeStyle = "rgba(255,255,255,0.18)";
        context.stroke();
      }

      particles.forEach((particle) => {
        particle.y += particle.speed;
        if (particle.y > 1.05) {
          particle.y = -0.05;
          particle.x = Math.random();
        }

        const particleX = particle.x * width;
        const particleY = particle.y * height;

        context.beginPath();
        context.arc(particleX, particleY, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.x > 0.5 ? "rgba(61,255,174,0.42)" : "rgba(100,228,255,0.4)";
        context.fill();
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />;
}
