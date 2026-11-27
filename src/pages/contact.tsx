import { Mail, MapPin, Phone } from "lucide-react";
import FAQ from "../components/common/FAQ";
import Banner from "../components/common/banner";
import GoogleMap from "../components/common/map";
import { motion } from 'framer-motion'
export default function Contact() {
    const infoCards = [
        { icon: MapPin, heading: 'Location', para: 'Near Scindia statue, Satabdipuram, Gwalior, Madhya Pradesh' },
        { icon: Mail, heading: 'E-Mail', para: 'atul@gmail.comm' },
        { icon: Phone, heading: 'Phone', para: '+919882273966' },
    ]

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
    </>
}