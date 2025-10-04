import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 -z-10"></div>

      <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse delay-700">💰</div>
      <div className="absolute bottom-20 left-1/4 text-4xl opacity-10 animate-pulse delay-1000">💵</div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight text-gradient">
              Automate your company's expense approvals
              <span className="text-blue-700"> — from submission to reimbursement.</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Eliminate spreadsheets, automate approvals, and bring transparency to every expense claim.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-800 transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white/80">
                <span>Try Free Demo</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="border-2 border-blue-700 text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2 focus-visible:ring-2 focus-visible:ring-blue-500">
                <Play size={20} />
                <span>Watch Workflow Video</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white"></div>
                </div>
                <span className="text-sm text-gray-600">500+ companies trust us</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Expense Approval Flow</h3>
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">Live</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">E</div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Employee Submits</p>
                      <p className="text-sm text-gray-600">$450 - Client Dinner</p>
                    </div>
                    <ArrowRight className="text-blue-600" size={20} />
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">M</div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Manager Reviews</p>
                      <p className="text-sm text-gray-600">Approved ✓</p>
                    </div>
                    <ArrowRight className="text-blue-600" size={20} />
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-semibold">F</div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Finance Approves</p>
                      <p className="text-sm text-gray-600">Reimbursement initiated</p>                    </div>
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

