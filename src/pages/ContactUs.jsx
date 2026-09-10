import { useState } from 'react';
import {
    Building2,
    CheckCircle2,
    Clock3,
    Facebook,
    Headphones,
    Instagram,
    Linkedin,
    Loader2,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    Twitter,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

const CONTACT = {
    companyName: 'TradeHub',
    supportEmail: 'support@yourdomain.com',
    phone: '+91 98765 43210',
    phoneLink: '+919876543210',

    address: 'Delhi, India',

    businessHours: [
        { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
        { day: 'Saturday', time: '10:00 AM – 2:00 PM' },
        { day: 'Sunday', time: 'Closed' },
    ],

    // Replace this with your actual Google Maps Embed API key.
    // Keep the key restricted to your allowed website domains in Google Cloud.
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY || '',

    // Replace with your actual office address or business location.
    mapQuery: 'Delhi, India',

    socialLinks: {
        instagram: 'https://instagram.com/',
        facebook: 'https://facebook.com/',
        twitter: 'https://x.com/',
        linkedin: 'https://linkedin.com/',
    },
};

const encodeMapQuery = (query) => encodeURIComponent(query);

const ContactUs = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [status, setStatus] = useState({
        type: '',
        message: '',
    });

    const [submitting, setSubmitting] = useState(false);

    const mapUrl = CONTACT.googleMapsApiKey
        ? `https://www.google.com/maps/embed/v1/place?key=${CONTACT.googleMapsApiKey}&q=${encodeMapQuery(
            CONTACT.mapQuery
        )}`
        : `https://www.google.com/maps?q=${encodeMapQuery(
            CONTACT.mapQuery
        )}&output=embed`;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (
            !formData.fullName.trim() ||
            !formData.email.trim() ||
            !formData.message.trim()
        ) {
            setStatus({
                type: 'error',
                message: 'Please enter your name, email, and message.',
            });

            return;
        }

        try {
            setSubmitting(true);
            setStatus({ type: '', message: '' });

            /*
              Add your own backend endpoint here later.
      
              Example:
              await api.post('/support/contact', formData);
      
              For now, this confirms form submission in the UI.
            */

            await new Promise((resolve) => setTimeout(resolve, 700));

            setStatus({
                type: 'success',
                message:
                    'Thank you! Your message has been received. Our support team will contact you soon.',
            });

            setFormData({
                fullName: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            setStatus({
                type: 'error',
                message:
                    error.response?.data?.message ||
                    'Unable to send your message. Please try again later.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (

        <>
            <PageHeader
                eyebrow="contact support"
                title="Get in touch"
                description="Have questions or need assistance? Reach out to our support team."
            />
            <main className="min-h-screen bg-slate-50">


                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        <a
                            href={`tel:${CONTACT.phoneLink}`}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                        >
                            <div className="mb-4 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-600">
                                <Phone size={23} />
                            </div>

                            <p className="text-sm font-medium text-slate-500">Call Us</p>

                            <p className="mt-1 text-lg font-bold text-slate-900">
                                {CONTACT.phone}
                            </p>

                            <p className="mt-2 text-sm text-blue-600">
                                Tap to call support
                            </p>
                        </a>

                        <a
                            href={`mailto:${CONTACT.supportEmail}`}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
                        >
                            <div className="mb-4 inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                                <Mail size={23} />
                            </div>

                            <p className="text-sm font-medium text-slate-500">Email Us</p>

                            <p className="mt-1 break-all text-lg font-bold text-slate-900">
                                {CONTACT.supportEmail}
                            </p>

                            <p className="mt-2 text-sm text-emerald-600">
                                Send us your query
                            </p>
                        </a>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 inline-flex rounded-2xl bg-violet-50 p-3 text-violet-600">
                                <Clock3 size={23} />
                            </div>

                            <p className="text-sm font-medium text-slate-500">Working Hours</p>

                            <p className="mt-1 text-lg font-bold text-slate-900">
                                Mon – Sat
                            </p>

                            <p className="mt-2 text-sm text-violet-600">
                                9:00 AM – 6:00 PM
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 inline-flex rounded-2xl bg-orange-50 p-3 text-orange-600">
                                <MapPin size={23} />
                            </div>

                            <p className="text-sm font-medium text-slate-500">Our Location</p>

                            <p className="mt-1 text-lg font-bold text-slate-900">
                                Bokaro, Jharkhand
                            </p>

                            <p className="mt-2 text-sm text-orange-600">
                                India
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-14">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <div className="mb-4 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-600">
                                <MessageCircle size={24} />
                            </div>

                            <h2 className="text-2xl font-bold text-slate-900">
                                Send a Message
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Share your issue with complete details. For payment queries, do
                                not share OTP, PIN, passwords, or sensitive bank information.
                            </p>
                        </div>

                        {status.message && (
                            <div
                                className={`mb-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${status.type === 'success'
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                    : 'border-red-200 bg-red-50 text-red-700'
                                    }`}
                            >
                                <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                                <p>{status.message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="fullName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Full Name *
                                    </label>

                                    <input
                                        id="fullName"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Phone Number
                                    </label>

                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email Address *
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Subject
                                </label>

                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                >
                                    <option value="">Select a subject</option>
                                    <option value="account">Account issue</option>
                                    <option value="deposit">Deposit / Add Money</option>
                                    <option value="withdrawal">Withdrawal</option>
                                    <option value="investment">Investment</option>
                                    <option value="kyc">KYC verification</option>
                                    <option value="technical">Technical issue</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Message *
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    maxLength={1000}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Explain your issue clearly. Add transaction ID or UTR only if relevant."
                                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <p className="mt-2 text-right text-xs text-slate-400">
                                    {formData.message.length}/1000
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    <Send size={18} />
                                )}

                                {submitting ? 'Sending Message...' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                    <div className="space-y-8">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-200 px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                                        <MapPin size={21} />
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-slate-900">Visit Our Office</h2>
                                        <p className="mt-0.5 text-sm text-slate-500">
                                            {CONTACT.address}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <iframe
                                title={`${CONTACT.companyName} location map`}
                                src={mapUrl}
                                width="100%"
                                height="360"
                                className="block border-0"
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="strict-origin-when-cross-origin"
                            />
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                                    <Building2 size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-slate-900">Business Hours</h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Contact our team during the following hours.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 divide-y divide-slate-100">
                                {CONTACT.businessHours.map((item) => (
                                    <div
                                        key={item.day}
                                        className="flex items-center justify-between gap-4 py-3 text-sm"
                                    >
                                        <span className="font-medium text-slate-700">
                                            {item.day}
                                        </span>

                                        <span className="text-slate-500">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="font-bold text-slate-900">Follow Us</h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Follow {CONTACT.companyName} for announcements and updates.
                            </p>

                            <div className="mt-5 flex flex-wrap gap-3">
                                <a
                                    href={CONTACT.socialLinks.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram"
                                    className="rounded-xl bg-pink-50 p-3 text-pink-600 transition hover:bg-pink-100"
                                >
                                    <Instagram size={20} />
                                </a>

                                <a
                                    href={CONTACT.socialLinks.facebook}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Facebook"
                                    className="rounded-xl bg-blue-50 p-3 text-blue-600 transition hover:bg-blue-100"
                                >
                                    <Facebook size={20} />
                                </a>

                                <a
                                    href={CONTACT.socialLinks.twitter}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="X / Twitter"
                                    className="rounded-xl bg-slate-100 p-3 text-slate-700 transition hover:bg-slate-200"
                                >
                                    <Twitter size={20} />
                                </a>

                                <a
                                    href={CONTACT.socialLinks.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="rounded-xl bg-sky-50 p-3 text-sky-700 transition hover:bg-sky-100"
                                >
                                    <Linkedin size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

        </>
    );
};

export default ContactUs;