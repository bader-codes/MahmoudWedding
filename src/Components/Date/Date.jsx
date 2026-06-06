import { FaCalendarAlt, FaStarOfLife } from "react-icons/fa";
import { motion } from "motion/react";

export default function Date() {
    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false }}
            className="w-full sm:w-[80%] md:w-full mx-auto rounded-2xl border my-8 border-neutral-200 p-8 text-center"
        >
            <p className="flex items-center justify-center gap-4">
                <FaCalendarAlt />
                SAVE THE DATE
            </p>

            <FaStarOfLife className="text-center text-amber-200 w-full my-4" />
            <div className="flex flex-col items-center justify-center">
                <p>SUN, JUNE 28</p>
                <span className="text-5xl">2026</span>
            </div>
            <FaStarOfLife className="text-center text-amber-200 w-full my-4" />

            <p className="w-full text-center">at 09:00 PM</p>
        </motion.div>
    )
}