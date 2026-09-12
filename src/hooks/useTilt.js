import { useRef } from "react";

export default function useTilt(maxTilt = 12) {
    const ref = useRef(null);

    const handleMouseMove = (event) => {
        const el = ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

        const glow = el.querySelector("[data-tilt-glow]");
        if (glow) {
            const px = (x / rect.width) * 100;
            const py = (y / rect.height) * 100;
            glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.35), transparent 60%)`;
            glow.style.opacity = "1";
        }
    };

    const handleMouseLeave = () => {
        const el = ref.current;
        if (!el) return;

        el.style.transform =
            "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

        const glow = el.querySelector("[data-tilt-glow]");
        if (glow) {
            glow.style.opacity = "0";
        }
    };

    return {
        ref,
        onMouseMove: handleMouseMove,
        onMouseLeave: handleMouseLeave,
    };
}