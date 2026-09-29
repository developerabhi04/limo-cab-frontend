import { motion } from "framer-motion";


const buildingShapes = [
    { left: "3%", width: 42, height: 88 },
    { left: "10%", width: 34, height: 64 },
    { left: "17%", width: 52, height: 108 },
    { left: "27%", width: 30, height: 58 },
    { left: "35%", width: 46, height: 88 },
    { left: "45%", width: 34, height: 70 },
    { left: "53%", width: 50, height: 102 },
    { left: "63%", width: 32, height: 64 },
    { left: "70%", width: 44, height: 92 },
    { left: "80%", width: 34, height: 70 },
    { left: "88%", width: 48, height: 98 },
    { left: "96%", width: 36, height: 72 },
];


function CityscapeLayer() {
    return (
        <div className="absolute inset-x-0 bottom-0 h-full overflow-hidden">
            {buildingShapes.map((building, index) => (
                <div
                    key={`${building.left}-${index}`}
                    className="absolute bottom-0 rounded-t-sm border-x-[3px] border-t-[3px] border-slate-200/80"
                    style={{
                        left: building.left,
                        width: `${building.width}px`,
                        height: `${building.height}px`,
                    }}
                >
                    <div className="mt-2 grid grid-cols-2 gap-1 px-1.5">
                        {Array.from({ length: 8 }).map((_, windowIndex) => (
                            <span
                                key={windowIndex}
                                className="h-1.5 w-1.5 rounded-[1px] bg-slate-200/80"
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}


function Taxi({ flip = false }) {
    return (
        <div
            className="relative h-10 w-20 sm:h-12 sm:w-24"
            style={{
                transform: flip ? "scaleX(-1)" : "none",
            }}
        >
            <div className="absolute bottom-2 left-0 h-4 w-full rounded-full bg-yellow-400 shadow-md sm:bottom-2.5 sm:h-5" />

            <div className="absolute bottom-[18px] left-[18%] h-4 w-[64%] rounded-t-xl bg-yellow-400 sm:bottom-[22px] sm:h-5">
                <div className="absolute inset-x-[12%] top-[3px] h-[55%] rounded-t-lg bg-sky-100" />
            </div>

            <div className="absolute bottom-[24px] left-[30%] h-1.5 w-1.5 rounded-full bg-slate-900 sm:bottom-[30px]" />

            <div className="absolute bottom-[24px] left-[55%] h-1.5 w-1.5 rounded-full bg-slate-900 sm:bottom-[30px]" />

            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-0 left-[14%] h-3 w-3 rounded-full border-2 border-slate-800 bg-slate-700 sm:h-3.5 sm:w-3.5"
            />

            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-0 right-[14%] h-3 w-3 rounded-full border-2 border-slate-800 bg-slate-700 sm:h-3.5 sm:w-3.5"
            />
        </div>
    );
}


export default function RoadBanner() {
    return (
        <section
            aria-label="LimoCab road journey"
            className="relative h-36 overflow-hidden bg-white sm:h-44"
        >
            <div className="absolute inset-x-0 top-0 h-[55%] bg-slate-50">
                <CityscapeLayer />
            </div>

            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[#c9a24b]" />

            <div className="absolute inset-x-0 bottom-[8%] h-[26%] bg-slate-600 sm:bottom-[10%] sm:h-[28%]">
                <motion.div
                    animate={{
                        backgroundPositionX: ["0px", "-160px"],
                    }}
                    transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.95)_0px,rgba(255,255,255,0.95)_40px,transparent_40px,transparent_80px)]"
                />
            </div>

            <motion.div
                initial={{
                    x: "-20vw",
                }}
                animate={{
                    x: "120vw",
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-[9%] z-10 sm:bottom-[11%]"
            >
                <Taxi />
            </motion.div>

            <motion.div
                initial={{
                    x: "120vw",
                }}
                animate={{
                    x: "-20vw",
                }}
                transition={{
                    duration: 8.5,
                    delay: 1.2,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-[9%] z-10 sm:bottom-[11%]"
            >
                <Taxi flip />
            </motion.div>
        </section>
    );
}