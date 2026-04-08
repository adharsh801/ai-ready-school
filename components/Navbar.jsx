export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-lg font-semibold tracking-tight">
          AI Ready School
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-600">
          <a className="hover:text-black transition">Products</a>
          <a className="hover:text-black transition">Solutions</a>
          <a className="hover:text-black transition">Pricing</a>
          <a className="hover:text-black transition">About</a>
        </div>

        <button className="bg-black text-white px-5 py-2 rounded-full hover:scale-105 transition">
          Book Demo
        </button>
      </div>
    </nav>
  );
}