import { FaMobileAlt, FaPenFancy, FaBoxOpen } from 'react-icons/fa';

const steps = [
  {
    icon: FaMobileAlt,
    title: 'Choose Your Model',
    description: 'Select your phone brand and model from our extensive list covering all major brands.',
  },
  {
    icon: FaPenFancy,
    title: 'Enter Your Name',
    description: 'Tell us the name you want printed on your case. We\'ll craft it beautifully.',
  },
  {
    icon: FaBoxOpen,
    title: 'Get It Delivered',
    description: 'Your custom case is 3D printed and delivered to your doorstep across India.',
  },
];

function HowItWorks() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">How It Works</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Get your personalized mobile case in 3 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 bg-indigo-50 group-hover:bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors">
                <step.icon className="text-3xl text-primary group-hover:text-white transition-colors" />
              </div>
              <div className="text-primary font-bold text-sm mb-2">Step {index + 1}</div>
              <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
