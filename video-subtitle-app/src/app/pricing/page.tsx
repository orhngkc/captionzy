const Pricing = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold text-center mb-12">Pricing Plans</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Free Tier */}
        <div className="bg-gray-800 p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Free</h2>
          <p className="text-5xl font-bold mb-6">$0</p>
          <ul className="text-left mb-6 space-y-2">
            <li>1 Video per month</li>
            <li>Automatic subtitles</li>
            <li>Limited language support</li>
          </ul>
          <a
            href="/onboarding"
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Get Started
          </a>
        </div>
        {/* Pro Tier */}
        <div className="bg-blue-600 p-8 rounded-lg text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Pro</h2>
          <p className="text-5xl font-bold mb-6">$15</p>
          <ul className="text-left mb-6 space-y-2">
            <li>10 Videos per month</li>
            <li>Automatic subtitles</li>
            <li>Full language support</li>
            <li>Priority support</li>
          </ul>
          <a
            href="/onboarding"
            className="bg-white hover:bg-gray-200 text-blue-600 font-bold py-2 px-4 rounded"
          >
            Get Started
          </a>
        </div>
        {/* Enterprise Tier */}
        <div className="bg-gray-800 p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Enterprise</h2>
          <p className="text-5xl font-bold mb-6">Contact Us</p>
          <ul className="text-left mb-6 space-y-2">
            <li>Unlimited Videos</li>
            <li>Automatic subtitles</li>
            <li>Full language support</li>
            <li>Dedicated support</li>
          </ul>
          <a
            href="/onboarding"
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
