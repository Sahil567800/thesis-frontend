import { PhoneCallIcon } from "lucide-react"
import { motion } from "framer-motion"
export default function PhoneBtn() {
    return <motion.a
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        href="tel:+919882273966" className="fixed bottom-6 right-45 z-50 bg-gold hover:bg-yellow-300 text-white p-3 rounded-4xl transition-all duration-300 hover:scale-110 shadow-lg flex gap-3 justify-center items-center text-sm">
        <PhoneCallIcon className="size-4" ></PhoneCallIcon><span>Call us</span>
    </motion.a>
}
