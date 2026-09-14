import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import { services } from "../data/services";

const staggerContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ServiceDetails() {
    const { serviceId } = useParams();

    const service = services.find((item) => item.id === serviceId);

    if (!service) {
        return (
            <section className="section-space">
                <div className="container-page text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                        Service unavailable
                    </p>

                    <h1 className="mt-3 text-3xl font-extrabold text-brand-navy">
                        Service not found
                    </h1>

                    <p className="mx-auto mt-4 max-w-md leading-7 text-slate-500">
                        The service page you requested does not exist or may have moved.
                    </p>

                    <Button to="/services" className="mt-7">
                        Back to services
                    </Button>
                </div>
            </section>
        );
    }

    const Icon = service.icon;

    return (
        <>
            <Seo
                title={`${service.title} in Delhi NCR`}
                description={service.text}
                keywords={`${service.title}, LimoCab, cab service Delhi NCR, chauffeur service`}
                path={`/services/${service.id}`}
            />

            <PageHeader
                eyebrow="LimoCab service"
                title={service.title}
                description={service.text}
            />

            <section className="section-space">
                <div className="container-page">
                    <Link
                        to="/services"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-brand-gold"
                    >
                        <ArrowLeft size={17} />
                        Back to all services
                    </Link>

                    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <div className="rounded-3xl border border-brand-gold/15 bg-brand-navy p-7 text-white shadow-elevated sm:p-10">
                                <motion.div
                                    initial={{ scale: 0.7, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gold/10 text-brand-gold"
                                >
                                    <Icon size={32} />
                                </motion.div>

                                <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                                    Premium travel solution
                                </p>

                                <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                                    {service.shortTitle}
                                </h1>

                                <p className="mt-5 max-w-2xl leading-8 text-slate-300">
                                    {service.description}
                                </p>

                                <Button to="/booking" className="mt-8">
                                    Book this service
                                    <ArrowRight size={18} />
                                </Button>
                            </div>

                            <div className="mt-8">
                                <h2 className="text-2xl font-extrabold text-brand-navy">
                                    Why choose this service?
                                </h2>

                                <motion.div
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={staggerContainer}
                                    className="mt-5 grid gap-4 sm:grid-cols-3"
                                >
                                    {service.benefits.map((benefit) => (
                                        <motion.div
                                            key={benefit.title}
                                            variants={fadeUp}
                                            whileHover={{ y: -4 }}
                                            className="card-elevated p-5"
                                        >
                                            <CheckCircle2
                                                size={21}
                                                className="text-brand-gold"
                                            />

                                            <h3 className="mt-4 font-extrabold text-brand-navy">
                                                {benefit.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                                {benefit.text}
                                            </p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.aside
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-fit"
                        >
                            <div className="card-elevated p-6 sm:p-7">
                                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                                    Ideal for
                                </p>

                                <h2 className="mt-3 text-2xl font-extrabold text-brand-navy">
                                    Plan your journey with confidence
                                </h2>

                                <div className="mt-6 space-y-4">
                                    {service.idealFor.map((item) => (
                                        <p
                                            key={item}
                                            className="flex items-start gap-3 text-sm font-semibold text-slate-600"
                                        >
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                                                ✓
                                            </span>
                                            {item}
                                        </p>
                                    ))}
                                </div>

                                <div className="mt-7 border-t border-slate-100 pt-6">
                                    <Button to="/booking" className="w-full">
                                        Start booking
                                    </Button>
                                </div>
                            </div>

                            <div className="mt-6 flex gap-3 rounded-2xl border border-brand-gold/20 bg-brand-gold/5 p-5">
                                <ShieldCheck
                                    size={24}
                                    className="shrink-0 text-brand-gold"
                                />

                                <p className="text-sm leading-6 text-slate-600">
                                    Every booking includes professional driver support and help
                                    from the LimoCab team throughout your journey.
                                </p>
                            </div>
                        </motion.aside>
                    </div>
                </div>
            </section>
        </>
    );
}