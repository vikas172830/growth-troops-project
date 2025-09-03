export default function JobsSection() {
  const jobs = [
    { title: "Frontend Developer", location: "Remote", type: "Full-time" },
    { title: "Backend Engineer", location: "Bangalore", type: "Full-time" },
    { title: "UI/UX Designer", location: "Remote", type: "Contract" },
  ];

  return (
    <section id="roles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-10 text-center">
          Open Roles
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {jobs.map((job, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl border border-gray-200 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{job.location}</p>
              <p className="text-sm text-gray-600">{job.type}</p>
              <button
                onClick={() => alert(`📩 Apply clicked for ${job.title}`)}
                className="mt-4 inline-block px-4 py-2 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-500 active:scale-[0.97] transition"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
