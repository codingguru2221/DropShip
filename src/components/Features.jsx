const features = [
  {
    title: "Dropshipping",
    desc: "Launch your own store with zero inventory. Easy setup and global reach.",
    icon: "🚚",
  },
  {
    title: "eBooks",
    desc: "Access and sell a curated library of digital books for any niche.",
    icon: "📚",
  },
  {
    title: "Online Courses",
    desc: "Create, market, and sell courses with our intuitive platform.",
    icon: "🎓",
  },
  {
    title: "Services",
    desc: "Offer freelance or agency services with built-in tools for success.",
    icon: "💼",
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-indigo-700">{f.title}</h3>
              <p className="text-gray-600 text-center">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
