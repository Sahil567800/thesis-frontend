
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "PhD Research Scholar",
    initials: "PS",
    text: "The research guidance I received was excellent. The team helped me organize my thesis, improve my academic writing, and approach my research with confidence.",
  },
  {
    name: "Rahul Verma",
    role: "Master's Student",
    initials: "RV",
    text: "AtuleWrites made a difficult academic process much easier. Their feedback was detailed, professional, and genuinely helpful throughout my dissertation journey.",
  },
  {
    name: "Ananya Singh",
    role: "Research Student",
    initials: "AS",
    text: "I really appreciated the personalized support and attention to detail. The guidance helped me improve the clarity and structure of my research work.",
  },
  {
    name: "Arjun Mehta",
    role: "Postgraduate Student",
    initials: "AM",
    text: "The team was supportive and responsive. Their editing suggestions helped me make my academic work more polished and easier to understand.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-green-50/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-4 mb-5">
            What Our Students Say About Us
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed">
            Hear from students and researchers who have received academic
            guidance and support from AtuleWrites.
          </p>
        </motion.div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-5">
            {testimonials.map((item, index) => (
              <CarouselItem
                key={index}
                className="pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-white border border-green-100 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-green-900/5 transition-shadow flex flex-col"
                >
                  {/* Quote Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="bg-green-100 p-3 rounded-xl">
                      <Quote className="w-6 h-6 text-primary" />
                    </div>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <p className="text-gray-600 leading-relaxed flex-1">
                    "{item.text}"
                  </p>

                  {/* User Details */}
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                      {item.initials}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-10">
            <CarouselPrevious className="static translate-y-0 h-11 w-11 border-primary text-primary hover:bg-primary hover:text-white" />
            <CarouselNext className="static translate-y-0 h-11 w-11 border-primary text-primary hover:bg-primary hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
