import { FaHeart } from "react-icons/fa6";
import { motion } from "motion/react";

export default function Wedding() {
    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false }}
            className="w-full sm:w-[80%] md:w-full mx-auto rounded-2xl text-center"
        >
            <div className="py-5 px-3">
                <h2 className="text-6xl mb-3 font-bold flex flex-col md:flex-row justify-center items-center gap-2 bg-linear-to-r from-pink-500 via-red-500 to-fuchsia-500 text-transparent bg-clip-text">
                    <span>Mahmoud</span>

                    <FaHeart size={50} className="text-red-500" />

                    <span>Radwa</span>
                </h2>

                <div className="flex items-center justify-center p-4">
                    <img src="/ring-2.png" className="w-17" alt="wedding ring" />
                    <p className="text-xl text-yellow-500">THE WEDDING</p>
                    <img src="/ring-2.png" className="w-17" alt="wedding ring" />
                </div>
            </div>
        </motion.div >
    )
}