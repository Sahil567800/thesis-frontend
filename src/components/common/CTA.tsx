import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { ArrowRight, GraduationCap } from "lucide-react";
import { motion } from "framer-motion"
export default function CTA() {
  return <>
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary rounded-3xl px-7 py-16 lg:px-16 text-center relative overflow-hidden">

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
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-amber-400 text-green-950 hover:bg-amber-300 h-12 px-8"
                >
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Button

                size="lg"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-primary h-12 px-8"
              >
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  </>
}