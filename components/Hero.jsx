import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative px-6 py-16 text-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white -z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
          Make Your School AI-Ready
          <br />
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text">
            Without the Complexity
          </span>
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          A complete AI ecosystem designed for students, teachers, and school leaders.
          Built to integrate seamlessly into real classrooms.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-black text-white px-6 py-3 rounded-full"
          >
            Book a Demo
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="border border-gray-300 px-6 py-3 rounded-full"
          >
            See How It Works
          </motion.button>
        </div>
      </motion.div>

    </section>
  );
}