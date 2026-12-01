import { Mail, MapPin, Phone } from "lucide-react";
import FAQ from "../components/common/FAQ";
import Banner from "../components/common/banner";
import GoogleMap from "../components/common/map";
import { motion } from 'framer-motion'
import { useRef, useState } from "react";
import type { SubmitEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, Send } from "lucide-react";
export default function Contact() {
    const infoCards = [
        { icon: MapPin, heading: 'Location', para: 'Near Scindia statue, Satabdipuram, Gwalior, Madhya Pradesh' },
        { icon: Mail, heading: 'E-Mail', para: 'atul@gmail.comm' },
        { icon: Phone, heading: 'Phone', para: '+919882273966' },
    ]
    const formRef = useRef<HTMLFormElement>(null)
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<{
        type: 'success' | 'error',
        message: string
    } | null>(null)
    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!formRef.current || loading) return
        setLoading(true);
        setStatus(null);

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current, {
                publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            }
            )
            setStatus({
                type: 'success',
                message: "Your enquiry has been sent successfully!",
            })
        }
        catch {
            setStatus({
                type: "error",
                message: "Unable to send your enquiry. Please try again.",
            });
        } finally {
            setLoading(false);
        }

    }
    const inputStyle =
        "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-primary";

    return <>
        <Banner heading='Contact Us' sub="Let's Connect and Bring Your " highlight="Thesis to Life!" para='We offer comprehensive research and academic support services designed to help students, scholars, and researchers achieve excellence in their work' btn='About Us'></Banner>
        <section className="py-24">
            <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16  mx-auto max-w-7xl">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    whileHover={{ y: -5 }}
                    className="w-full"
                >
                    <div className="relative group">
                        {/* Glow backdrop: primary instead of teal */}
                        <div className="absolute -inset-1 bg-linear-to-r from-primary/50 to-primary/30 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>

                        <div className="relative bg-white  rounded-2xl overflow-hidden border border-secondary :border-secondary shadow-xl">
                            <GoogleMap />

                            {/* Bottom overlay: primary instead of teal */}
                            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-primary to-transparent p-6">
                                <div className="flex items-center gap-2 text-white">
                                    {/* Icon color: primary-300 instead of teal-300 */}
                                    <MapPin className="w-5 h-5 text-primary-300" />
                                    <span className="font-medium">Visit us at Satabipuram</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="w-full">
                    <h1 className="text-primary text-4xl tracking-tight font-bold ho">Atule<span className="text-yellow-400">Writes</span></h1>
                    <p className="my-4 text-secondary-foreground">We are located at Satabdipuram, Gwalior, providing dedicated thesis guidance and academic support to students. Whether you want to learn more about our services, discuss your research requirements, or need assistance with your thesis, feel free to visit us or get in touch. Our team is always happy to help you move forward with confidence on your academic journey.</p>
                    {infoCards.map((card, index) => {
                        const Icon = card.icon
                        return <div key={index} className="my-2 shadow-lg flex p-8 gap-7 items-center rounded-2xl hover:shadow-xl transition-shadow">
                            <div className="bg-secondary p-2 rounded-lg"><Icon className="text-primary size-5"></Icon></div>
                            <div className="">
                                <p className="text-primary text-sm font-bold">{card.heading}</p>
                                <p className="text-sm">{card.para}</p>
                            </div>
                        </div>
                    })}

                </motion.div>
            </div>
        </section>
        <FAQ></FAQ>
        <section id="contact-form" className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="bg-primary rounded-3xl px-6 py-12 lg:px-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-8">
                            <Send className="h-12 w-12 text-amber-300 mx-auto mb-4" />

                            <h2 className="text-3xl sm:text-4xl font-bold text-white">
                                Discuss Your Research Requirements
                            </h2>

                            <p className="text-green-100 mt-3">
                                Fill out the form and our team will get back to you.
                            </p>
                        </div>

                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="bg-white rounded-2xl p-6 sm:p-8 space-y-5"
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                                    Phone Number
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-sm font-semibold mb-2">
                                    Service Required
                                </label>
                                <select
                                    id="service"
                                    name="service"
                                    className={inputStyle}
                                    defaultValue=""
                                    required
                                >
                                    <option value="" disabled>Select a service</option>
                                    <option value="Research Topic Selection">Research Topic Selection</option>
                                    <option value="Research Proposal">Research Proposal</option>
                                    <option value="Thesis Guidance">Thesis Guidance</option>
                                    <option value="Dissertation Guidance">Dissertation Guidance</option>
                                    <option value="Research Paper">Research Paper</option>
                                    <option value="Review Paper">Review Paper</option>
                                    <option value="Data Analysis">Data Analysis</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="deadline" className="block text-sm font-semibold mb-2">
                                    Expected Deadline
                                </label>
                                <input
                                    id="deadline"
                                    name="deadline"
                                    type="date"
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                                    Your Requirements
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    placeholder="Tell us about your research requirements"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 rounded-lg bg-amber-400 text-green-950 font-semibold px-6 py-3 hover:bg-amber-300 disabled:opacity-60"
                            >
                                {loading ? "Sending..." : "Send Enquiry"}
                                {!loading && <ArrowRight className="h-4 w-4" />}
                            </button>

                            {status && (
                                <p
                                    role="status"
                                    className={
                                        status.type === "success"
                                            ? "text-green-700 text-sm"
                                            : "text-red-600 text-sm"
                                    }
                                >
                                    {status.message}
                                </p>
                            )}




                        </form>
                    </div>
                </div>
            </div>
        </section>
    </>
}