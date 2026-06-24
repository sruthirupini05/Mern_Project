function Hero() {
  return (
    <div className="bg-[#F6F6F4] min-h-screen">
      <div className="flex flex-col justify-center items-center text-center px-4 py-20">
        <div className="mb-8">
          <span className="bg-white shadow-sm border border-gray-200 rounded-full px-5 py-2 text-sm font-semibold text-gray-600 flex items-center gap-2">
            ⚡ CREATE FOR FAST
          </span>
        </div>

        <h1 className="text-6xl font-bold text-[#013220] leading-tight max-w-4xl">
          One tool to <span className="underline decoration-yellow-300">manage</span>
          <br />
          contracts and your team
        </h1>

        <p className="text-gray-500 text-lg mt-8 max-w-3xl">
          Clause helps legal teams work faster, smarter and more efficiently,
          delivering the visibility and data-driven insights to mitigate risk
          and ensure compliance.
        </p>

        <div className="flex gap-6 mt-10">
          <button className="bg-[#014421] text-white px-10 py-4 rounded-2xl font-semibold shadow-md hover:bg-[#02572b] transition">
            Start for Free
          </button>

          <button className="bg-white px-10 py-4 rounded-2xl font-semibold shadow-md border border-gray-200 hover:bg-gray-50 transition">
            Get a Demo
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;