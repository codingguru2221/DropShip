export default function Products() {
  return (
    <section className="py-20 bg-gray-50 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-6 text-indigo-700">Our Products</h1>
        <p className="text-lg text-gray-600 mb-8">Explore our range of digital products, eBooks, and more. (Sample content)</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">🚚</div>
            <h2 className="font-semibold text-lg mb-2">Dropshipping Store</h2>
            <p className="text-gray-500">Start your own online store with ease.</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">📚</div>
            <h2 className="font-semibold text-lg mb-2">eBooks</h2>
            <p className="text-gray-500">Access a curated library of digital books.</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">🎓</div>
            <h2 className="font-semibold text-lg mb-2">Online Courses</h2>
            <p className="text-gray-500">Learn and grow with our expert-led courses.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
