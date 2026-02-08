export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          <span className="block">About Eyesight</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
          Revolutionizing ocular disease detection with artificial intelligence
        </p>
      </div>

      <div className="mt-12 prose prose-lg dark:prose-invert max-w-none mx-auto">
        <p>
          Eyesight is an innovative platform that leverages advanced artificial intelligence to detect 
          various ocular diseases through fundus image analysis. Our mission is to make early diagnosis 
          of eye conditions more accessible and accurate.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Our Technology</h2>
        <p>
          Using deep learning algorithms trained on thousands of medical images, our AI can identify 
          signs of diabetic retinopathy, glaucoma, macular degeneration, and other serious eye conditions 
          with remarkable accuracy.
        </p>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Key Features</h3>
          <ul className="mt-4 space-y-2">
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="ml-3 text-gray-700 dark:text-gray-300">
                High accuracy detection of multiple eye diseases
              </p>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="ml-3 text-gray-700 dark:text-gray-300">
                Fast results in under 30 seconds
              </p>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="ml-3 text-gray-700 dark:text-gray-300">
                User-friendly interface designed for medical professionals
              </p>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="ml-3 text-gray-700 dark:text-gray-300">
                HIPAA-compliant data handling and storage
              </p>
            </li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8">Our Team</h2>
        <p>
          We are a diverse group of ophthalmologists, data scientists, and software engineers dedicated 
          to improving eye care worldwide through technology. Our team combines deep medical expertise 
          with cutting-edge technical skills to deliver the best possible solution.
        </p>

        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-800 dark:text-blue-200">Research Collaboration</h3>
          <p className="mt-2 text-blue-700 dark:text-blue-300">
            Eyesight collaborates with leading medical institutions and research organizations to 
            continuously improve our algorithms and contribute to the broader scientific community.
          </p>
        </div>
      </div>
    </div>
  );
}