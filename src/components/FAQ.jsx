import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "How does GrowthTroops work?",
      a: "We connect you with pre-vetted candidates quickly, usually within 48 hours.",
    },
    {
      q: "Is there a trial period?",
      a: "Yes, you can start with a risk-free trial to test the talent before hiring.",
    },
    {
      q: "Can I hire remotely?",
      a: "Absolutely, most of our professionals are remote-ready.",
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-10 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg shadow-sm"
            >
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50"
              >
                {item.q}
                <span>{open === idx ? "−" : "+"}</span>
              </button>
              {open === idx && (
                <div className="px-4 pb-4 text-gray-600">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
