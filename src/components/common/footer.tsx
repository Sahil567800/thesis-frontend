import { BookOpen, FileText, GraduationCap, Lightbulb, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer(){
    const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "/contact" },
  ];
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
    {
      icon: GraduationCap,
      title: "Dissertation Writing",
      description:
        "Receive comprehensive academic guidance to organize, develop and refine your dissertation with clarity and consistency.",
    },
    {
      icon: Newspaper,
      title: "Research Paper & Article",
      description:
        "Prepare well-organized research papers and academic articles with appropriate structure, citations and scholarly presentation.",
    },
  ];
    return(
        <>
          <footer className="bg-green-950 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/15">

            <div>
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap className="h-8 w-8 text-amber-300" />
                <span className="text-xl font-bold">
                  Atule<span className="text-amber-300">Writes</span>
                </span>
              </div>

              <p className="text-sm text-green-100 leading-relaxed">
                Supporting students through thoughtful academic guidance,
                research assistance and professional editing services.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-amber-300 mb-5">
                Quick Links
              </h3>
              <div className="space-y-3 text-sm text-green-100">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block hover:text-amber-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-amber-300 mb-5">
                Our Services
              </h3>
              <div className="space-y-3 text-sm text-green-100">
                {services.slice(0, 5).map((service) => (
                  <Link
                    key={service.title}
                    to="/services"
                    className="block hover:text-amber-300 transition-colors"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-amber-300 mb-5">
                Contact
              </h3>
              <div className="space-y-3 text-sm text-green-100">
                <p>info@yourcompany.com</p>
                <p>+91 XXXXX XXXXX</p>
                <p>India</p>
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-xs text-green-200">
            <p>© {new Date().getFullYear()} AtuleWrites All rights reserved.</p>
            <p>Built for better academic journeys.</p>
          </div>
        </div>
      </footer>
        </>
    )
}