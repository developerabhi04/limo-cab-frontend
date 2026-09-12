import useTilt from "../hooks/useTilt";

export default function TiltCard({ children, className = "" }) {
    const tilt = useTilt(10);

    return (
        <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            className={`relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft transition-transform duration-200 will-change-transform ${className}`}
            style={{ transformStyle: "preserve-3d" }}
        >
            <div
                data-tilt-glow
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}