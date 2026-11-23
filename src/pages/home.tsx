
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import bannerImg from '/images/banner/thesis-banner.jpg'
import aboutImg from '/images/about/thesis-about.avif'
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
  // ClipboardCheck,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Users,
  Award,
  Lightbulb,
  // PenLine,
  BookMarked,
  // MessageSquareText,
  Building2,
  Presentation,
} from "lucide-react";
import Testimonials from "../components/common/testimonial";
import FAQ from "../components/common/FAQ";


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

      <section className="relative flex min-h-170 items-center overflow-hidden bg-green-950">

        {/* Background image */}
        <img
          src={bannerImg}
          alt="Student working on academic research"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-green-950/95 via-green-950/80 to-green-950/35" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-white/10 px-4 py-2 text-sm text-yellow-300 backdrop-blur-md"
            >
              <BookOpen size={16} />
              Your Academic Success Starts Here
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Turn Your Research
              <span className="block text-yellow-400">
                Into Excellence.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-w-2xl text-base leading-8 text-green-50/85 sm:text-lg"
            >
              Get expert academic guidance for your thesis, dissertation,
              research proposal, and literature review. We help you approach
              every academic milestone with clarity and confidence.
            </motion.p>

            {/* Features */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90">
              {[
                "Expert Research Guidance",
                "Structured Academic Support",
                "Quality-Focused Editing",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-yellow-400" />
                  {item}
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-lg bg-yellow-400 px-7 py-4 font-semibold text-green-950 transition-all hover:bg-yellow-300 hover:shadow-lg"
              >
                Explore Our Services
                <ArrowRight size={19} />
              </Link>


            </motion.div>

          </div>
        </div>

        {/* Bottom decorative accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-green-700 via-yellow-400 to-green-700" />

      </section>



      {/* ABOUT US SECTION */}
      <section
        id="about"
        className="relative pt-20 pb-24 lg:pt-28 lg:pb-32 overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-linear-to-br from-green-50 via-white to-amber-50/50" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-green-100/50 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 text-primary px-4 py-2 text-sm font-medium mb-7">
                <Building2 className="h-4 w-4" />
                About AtuleWrites
              </div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.12] mb-7">
                Empowering Academic
                <span className="text-primary"> Excellence </span>
                Through Expert Guidance.
              </h2>

              {/* Description */}
              <p className="text-lg text-muted-foreground leading-relaxed mb-9">
                AtuleWrites has over 6 years of experience supporting students,
                researchers and scholars in their academic journeys. We provide
                personalized research guidance, thesis and dissertation support,
                and professional editing services, helping individuals achieve
                their academic goals with confidence, clarity and quality.
              </p>

              {/* Experience and stats */}
              <div className="grid grid-cols-2 gap-5 mb-9">
                <div className="bg-white border border-green-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="text-2xl font-bold text-primary">6+</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Years of Experience
                  </p>
                </div>

                <div className="bg-white border border-green-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="text-2xl font-bold text-primary">
                    Expert
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Academic Guidance
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 h-12 px-7"
                 
                >
                  <a href="#contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 border-primary text-primary hover:bg-green-50"
              
                >
                  <a href="#services">Our Services</a>
                </Button>
              </div>
            </motion.div>

            {/* RIGHT VISUAL */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src={aboutImg}
                  alt="Academic research and professional workspace"
                  className="w-full h-[420px] lg:h-[540px] object-cover"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-green-950/80 via-transparent to-transparent" />

                {/* Image Content */}
                <div className="absolute bottom-0 left-0 p-7 lg:p-10">
                  <span className="text-amber-300 text-sm font-semibold uppercase tracking-widest">
                    AtuleWrites
                  </span>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mt-3">
                    Six Years of Supporting Academic Journeys
                  </h3>

                  <p className="text-green-50/90 mt-3 text-sm max-w-md">
                    Dedicated to making academic research more structured,
                    accessible and meaningful.
                  </p>
                </div>
              </div>

              {/* Floating Experience Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-5 -left-5 bg-white shadow-xl border border-green-100 rounded-xl p-4 hidden sm:flex items-center gap-3"
              >
                <div className="bg-amber-100 p-2 rounded-lg">
                  <Award className="h-6 w-6 text-yellow-700" />
                </div>

                <div>
                  <p className="text-sm font-semibold">6+ Years</p>
                  <p className="text-xs text-muted-foreground">
                    Academic Experience
                  </p>
                </div>
              </motion.div>

              {/* Floating Quality Card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -top-5 -right-5 bg-white shadow-xl border border-green-100 rounded-xl p-4 hidden sm:flex items-center gap-3"
              >
                <ShieldCheck className="h-7 w-7 text-primary" />

                <div>
                  <p className="text-sm font-semibold">Quality Focused</p>
                  <p className="text-xs text-muted-foreground">
                    Responsible Research
                  </p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>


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
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />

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


      {/* TESTIMONIAL PLACEHOLDER */}
      {/* <section className="py-20 bg-green-50/60">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <Quote className="h-12 w-12 text-gold mx-auto mb-6" />

          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Student Experiences
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-5">
            Your Academic Journey Matters
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Every research journey is different. Our goal is to make the
            process more understandable, organized and manageable through
            personalized academic guidance.
          </p>

          <p className="text-sm text-muted-foreground mt-6">
            Genuine student testimonials can be added here as your company
            collects verified feedback.
          </p>
        </div>
      </section> */}
      <Testimonials></Testimonials>
      <FAQ></FAQ>
      {/* CTA */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="bg-primary rounded-3xl px-7 py-16 lg:px-16 text-center relative overflow-hidden">

            <div className="absolute top-0 left-0 w-64 h-64 bg-green-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />

            <div className="relative max-w-3xl mx-auto">
              <GraduationCap className="h-14 w-14 text-amber-300 mx-auto mb-6" />

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Take the Next Step in Your Research?
              </h2>

              <p className="text-green-100 text-lg mb-9">
                Share your academic requirements with us and discover
                how personalized research guidance can help you move forward.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button

                  size="lg"
                  className="bg-amber-400 text-green-950 hover:bg-amber-300 h-12 px-8"
                >
                  <a href="mailto:info@yourcompany.com">
                    Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button

                  size="lg"
                  variant="outline"
                  className="border-white text-white bg-transparent hover:bg-white hover:text-primary h-12 px-8"
                >
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>



    </div>
  );
}
