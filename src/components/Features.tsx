import { Users, RefreshCw, Scale, DollarSign, Camera, Bell } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Role-Based Access',
    description: 'Separate dashboards for Admin, Manager, and Employee with tailored permissions.',
  },
  {
    icon: RefreshCw,
    title: 'Multi-Level Approvals',
    description: 'Configure custom approval chains from Manager to Finance to Director.',
  },
  {
    icon: Scale,
    title: 'Conditional Rules',
    description: '60% approval, CFO override, hybrid logic — build workflows that fit your business.',
  },
  {
    icon: DollarSign,
    title: 'Currency Conversion',
    description: 'Real-time multi-currency support using ExchangeRate API for global teams.',
  },
  {
    icon: Camera,
    title: 'OCR Receipt Scanning',
    description: 'Auto-read amount, date, and vendor name from receipts with AI-powered OCR.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Real-time alerts for new submissions, approvals, and rejections across all channels.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            All-in-one Expense Automation Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to streamline expense management, from submission to reimbursement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <feature.icon className="text-blue-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <div className="mt-4 flex items-center text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm">Learn more</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
