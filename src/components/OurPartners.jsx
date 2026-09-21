import {
    Award,
    ChevronLeft,
    ChevronRight,
    Linkedin,
    Mail,
    Phone,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";



// Fake partner logos for now.
// Later replace this with: const { data } = await getPartners();
const partners = [
    {
        id: "partner-1",
        name: "Skyline Hotels",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=Skyline+Hotels",
    },
    {
        id: "partner-2",
        name: "Aravali Corporate Park",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=Aravali+Corp",
    },
    {
        id: "partner-3",
        name: "NCR Events Co.",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=NCR+Events",
    },
    {
        id: "partner-4",
        name: "TravelDesk Global",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=TravelDesk",
    },
    {
        id: "partner-5",
        name: "Delhi Airport Services",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=Airport+Services",
    },
    {
        id: "partner-6",
        name: "Grand Palace Resorts",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=Grand+Palace",
    },
    {
        id: "partner-7",
        name: "Metro Business Hub",
        logo: "https://dummyimage.com/240x100/ffffff/0b1220&text=Metro+Hub",
    },
];


// How many logos are visible at once, per breakpoint.
function useVisibleCount() {
    const [count, setCount] = useState(4);

    useEffect(() => {
        function updateCount() {
            const width = window.innerWidth;

            if (width < 640) {
                setCount(1);
            } else if (width < 1024) {
                setCount(2);
            } else {
                setCount(4);
            }
        }

        updateCount();
        window.addEventListener("resize", updateCount);

        return () => window.removeEventListener("resize", updateCount);
    }, []);

    return count;
}


export function OurPartners() {
    const visibleCount = useVisibleCount();
    const [startIndex, setStartIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const intervalRef = useRef(null);

    const maxIndex = Math.max(partners.length - visibleCount, 0);


    const goNext = useCallback(() => {
        setDirection(1);
        setStartIndex((current) =>
            current >= maxIndex ? 0 : current + 1
        );
    }, [maxIndex]);


    const goPrev = useCallback(() => {
        setDirection(-1);
        setStartIndex((current) =>
            current <= 0 ? maxIndex : current - 1
        );
    }, [maxIndex]);


    // Auto-scroll every 3 seconds, pauses on hover.
    useEffect(() => {
        intervalRef.current = setInterval(goNext, 3000);

        return () => clearInterval(intervalRef.current);
    }, [goNext]);


    function pauseAutoScroll() {
        clearInterval(intervalRef.current);
    }

    function resumeAutoScroll() {
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(goNext, 3000);
    }


    const visiblePartners = Array.from({ length: visibleCount }, (_, i) => {
        return partners[(startIndex + i) % partners.length];
    });


    const slideVariants = {
        enter: (dir) => ({
            opacity: 0,
            x: dir > 0 ? 40 : -40,
        }),
        center: {
            opacity: 1,
            x: 0,
        },
        exit: (dir) => ({
            opacity: 0,
            x: dir > 0 ? -40 : 40,
        }),
    };


    return (
        <section
            className="section-space relative bg-slate-50"
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={resumeAutoScroll}
        >
            <div className="container-page">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                        Our Clients
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gold" />
                </motion.div>

                <div className="relative mt-12">
                    <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous clients"
                        className="absolute -left-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md bg-brand-orange text-white shadow-md transition hover:bg-orange-600 sm:-left-6"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <div className="overflow-hidden px-2">
                        <AnimatePresence
                            mode="popLayout"
                            initial={false}
                            custom={direction}
                        >
                            <motion.div
                                key={startIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className={`grid gap-6 ${visibleCount === 1
                                    ? "grid-cols-1"
                                    : visibleCount === 2
                                        ? "grid-cols-2"
                                        : "grid-cols-4"
                                    }`}
                            >
                                {visiblePartners.map((partner) => (
                                    <div
                                        key={partner.id}
                                        className="flex h-28 items-center justify-center bg-white p-6 shadow-sm"
                                    >
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="max-h-16 w-full object-contain"
                                        />
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next clients"
                        className="absolute -right-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md bg-brand-orange text-white shadow-md transition hover:bg-orange-600 sm:-right-6"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}