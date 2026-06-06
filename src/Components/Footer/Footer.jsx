import { motion } from "motion/react"

export default function Footer() {
    return (
        <>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 2 }}
                viewport={{ once: false }}
                className="w-full sm:w-[80%] md:w-full mx-auto rounded-2xl border my-8 border-neutral-200 p-8 text-center"
            >

                <div className="mb-8 text-lg">
                    ⚡ We are waiting for you ⚡
                </div>

                <hr className="text-gray-200" />

                <h3 className="mt-5 text-2xl font-semibold text-gray-600">🔥 Save The Date 🔥</h3>
                <h4 className="text-lg my-3 text-gray-700">🌟See You There🌟</h4>
            </motion.div>

            <div className="w-full bg-gray-800 py-4 px-2 rounded-sm">
                <h2 className="text-gray-200 font-semibold text-center text-lg">
                    <a href="https://www.facebook.com/Sinbadr917" target="_blank">Developed by Bader Mohammed</a>
                </h2>
            </div>
        </>
    )
}