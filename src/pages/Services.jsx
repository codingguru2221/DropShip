export default function Services() {
  return (
    <section className="py-20 bg-white min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-6 text-indigo-700">Our Services</h1>
        <p className="text-lg text-gray-600 mb-8">We offer a variety of services to help you succeed online. (Sample content)</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">💼</div>
            <h2 className="font-semibold text-lg mb-2">Business Consulting</h2>
            <p className="text-gray-500">Expert advice to grow your online business.</p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-2">🛠️</div>
            <h2 className="font-semibold text-lg mb-2">Technical Support</h2>
            <p className="text-gray-500">24/7 support for your digital products and services.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
