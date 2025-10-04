import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Nair',
    role: 'HR Manager',
    company: 'InnoCorp',
    image: '👩‍💼',
    quote: 'ExpenseFlow cut our reimbursement time by 60%. Our team loves it! The approval workflow is so intuitive.',
    rating: 5,
  },
  {
    name: 'Arjun Mehta',
    role: 'CFO',
    company: 'BrightEdge',
    image: '👨‍💼',
    quote: 'The OCR and rule-based approval system is a lifesaver. We process 200+ expenses monthly with zero hassle.',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    role: 'Operations Lead',
    company: 'TechNova',
    image: '👩‍💻',
    quote: 'Finally, transparency in expense approvals! Everyone knows exactly where their claim stands in real-time.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            See why teams love ExpenseFlow
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of companies that have transformed their expense management.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-blue-600 font-medium">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-8 bg-gray-50 px-8 py-6 rounded-2xl border border-gray-200">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-700">500+</p>
              <p className="text-gray-600">Companies</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-700">10k+</p>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-700">99.8%</p>
              <p className="text-gray-600">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
