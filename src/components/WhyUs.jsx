export default function WhyUs() {
  const points = [
    {
      title: "Fast Hiring",
      desc: "Get candidates matched within 48 hours.",
    },
    {
      title: "Vetted Talent",
      desc: "We ensure top 3% of professionals join your team.",
    },
    {
      title: "Affordable Pricing",
      desc: "Flexible plans that suit startups and enterprises.",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-12">
          Why Choose GrowthTroops?
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {points.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
