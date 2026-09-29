import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { popularRouteGroups } from "../data/popularRoutes";


export default function PopularRoutes() {
    return (
        <section className="bg-white py-14 sm:py-20">
            <div className="container-page">
                <div className="space-y-12 sm:space-y-14">
                    {popularRouteGroups.map((group) => (
                        <motion.div
                            key={group.title}
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.5,
                            }}
                        >
                            <h2 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                                {group.title}
                            </h2>

                            <div className="mt-6 grid gap-x-7 gap-y-3 sm:grid-cols-2 lg:grid-cols-5">
                                {group.routes.map((route) => (
                                    <Link
                                        key={route.slug}
                                        to={`/${route.slug}`}
                                        className="group flex items-center justify-between gap-3 rounded-lg border-b border-slate-100 px-1 py-3 text-sm font-medium text-slate-500 transition hover:border-brand-orange hover:text-brand-orange"
                                    >
                                        <span>{route.label}</span>

                                        <ArrowRight
                                            size={16}
                                            className="shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}