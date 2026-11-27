import { Button } from "../ui/button";
import { ArrowRight, Award, Building2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion"
import aboutImg from '/images/about/thesis-about.avif'
import { Link } from "react-router-dom";
export default function About() {
  return <>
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
              <Link to='/contact'>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 h-12 px-7 flex">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to={'/services'}>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 border-primary text-primary hover:bg-green-50">
                  Our Services
                </Button>
              </Link>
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
                className="w-full h-105 lg:h-135 object-cover"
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
  </>
}