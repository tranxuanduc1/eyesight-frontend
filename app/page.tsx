import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          <span className="block">Welcome to</span>
          <span className="block text-accent mt-2">Eyesight</span>
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-gray-500 dark:text-gray-300">
          AI-powered tool for detecting eye diseases through fundus image analysis
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link 
            href="/analysis" 
            className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-accent hover:bg-emerald-600 md:py-4 md:text-lg md:px-10 transition-colors"
          >
            Get Started
          </Link>
          <Link 
            href="/about" 
            className="px-8 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 md:py-4 md:text-lg md:px-10 transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Advanced Analysis</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Our cutting-edge AI technology analyzes retinal images with high precision.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Fast Results</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Get diagnostic results in seconds, helping you make quick healthcare decisions.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Expert Accuracy</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Trained on thousands of medical cases to ensure reliable disease detection.
          </p>
        </div>
      </div>
    </div>
  );
}