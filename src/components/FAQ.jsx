import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What types of properties do you sell?',
      answer: 'We specialize in residential, commercial, and luxury properties, offering a wide range of options to suit every buyer\'s needs and preferences. We connect you with trusted lenders offering competitive mortgage options and financial advice. We arrange private showings for you to visit and evaluate properties before making a decision. Properties range across different price points, catering to various budgets and investment goals.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'How do I know if a property is a good investment?',
      answer: 'We provide data-driven property analytics, market trend reports, and expert investment advisory to help you make informed decisions. Our team evaluates property valuation, rental yield potential, capital appreciation forecasts, and market conditions to identify high-potential investment areas.',
      image: null
    },
    {
      question: 'Do I need to hire a real estate agent?',
      answer: 'While not required, working with a real estate agent provides significant advantages. Our agents offer market expertise, negotiation skills, and access to exclusive listings that can save you time and money in your property search.',
      image: null
    },
    {
      question: "What's the process for buying a property?",
      answer: 'The process is streamlined through our platform: Browse or get AI-matched with properties, connect with our investment advisors, arrange virtual or physical property viewings, receive full legal and compliance support, and complete the transaction with our facilitation team.',
      image: null
    },
    {
      question: 'Can I tour a property before purchasing?',
      answer: 'Yes! We arrange both virtual and physical property tours. Our platform supports 360° virtual walkthroughs, and we coordinate in-person showings with our local partners across all markets we serve.',
      image: null
    }
  ];

  return (
    <div className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 leading-tight max-w-md">
            Frequently asked questions
          </h2>
          <p className="text-zinc-500 text-lg font-medium leading-relaxed max-w-lg">
            Our experts guide you in making informed investment decisions based on market insights. We offer residential, commercial, and luxury properties tailored to different preferences and budgets.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index 
                  ? 'border-zinc-200 bg-white shadow-sm' 
                  : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left cursor-pointer"
              >
                <span className="font-bold text-lg text-zinc-900 pr-4">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 overflow-hidden ${openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-6 flex gap-6 items-start">
                  <p className="text-zinc-500 leading-relaxed font-medium flex-1">{faq.answer}</p>
                  {faq.image && (
                    <img 
                      src={faq.image} 
                      alt="Property" 
                      className="w-40 h-28 rounded-xl object-cover shrink-0 hidden md:block"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
