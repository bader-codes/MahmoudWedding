import { FaLocationDot } from "react-icons/fa6";
import { motion } from "motion/react";

export default function Journey() {
    return (
        <div
            className="w-full sm:w-[80%] md:w-full flex flex-col items-center mx-auto rounded-2xl border my-8 border-neutral-200 p-5 text-center"
        >
            <a
                className="flex items-center my-5 justify-center rounded-md cursor-pointer py-2 px-4 gap-3 bg-linear-to-t from-sky-500 to-indigo-500"
                href="https://maps.app.goo.gl/sJXDbJG4bdqsep7F7"
                target="_blank"
            >
                <FaLocationDot size={20} className="text-white" />
                <span className="font-semibold text-white">view loction</span>
            </a>


            <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: false }}
                className="flex items-center justify-center"
            >
                <div className="max-w-md rounded-2xl border-x-2 mt-3 border-rose-500 bg-[#e2e2e285] px-4 py-8 text-center shadow-sm">
                    <h2 className="w-full mb-3 text-xl font-serif font-semibold leading-tight text-slate-800">
                        ✨Together, forever✨
                    </h2>

                    <div className="space-y-8 text-lg italic leading-relaxed text-slate-600">
                        <p>
                            <span className="block text-lg text-gray-500 text-center">
                                I chose you, not only for who you are,
                                <br className="hidden md:block"/>
                                but for who I become when I am with you.
                            </span>

                            <br />

                            <span className="block text-lg text-gray-500 text-center">
                                You are my comfort in difficult times,
                                <br className="hidden md:block"/>
                                my happiness in beautiful moments,
                                <br className="hidden md:block"/>
                                and my companion through life's journey.
                            </span>

                            <br />

                            <span className="block text-lg text-gray-500 text-center">
                                My wife,
                                my best friend,
                                my partner,
                                and my soulmate.
                            </span>
                        </p>
                    </div>

                </div>
            </motion.div>

        </div>
    )
}