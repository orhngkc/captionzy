const Home = () => {
  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-4">Add Subtitles to Your Videos with Ease</h1>
        <p className="text-lg text-gray-400 mb-8">
          Our tool makes it simple to generate, edit, and embed subtitles for any video.
        </p>
        <a
          href="/onboarding"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Automatic Subtitle Generation</h3>
            <p className="text-gray-200">
              Upload your video, and our AI will automatically generate subtitles for you.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Multiple Language Support</h3>
            <p className="text-gray-200">
              Translate your subtitles into multiple languages to reach a wider audience.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Easy to Use Interface</h3>
            <p className="text-gray-200">
              Our intuitive editor makes it easy to edit and customize your subtitles.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
