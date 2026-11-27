
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import whyImg from '/images/why/thesis-why.avif'
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Users,
  Lightbulb,
  BookMarked,
  Presentation,
} from "lucide-react";
import Testimonials from "../components/common/testimonial";
import FAQ from "../components/common/FAQ";
import Banner from "../components/common/banner";
import About from "../components/common/about";
import CTA from "../components/common/CTA";


const services = [
  {
    icon: Lightbulb,
    title: "Research Topic Selection",
    description:
      "Discover a relevant, innovative and research-worthy topic aligned with your academic interests and research goals.",
  },
  {
    icon: FileText,
    title: "Research Proposal",
    description:
      "Develop a well-structured research proposal with clear objectives, research questions, problem statements and scope.",
  },
  {
    icon: BookOpen,
    title: "Thesis Writing",
    description:
      "Get structured guidance throughout your thesis, from chapter organization and literature review to academic presentation.",
  },
]

const benefits = [
  "Personalized one-to-one academic guidance",
  "Research-based approach and credible sources",
  "Originality and proper citation practices",
  "Structured guidance throughout your project",
  "Clear communication and regular progress updates",
  "Support aligned with your university guidelines",
];

// const steps = [
//   {
//     number: "01",
//     title: "Share Your Requirements",
//     description:
//       "Tell us about your subject, research topic, university guidelines and academic requirements.",
//     icon: MessageSquareText,
//   },
//   {
//     number: "02",
//     title: "Get a Research Plan",
//     description:
//       "We help you understand the scope, structure, milestones and approach for your research.",
//     icon: ClipboardCheck,
//   },
//   {
//     number: "03",
//     title: "Work Through Your Research",
//     description:
//       "Receive structured guidance, feedback and editing support as you develop your work.",
//     icon: PenLine,
//   },
//   {
//     number: "04",
//     title: "Review & Refine",
//     description:
//       "Review the final formatting, citations, language and presentation against your requirements.",
//     icon: GraduationCap,
//   },
// ];

const stats = [
  { icon: Users, title: "Personalized", label: "One-to-one guidance" },
  { icon: BookOpen, title: "Research-led", label: "Academic approach" },
  { icon: ShieldCheck, title: "Originality", label: "Responsible research" },
  { icon: Clock, title: "Flexible", label: "Deadline-aware support" },
];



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

export default function Home() {


  return (
    <div className="min-h-screen bg-background overflow-hidden">

      <Banner heading="Your Academic Success Starts Here" sub=" Turn Your Research" highlight="Into Excellence" para=" Get expert academic guidance for your thesis, dissertation, research proposal, and literature review. We help you approach
              every academic milestone with clarity and confidence." btn="Explore Our Services"></Banner>


   
    <About></About>

      {/* TRUST INDICATORS */}
      <section className="py-12 bg-green-50/80 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="flex flex-col items-center text-center"
                >
                  <div className="bg-white shadow-sm p-3 rounded-xl mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              What We Offer
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-5">
              Complete Academic Research
              <span className="text-primary"> Support</span>
            </h2>

            <p className="text-muted-foreground text-lg">
              From your first research idea to the final review, get the
              academic guidance you need to move forward confidently.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={fadeInUp}>
                  <Card className="h-full group border-border hover:border-primary/40 hover:shadow-xl transition-all duration-300">
                    <CardHeader>
                      <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                        <Icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                      </div>

                      <CardTitle className="text-xl">
                        {service.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {service.description}
                      </CardDescription>

                      <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary mt-5 hover:text-yellow-700"
                      >
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}

          </motion.div>
        </div>
      </section>

      {/*  / WHY CHOOSE US */}
      <section id="about" className="py-24 bg-green-50/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">


            {/* LEFT IMAGE VISUAL */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={whyImg}
                  alt="Academic research and collaborative learning"
                  className="w-full h-[420px] lg:h-[520px] object-cover"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-linear-t from-green-950/80 via-transparent to-transparent" />

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 p-7 lg:p-10">
                  <span className="text-amber-300 text-sm font-semibold uppercase tracking-widest">
                    AtuleWrites
                  </span>

                  <h3 className="text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">
                    Every Great Research Project Begins With a Great Question.
                  </h3>

                  <p className="text-green-50 leading-relaxed max-w-md">
                    Learn. Research. Grow. Your academic journey,
                    supported at every step.
                  </p>
                </div>
              </div>

              {/* Floating Experience Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-5 -right-5 bg-white shadow-xl border border-green-100 rounded-xl p-4 hidden sm:flex items-center gap-3"
              >
                <div className="bg-amber-100 p-2 rounded-lg">
                  <BookMarked className="h-6 w-6 text-yellow-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Research Excellence</p>
                  <p className="text-xs text-muted-foreground">
                    Knowledge & Growth
                  </p>
                </div>
              </motion.div>
            </motion.div>


            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-primary font-semibold uppercase tracking-widest">
                Why Choose Us
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-6">
                More Than Just Academic Assistance
              </h2>

              <p className="text-muted-foreground leading-relaxed mb-8">
                We believe quality research comes from a clear understanding
                of the subject, strong research practices and continuous
                improvement. Our approach focuses on helping you build
                confidence in your academic work.
              </p>

              <div className="space-y-5">
                {benefits.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-0.5">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-foreground font-medium">{item}</p>
                  </div>
                ))}
              </div>

              <Button size='lg' className="mt-9 bg-primary w-45 hover:bg-primary/90">
                Talk to Our Team <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* PROCESS */}
      {/* <section id="process" className="py-24">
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
      </section> */}

      <section className="py-12 bg-green-50/80 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: "300+",
                label: "Thesis Completed",
                icon: GraduationCap,
              },
              {
                title: "180+",
                label: "Research Papers",
                icon: FileText,
              },
              {
                title: "120+",
                label: "Dissertations Completed",
                icon: BookOpen,
              },
              {
                title: "350+",
                label: "PPT Presentations",
                icon: Presentation,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  variants={fadeInUp}
                  className="flex flex-col items-center text-center"
                >
                  <div className="bg-white shadow-sm p-3 rounded-xl mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="font-bold text-2xl text-primary">
                    {item.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mt-1">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <Testimonials></Testimonials>
      <FAQ></FAQ>
      <CTA></CTA>


    </div>
  );
}
