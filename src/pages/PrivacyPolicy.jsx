import { Link } from "react-router-dom";
import {
    BUSINESS,
    telHref,
    displayPhone,
    fullAddress,
} from "../data/business";


const metaPixelActive = Boolean(import.meta.env.VITE_META_PIXEL_ID);


function PolicySection({ id, title, children }) {
    return (
        <section id={id} className="scroll-mt-32">
            <h2 className="text-xl font-extrabold text-brand-navy sm:text-2xl">
                {title}
            </h2>


            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                {children}
            </div>
        </section>
    );
}


const listClass = "list-disc space-y-2 pl-5";


const externalLinkClass =
    "font-semibold text-brand-orange underline underline-offset-4 hover:text-brand-navy";


export default function PrivacyPolicy() {
    return (
        <main className="bg-brand-cream">
            <section className="bg-brand-navy py-14 text-white sm:py-20">
                <div className="container-page">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                        {BUSINESS.name}
                    </p>


                    <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
                        Privacy Policy
                    </h1>


                    <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                        This policy explains how {BUSINESS.name} collects, uses and
                        shares information when you visit our website, contact us or
                        request a cab booking.
                    </p>


                    <p className="mt-5 text-sm text-slate-400">
                        Last updated: 4 December 2026
                    </p>
                </div>
            </section>


            <div className="container-page py-10 sm:py-16">
                <article className="mx-auto max-w-4xl space-y-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:space-y-12 sm:p-10">
                    <PolicySection id="about" title="1. About this policy">
                        <p>
                            This Privacy Policy applies to information handled through
                            limocabservice.com in connection with {BUSINESS.name}{" "}
                            enquiries, bookings and related communications.
                        </p>


                        <p>
                            For questions about this policy or the handling of your
                            information, contact us using the details at the end of
                            this page.
                        </p>
                    </PolicySection>


                    <PolicySection
                        id="information-collected"
                        title="2. Information we collect"
                    >
                        <p>
                            Depending on how you use our website and services, we may
                            collect:
                        </p>


                        <ul className={listClass}>
                            <li>
                                Contact information, such as your name, phone number
                                and email address.
                            </li>


                            <li>
                                Booking information, such as pickup and drop-off
                                locations, travel dates, travel times, vehicle
                                preferences and instructions you provide.
                            </li>


                            <li>
                                Enquiries, feedback, ratings and reviews you submit.
                            </li>


                            <li>
                                Technical and usage information, such as your IP
                                address, browser, device information, pages visited
                                and interactions with the website. Some of this
                                information may be processed by our hosting and
                                tracking providers.
                            </li>
                        </ul>


                        <p>
                            Please do not include passwords, payment-card details,
                            identity documents or other sensitive information in
                            booking instructions, review fields or general contact
                            messages.
                        </p>
                    </PolicySection>


                    <PolicySection id="use" title="3. How we use information">
                        <p>We use information as needed to:</p>


                        <ul className={listClass}>
                            <li>
                                Respond to enquiries and provide fare estimates.
                            </li>


                            <li>
                                Check availability, arrange journeys and manage bookings.
                            </li>


                            <li>
                                Communicate booking confirmations, updates and
                                service-related information.
                            </li>


                            <li>
                                Coordinate pickup and trip requirements with the
                                relevant driver or transport provider.
                            </li>


                            <li>
                                Receive feedback and display customer reviews.
                            </li>


                            <li>
                                Operate, maintain, secure and improve the website
                                and our services.
                            </li>


                            <li>
                                Measure website interactions and advertising
                                effectiveness through the tools described below.
                            </li>


                            <li>
                                Respond to legal obligations and address misuse,
                                disputes or security concerns.
                            </li>
                        </ul>
                    </PolicySection>


                    <PolicySection
                        id="sharing"
                        title="4. How information is shared"
                    >
                        <p>
                            Information may be shared with the following recipients
                            where relevant:
                        </p>


                        <ul className={listClass}>
                            <li>
                                Drivers or transport providers who need booking details
                                to arrange or complete your journey.
                            </li>


                            <li>
                                Service providers that support our website, hosting,
                                database, communications and other operational functions.
                            </li>


                            <li>
                                Google, in connection with our use of Google Ads
                                as described in the next section.
                            </li>


                            {metaPixelActive && (
                                <li>
                                    Meta, in connection with the Meta Pixel described
                                    in the next section.
                                </li>
                            )}


                            <li>
                                Authorities, professional advisers or other recipients
                                where necessary to comply with applicable law or
                                protect legal rights and safety.
                            </li>
                        </ul>


                        <p>
                            These providers may process information on systems located
                            outside your state or country, subject to applicable
                            requirements.
                        </p>
                    </PolicySection>


                    <PolicySection
                        id="cookies"
                        title={
                            metaPixelActive
                                ? "5. Cookies, advertising and Meta Pixel"
                                : "5. Cookies and advertising"
                        }
                    >
                        <p>
                            We advertise our services through Google Ads. When you
                            click one of our ads, an identifier may be added to the
                            page address so that Google can measure the performance
                            of the ad. Google may use cookies and similar technologies
                            for this purpose, subject to Google&apos;s own policies and
                            your settings.
                        </p>


                        <p>
                            <a
                                href="https://policies.google.com/technologies/ads"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={externalLinkClass}
                            >
                                How Google uses information from sites that use its
                                services
                            </a>
                        </p>


                        {metaPixelActive && (
                            <>
                                <p>
                                    We use Meta Pixel on this website. Meta Pixel and
                                    similar technologies can allow Meta to collect or
                                    receive information about visits and interactions,
                                    including technical information, cookie identifiers
                                    and page activity.
                                </p>


                                <p>
                                    Meta and other third parties may use information
                                    collected from this website and elsewhere on the
                                    internet to provide measurement services and to
                                    target and deliver advertising, subject to their
                                    policies and the choices available to you.
                                </p>


                                <p>
                                    The information shared depends on the tracking
                                    features enabled and the events configured on our
                                    website.
                                </p>


                                <p>
                                    You can learn more about Meta&apos;s practices and
                                    available controls through:
                                </p>


                                <ul className={listClass}>
                                    <li>
                                        <a
                                            href="https://www.facebook.com/privacy/policy/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={externalLinkClass}
                                        >
                                            Meta Privacy Policy
                                        </a>
                                    </li>


                                    <li>
                                        <a
                                            href="https://www.facebook.com/adpreferences/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={externalLinkClass}
                                        >
                                            Meta Ad Preferences
                                        </a>
                                    </li>


                                    <li>
                                        <a
                                            href="https://optout.aboutads.info/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={externalLinkClass}
                                        >
                                            Participating advertising companies&apos;
                                            opt-out tools
                                        </a>
                                    </li>
                                </ul>
                            </>
                        )}


                        <p>
                            You can also manage or delete cookies through your browser
                            settings. Blocking cookies may affect some website
                            functions. Cookie settings and advertising choices may
                            apply only to the browser or device where you make them,
                            and opting out of personalised advertising does not
                            necessarily stop all data collection or all advertisements.
                        </p>
                    </PolicySection>


                    <PolicySection id="reviews" title="6. Customer reviews">
                        <p>
                            If you submit a review, your display name, rating and
                            review text may appear publicly on our website.
                            Do not include private contact information or sensitive
                            details in your review.
                        </p>


                        <p>
                            Contact us if you have a privacy concern about a review
                            displayed on the website.
                        </p>
                    </PolicySection>


                    <PolicySection
                        id="retention"
                        title="7. How long information is kept"
                    >
                        <p>
                            We retain information as needed for the purposes described
                            in this policy, including managing bookings, providing
                            support, maintaining relevant records, resolving disputes
                            and meeting applicable legal obligations.
                        </p>


                        <p>
                            Retention depends on the type of information and the reason
                            it is held. Contact us if you would like information about
                            the retention of a particular booking or enquiry.
                        </p>
                    </PolicySection>


                    <PolicySection id="security" title="8. Security">
                        <p>
                            No website, internet transmission or electronic storage
                            system can be guaranteed completely secure. Please contact
                            us promptly if you believe information you provided through
                            this website has been misused.
                        </p>
                    </PolicySection>


                    <PolicySection
                        id="choices"
                        title="9. Your information and choices"
                    >
                        <p>
                            You can contact us to ask about the personal information
                            we hold about you, request a correction, request deletion
                            or raise a privacy concern. We will consider requests in
                            accordance with applicable law and any obligations to
                            retain relevant records.
                        </p>


                        <p>
                            We may need to verify your identity before acting on a
                            request. Please initially provide only the information
                            needed to identify the relevant booking or enquiry.
                        </p>


                        <p>
                            To manage advertising-related tracking, use the controls
                            described in the cookies and advertising section above.
                        </p>
                    </PolicySection>


                    <PolicySection
                        id="external-links"
                        title="10. Third-party websites"
                    >
                        <p>
                            Our website may contain links to third-party websites or
                            services. Their handling of information is governed by
                            their own privacy policies. Please review those policies
                            before submitting information to them.
                        </p>
                    </PolicySection>


                    <PolicySection id="updates" title="11. Policy updates">
                        <p>
                            We may update this policy when our services, technology or
                            information-handling practices change. The latest version
                            will be published on this page with an updated date.
                        </p>
                    </PolicySection>


                    <PolicySection id="contact" title="12. Contact us">
                        <p>
                            For privacy questions, requests or concerns, contact:
                        </p>


                        <address className="not-italic">
                            <p className="font-semibold text-brand-navy">
                                {BUSINESS.name}
                            </p>


                            <p>{fullAddress}, India</p>


                            <p className="break-words">
                                Email:{" "}
                                <a
                                    href={`mailto:${BUSINESS.email}`}
                                    className={externalLinkClass}
                                >
                                    {BUSINESS.email}
                                </a>
                            </p>


                            <p>
                                Phone:{" "}
                                <a
                                    href={telHref(BUSINESS.phonePrimary)}
                                    className={externalLinkClass}
                                >
                                    {displayPhone(BUSINESS.phonePrimary)}
                                </a>
                                {" / "}
                                <a
                                    href={telHref(BUSINESS.phoneSecondary)}
                                    className={externalLinkClass}
                                >
                                    {displayPhone(BUSINESS.phoneSecondary)}
                                </a>
                            </p>
                        </address>
                    </PolicySection>


                    <div className="border-t border-slate-100 pt-6">
                        <Link
                            to="/contact"
                            className="inline-flex rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                        >
                            Contact LimoCab
                        </Link>
                    </div>
                </article>
            </div>
        </main>
    );
}