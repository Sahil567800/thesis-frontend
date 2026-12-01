import { useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowRight,
    BookOpen,
    BookMarked,
    ChevronDown,
    ClipboardList,
    Download,
    FileText,
    GraduationCap,
    Quote,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import CTA from "../components/common/CTA";

const guides = [
    {
        title: "Thesis Writing",
        description: "Understand the structure of an academic thesis.",
        icon: BookOpen,
        content: [
            "Define your research topic and objectives.",
            "Organize your literature review.",
            "Explain your research methodology.",
            "Present your findings and conclusions.",
            "Follow your university's formatting guidelines.",
        ],
    },
    {
        title: "Research Methodology",
        description: "Explore research design and data collection.",
        icon: BookMarked,
        content: [
            "Define the research problem.",
            "Choose a qualitative or quantitative approach.",
            "Select an appropriate sampling method.",
            "Collect and analyse data.",
            "Discuss limitations and findings.",
        ],
    },
    {
        title: "Citation & Referencing",
        description: "Learn the basics of academic referencing.",
        icon: Quote,
        content: [
            "Follow the required citation style.",
            "Record complete source details.",
            "Cite ideas and quotations in the text.",
            "Prepare a consistent reference list.",
            "Check every reference before submission.",
        ],
    },
];

const formats = [
    {
        title: "Thesis Format",
        description: "Basic thesis chapter outline.",
        icon: GraduationCap,
        filename: "thesis-format.txt",
        outline: `Title Page
Declaration
Acknowledgements
Abstract
Table of Contents

Chapter 1: Introduction
Chapter 2: Literature Review
Chapter 3: Research Methodology
Chapter 4: Results and Discussion
Chapter 5: Conclusion

References
Appendices`,
    },
    {
        title: "Research Proposal",
        description: "Outline for planning a research proposal.",
        icon: ClipboardList,
        filename: "research-proposal-format.txt",
        outline: `Title
Background of the Study
Problem Statement
Research Objectives
Research Questions
Literature Review
Research Methodology
Expected Outcomes
Timeline
References`,
    },
    {
        title: "Research Paper",
        description: "Sample research paper structure.",
        icon: FileText,
        filename: "research-paper-format.txt",
        outline: `Title
Abstract
Keywords
Introduction
Literature Review
Methodology
Results
Discussion
Conclusion
References`,
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

function downloadFormat(filename: string, outline: string) {
    const blob = new Blob([outline], {
        type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
}

export default function Resources() {
    const [activeGuide, setActiveGuide] = useState<string | null>(null);

    return (
        <main className="bg-white">

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="bg-linear-to-br from-green-50 via-white to-amber-50 px-5 py-20 text-center md:py-28"
            >
                <div className="mx-auto max-w-3xl">
                    <span className="font-semibold text-primary">
                        Academic Research Support
                    </span>

                    <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Research{" "}
                        <span className="text-primary">Resources</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-gray-600">
                        Explore practical writing guides, academic formats
                        and research resources to support your academic journey.
                    </p>

                    <Button className="mt-6" nativeButton={false}
                        render={<a href="#guides" />}>
                        Explore Resources
                        <ArrowRight className="ml-2 size-4" />
                    </Button>
                </div>
            </motion.section>

            {/* Research Guides */}
            <section
                id="guides"
                className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 text-center"
                >
                    <h2 className="text-3xl font-bold text-gray-900">
                        Research Guides
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Build your knowledge of academic research and writing.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid gap-6 md:grid-cols-3"
                >
                    {guides.map((guide) => {
                        const Icon = guide.icon;
                        const isOpen = activeGuide === guide.title;

                        return (
                            <motion.div
                                key={guide.title}
                                variants={cardVariants}
                                transition={{ duration: 0.5 }}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full border-green-100 shadow-sm">
                                    <CardHeader>
                                        <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-green-50 text-primary">
                                            <Icon className="size-6" />
                                        </div>

                                        <CardTitle>{guide.title}</CardTitle>

                                        <CardDescription>
                                            {guide.description}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent>
                                        <Button
                                            variant="outline"
                                            aria-expanded={isOpen}
                                            onClick={() =>
                                                setActiveGuide(isOpen ? null : guide.title)
                                            }
                                        >
                                            {isOpen ? "Hide Guide" : "View Guide"}
                                            <ChevronDown
                                                className={`ml-2 size-4 transition-transform ${isOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </Button>

                                        {isOpen && (
                                            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-600">
                                                {guide.content.map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>

            {/* Sample Formats */}
            <section className="bg-green-50/60 px-5 py-16">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 text-center"
                    >
                        <h2 className="text-3xl font-bold text-gray-900">
                            Sample Formats
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Download basic outlines to help organize your research.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="grid gap-6 md:grid-cols-3"
                    >
                        {formats.map((format) => {
                            const Icon = format.icon;

                            return (
                                <motion.div
                                    key={format.title}
                                    variants={cardVariants}
                                    transition={{ duration: 0.5 }}
                                    whileHover={{ y: -5 }}
                                >
                                    <Card className="h-full border-green-100 shadow-sm">
                                        <CardHeader>
                                            <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                                <Icon className="size-6" />
                                            </div>

                                            <CardTitle>{format.title}</CardTitle>

                                            <CardDescription>
                                                {format.description}
                                            </CardDescription>
                                        </CardHeader>

                                        <CardContent>
                                            <Button
                                                variant="outline"
                                                onClick={() =>
                                                    downloadFormat(
                                                        format.filename,
                                                        format.outline
                                                    )
                                                }
                                            >
                                                <Download className="mr-2 size-4" />
                                                Download Sample
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        These are basic outlines. Always follow your university's
                        specific formatting requirements.
                    </p>
                </div>
            </section>

            {/* Contact CTA */}
           <CTA></CTA>
        </main>
    );
}
