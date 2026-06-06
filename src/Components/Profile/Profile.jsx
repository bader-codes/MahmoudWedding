import { motion } from "motion/react";
export default function Profile() {
    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false }} className="w-full sm:w-[80%] md:w-full mx-auto border border-neutral-200 rounded-2xl p-4 text-center">
            <img
                className="w-full bg-blue-500 object-cover rounded-2xl"
                src="/Wedding.jpg"
                alt=""
            />
        </motion.div>
    )
}