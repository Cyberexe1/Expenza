import { Camera, Sparkles } from 'lucide-react';

export default function OCRHighlight() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900 to-blue-700 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-800 bg-opacity-50 px-4 py-2 rounded-full">
              <Sparkles size={20} className="text-yellow-300" />
              <span className="text-sm font-semibold">AI-Powered Technology</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Just Snap and Submit — OCR Handles the Rest 📸
            </h2>

            <p className="text-xl text-blue-100 leading-relaxed">
              No more manual entry. Upload a photo of your receipt and let our OCR engine auto-fill amount, date, and merchant name instantly.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold">Instant Data Extraction</p>
                  <p className="text-blue-200">Amount, date, vendor — all filled automatically</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold">High Accuracy</p>
                  <p className="text-blue-200">98%+ accuracy with machine learning</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold">Multi-Language Support</p>
                  <p className="text-blue-200">Works with receipts in any language</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-900 font-semibold">Receipt Upload</span>
                <Camera className="text-blue-600" size={24} />
              </div>

              <div className="bg-gray-100 rounded-xl p-4 mb-4 h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Camera className="text-blue-600" size={32} />
                  </div>
                  <p className="text-gray-600 font-medium">Snap a photo</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Amount</span>
                  <span className="text-gray-900 font-semibold bg-green-100 px-3 py-1 rounded">$124.50 ✓</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Date</span>
                  <span className="text-gray-900 font-semibold bg-green-100 px-3 py-1 rounded">Oct 4, 2025 ✓</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Vendor</span>
                  <span className="text-gray-900 font-semibold bg-green-100 px-3 py-1 rounded">Restaurant XYZ ✓</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-yellow-900 px-6 py-3 rounded-xl font-bold shadow-lg transform rotate-3">
              Save 5 min per expense!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
