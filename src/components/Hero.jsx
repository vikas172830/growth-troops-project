export default function Hero() {
  const handleClick = () => {
    alert("🚀 You clicked the Hero button!");
    // later → navigate or scroll to another section
  };

  return (
    <section
      id="home"
      className="relative bg-yellow-400 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 flex flex-col lg:flex-row items-center">
        {/* Left: Text */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Find the <span className="text-white">Right Talent</span> for Your
            Growth
          </h1>
          <p className="text-lg md:text-xl text-gray-800 max-w-xl mx-auto lg:mx-0">
            GrowthTroops helps startups and companies hire top-notch professionals faster than ever.
          </p>

          <div className="mt-6 flex justify-center lg:justify-start gap-4">
            <button
              onClick={handleClick}
              className="px-6 py-3 rounded-full font-semibold bg-black text-white hover:bg-gray-800 active:scale-[0.98] transition"
            >
              Start Hiring
            </button>
            <button
              onClick={() => alert("📞 Contact button clicked")}
              className="px-6 py-3 rounded-full font-semibold bg-white text-black border border-black hover:bg-gray-100 active:scale-[0.98] transition"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Image / Illustration */}
        <div className="flex-1 mt-12 lg:mt-0 flex justify-center">
          <img
            src="https://via.placeholder.com/500x400.png?text=Hero+Image"
            alt="Illustration"
            className="w-full max-w-md lg:max-w-lg rounded-xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
