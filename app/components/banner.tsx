export default function Banner() {
  return (
    <div className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center gap-4">
        <h1 className="text-4xl md:text-5xl font-bold">Welcome to StarFruit</h1>
        <p className="text-lg md:text-xl text-blue-100 max-w-2xl">
          Discover amazing content and experiences tailored just for you
        </p>
        <button className="mt-4 px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
          Get Started
        </button>
      </div>
    </div>
  );
}
