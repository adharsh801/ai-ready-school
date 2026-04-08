import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-20 text-center bg-black text-white">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-semibold">
          Ready to Make Your School AI-Ready?
        </h2>

        <p className="mt-4 text-gray-300">
          Book a demo and see how it works in real classrooms.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-8 bg-white text-black px-6 py-3 rounded-full"
        >
          Book a Free Demo
        </motion.button>
      </motion.div>

    </section>
  );
}