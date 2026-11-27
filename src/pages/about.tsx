import Testimonials from "../components/common/testimonial";
import Banner from "../components/common/banner";
import { motion } from "framer-motion"
import { ClipboardCheck, GraduationCap, MessageSquareText, PenLine } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import AboutSec from "../components/common/about";
import CTA from "../components/common/CTA";
export default function About() {
    const stagger = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.12 },
        },
    };
    const fadeInUp = {
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0 },
    };
    const steps = [
        {
            number: "01",
            title: "Share Your Requirements",
            description:
                "Tell us about your subject, research topic, university guidelines and academic requirements.",
            icon: MessageSquareText,
        },
        {
            number: "02",
            title: "Get a Research Plan",
            description:
                "We help you understand the scope, structure, milestones and approach for your research.",
            icon: ClipboardCheck,
        },
        {
            number: "03",
            title: "Work Through Your Research",
            description:
                "Receive structured guidance, feedback and editing support as you develop your work.",
            icon: PenLine,
        },
        {
            number: "04",
            title: "Review & Refine",
            description:
                "Review the final formatting, citations, language and presentation against your requirements.",
            icon: GraduationCap,
        },
    ];

    return <>
        <Banner heading='About us' sub="Driven by knowledge, focused on your " highlight="academic success." para='We are dedicated to supporting researchers, scholars, and students in turning their ideas into meaningful research. We believe every great discovery begins with an idea, and the right guidance can make that idea impactful.' btn="services"></Banner>
        <AboutSec></AboutSec>
        {/* PROCESS */}
        <section id="process" className="py-24">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                        How It Works
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-5">
                        Your Research Journey,
                        <span className="text-primary"> Made Simpler</span>
                    </h2>

                    <p className="text-muted-foreground text-lg">
                        A transparent and structured process designed around your
                        academic requirements.
                    </p>
                </div>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <motion.div key={step.number} variants={fadeInUp}>
                                <Card className="h-full relative overflow-hidden hover:shadow-lg transition-shadow">
                                    <CardContent className="p-7">
                                        <div className="flex items-center justify-between mb-7">
                                            <div className="bg-green-100 p-3 rounded-xl">
                                                <Icon className="h-7 w-7 text-primary" />
                                            </div>
                                            <span className="text-3xl font-bold text-amber-400/60">
                                                {step.number}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold mb-3">
                                            {step.title}
                                        </h3>

                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {step.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
        <Testimonials></Testimonials>
        <CTA></CTA>
    </>
}