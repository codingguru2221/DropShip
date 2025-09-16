const testimonials = [
  {
    name: "Alex J.",
    feedback:
      "Dropship made launching my store so easy! The features are top-notch and support is amazing.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Maria S.",
    feedback:
      "I published my first eBook and started earning in days. Highly recommend this platform!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Chris P.",
    feedback:
      "The online courses tools are intuitive and powerful. My students love the experience.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">What Our Users Say</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl shadow-lg p-8 w-full md:w-1/3 flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-20 h-20 rounded-full mb-4 border-4 border-indigo-300 shadow-md"
              />
              <p className="text-gray-700 italic mb-4">“{t.feedback}”</p>
              <span className="font-semibold text-indigo-700">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
