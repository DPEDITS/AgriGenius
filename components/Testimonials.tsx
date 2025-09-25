
import React from 'react';
import type { Testimonial } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../contexts/LanguageContext';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col items-center text-center h-full transition-transform duration-300 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale3d(1.05,1.05,1.05)]">
    <img src={testimonial.avatar} alt={testimonial.name} className="w-24 h-24 rounded-full mb-4 border-4 border-brand-yellow" />
    <p className="text-gray-300 italic mb-6 flex-grow">"{testimonial.quote}"</p>
    <div>
      <h4 className="font-bold text-lg text-white">{testimonial.name}</h4>
      <p className="text-brand-yellow">{testimonial.role}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const { t } = useLanguage();

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">{t.testimonials.title}</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.testimonials.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.testimonials.testimonialData.map((testimonial: Testimonial, index: number) => (
            <div key={testimonial.name} className={`transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${200 + index * 150}ms`}}>
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;