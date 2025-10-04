import { FileText, UserCheck, BadgeCheck, Bot, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    title: 'Employee Submits',
    description: 'Upload receipt, add amount and description',
    color: 'bg-blue-600',
  },
  {
    icon: UserCheck,
    title: 'Manager Reviews',
    description: 'Approve or reject with comments',
    color: 'bg-blue-600',
  },
  {
    icon: BadgeCheck,
    title: 'Finance Approves',
    description: 'Currency verified, policy checked',
    color: 'bg-blue-600',
  },
  {
    icon: Bot,
    title: 'Rule Engine',
    description: 'Auto-approval if conditions met',
    color: 'bg-blue-600',
  },
  {
    icon: BarChart3,
    title: 'Admin Overview',
    description: 'Dashboard with all company expenses',
    color: 'bg-green-600',
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Here's how ExpenseFlow works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A seamless, automated journey from expense submission to reimbursement.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-green-600 transform -translate-y-1/2 z-0"></div>

          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="text-white" size={36} />
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 group-hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-center mb-2">
                    <span className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="lg:hidden w-1 h-12 bg-blue-600 my-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
            <p className="text-lg text-blue-900 font-medium">
              ⚡ Average approval time: <span className="text-blue-600 font-bold">2.5 hours</span> (vs 5 days traditional)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
