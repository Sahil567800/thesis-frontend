
import { motion } from "motion/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    question: "What thesis writing services do you offer?",
    answer:
      "We provide comprehensive academic support, including thesis writing assistance, research proposal development, literature reviews, data analysis, proofreading, editing, and formatting.",
  },
  {
    question: "Can you help me choose a thesis topic?",
    answer:
      "Absolutely! Our team can help you identify a relevant research topic based on your academic field, research interests, and university requirements.",
  },
  {
    question: "Do you provide plagiarism checking?",
    answer:
      "Yes, we offer plagiarism screening and originality checks to help you identify similarity issues and improve the quality of your academic work.",
  },
  {
    question: "How long does it take to complete a thesis?",
    answer:
      "The timeline depends on your topic, word count, research complexity, and requirements. We discuss the expected delivery timeline before starting a project.",
  },
  {
    question: "Can I request revisions to my thesis?",
    answer:
      "Yes! We offer revisions based on the agreed project scope and requirements to ensure the work aligns with your academic guidelines.",
  },
  {
    question: "Is my personal and research information confidential?",
    answer:
      "Yes, we respect your privacy. Your personal details, research materials, and project information are handled confidentially.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply contact our team with your research topic, academic requirements, deadline, and any university guidelines. We'll discuss the available support and next steps.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 px-5 md:px-10 lg:px-20 bg-slate-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-5"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">
            FAQs
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Frequently Asked
            <span className="text-primary"> Questions</span>
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-md">
            Have questions about our thesis support services?
            Find answers to common questions about research,
            editing, formatting, and academic guidance.
          </p>

          <div className="pt-4">
            <p className="text-slate-700 font-medium">
              Still have questions?
            </p>
            <a
              href="/contact"
              className="inline-block mt-2 text-primary font-semibold hover:underline"
            >
              Contact our team →
            </a>
          </div>
        </motion.div>

        {/* Right Accordion */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border-b border-slate-200 py-2"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-slate-800 hover:text-primary hover:no-underline transition-colors duration-300">
                    {faq.question}
                  </AccordionTrigger>

                  <AccordionContent className="text-slate-600 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;
