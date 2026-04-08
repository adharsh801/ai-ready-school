export default function ProductCard({ name, desc }) {
  return (
    <div className="p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-gray-500 mt-2 text-sm">{desc}</p>
    </div>
  );
}