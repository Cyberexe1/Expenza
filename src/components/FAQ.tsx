import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Can we set our own approval rules?',
    answer: 'Yes! Admins can configure custom approval thresholds, specific approvers for different departments, and hybrid rules that combine percentage-based and role-based approvals. You have complete flexibility to match your company policies.',
  },
  {
    question: 'Does it work for multiple currencies?',
    answer: 'Absolutely. We use ExchangeRate API for live currency conversions. Expenses can be submitted in any currency, and the system automatically converts them to your base currency with real-time exchange rates.',
  },
  {
    question: 'Is OCR mandatory?',
    answer: "No, it's optional. You can still add receipts manually if you prefer. However, OCR significantly speeds up the submission process by automatically extracting amount, date, and vendor information from receipt images.",
  },
  {
    question: 'How long does it take to set up?',
    answer: 'Most companies are up and running in less than 5 minutes. Simply create an account, add your team members, configure your approval workflow, and you are ready to go. We provide guided setup and templates for common workflows.',
  },
  {
    question: 'What happens to our data if we cancel?',
    answer: 'You retain full ownership of your data. Before canceling, you can export all expense records, receipts, and analytics. We keep your data for 30 days after cancellation in case you change your mind, then permanently delete it.',
  },
  {
    question: 'Do you offer training for our team?',
    answer: 'Yes! All plans include comprehensive documentation and video tutorials. Pro and Enterprise plans also include live onboarding sessions and dedicated support to help your team get started quickly.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`text-blue-600 transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-blue-50 rounded-2xl border border-blue-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-4">Our team is here to help you get started.</p>
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
