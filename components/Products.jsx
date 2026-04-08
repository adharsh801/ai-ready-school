import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const products = [
  { name: "Cypher", desc: "AI learning assistant for students" },
  { name: "Morpheus", desc: "AI teaching support for educators" },
  { name: "Zion", desc: "AI tools for schools" },
  { name: "NEO", desc: "Innovation lab for future learning" },
  { name: "Matrix", desc: "AI infrastructure for institutions" },
];

export default function Products() {
  return (
    <section className="py-16 px-6 bg-gray-50">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-semibold">
          One Platform. Five Powerful AI Systems.
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Everything your school needs to adopt AI — without complexity.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
        {products.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <ProductCard name={p.name} desc={p.desc} />
          </motion.div>
        ))}
      </div>

    </section>
  );
}