import { useEffect, useState } from "react";
import { motion } from "motion/react";

const Item = ({ value, label }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="bg-[#f6efee] rounded-full px-6 py-3 min-w-20 text-center">
      <span className="text-3xl font-bold">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="text-xs tracking-[3px] uppercase">
      {label}
    </span>
  </div>
);

export default function Countdown() {
  const calculateTimeLeft = () => {
    const difference =
      new Date('2026-06-27').getTime() - new Date().getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false }} className="w-full sm:w-[80%] md:w-full mx-auto rounded-2xl border my-8 border-neutral-200 p-8 text-center">
      <h2 className="mb-8 font-semibold tracking-[6px] uppercase text-[#c79fa1]">
        Countdown To Our Big Day
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        <Item value={timeLeft.days} label="Days" />
        <Item value={timeLeft.hours} label="Hours" />
        <Item value={timeLeft.minutes} label="Minutes" />
      </div>

      <div className="mt-6 flex justify-center">
        <Item value={timeLeft.seconds} label="Seconds" />
      </div>
    </motion.div>
  );
}