import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface AnimatedSectionProps {
  delay?: number;
  children?: React.ReactNode;
}

// MODIFIED: This component now animates when it scrolls into view.
const AnimatedSection = ({ children, delay = 0 }: AnimatedSectionProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true, // The animation will only happen once
    threshold: 0.1,    // Trigger when 10% of the component is visible
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const FloatingParticle = ({ delay = 0, size = 'w-2 h-2' }) => (
  <div
    className={`absolute ${size} bg-yellow-300/20 rounded-full animate-bounce`}
    style={{
      animationDelay: `${delay}s`,
      animationDuration: '3s',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`
    }}
  ></div>
);

const processSteps = [
  {
    title: "Diamond Seed Selection",
    description: "We carefully select high-quality diamond seeds that serve as the foundation for growth. Each seed is meticulously examined for clarity and structural integrity to ensure optimal results.",
    icon: "💎"
  },
  {
    title: "Chamber Preparation",
    description: "Our state-of-the-art growth chambers are prepared with precise temperature and pressure controls. The environment is meticulously calibrated to replicate natural diamond formation conditions.",
    icon: "🔬"
  },
  {
    title: "Carbon Vapor Deposition",
    description: "Through advanced CVD technology, carbon atoms are deposited layer by layer onto the diamond seed. This process requires extreme precision and continuous monitoring for perfect crystal formation.",
    icon: "⚛️"
  },
  {
    title: "Growth Monitoring",
    description: "Our experts continuously monitor the growth process using advanced imaging and measurement tools. Every aspect is tracked to ensure the diamond develops with exceptional quality and clarity.",
    icon: "📊"
  },
  {
    title: "Quality Assessment",
    description: "Each grown diamond undergoes rigorous quality testing including clarity grading, color analysis, and structural examination. Only diamonds meeting our highest standards proceed to the next stage.",
    icon: "🔍"
  },
  {
    title: "Precision Cutting",
    description: "Master craftsmen use laser-guided cutting technology to shape each diamond to perfection. Every facet is precisely calculated to maximize brilliance and fire.",
    icon: "✨"
  }
];

export default function EnhancedProcessSection() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden min-h-screen">
      {/* Enhanced Background Animations */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} size={i % 3 === 0 ? 'w-3 h-3' : 'w-2 h-2'} />
        ))}

        {/* Animated Gradient Waves */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-yellow-300/20 to-transparent animate-pulse"
            style={{ animationDuration: '4s' }}
          ></div>
          <div
            className="absolute top-1/3 left-0 w-full h-full bg-gradient-to-l from-transparent via-emerald-400/15 to-transparent animate-pulse"
            style={{ animationDuration: '6s', animationDelay: '2s' }}
          ></div>
        </div>

        {/* Rotating Background Elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-yellow-300/10 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border border-emerald-400/10 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-emerald-400 to-yellow-300 mb-6 md:mb-8 uppercase tracking-wider animate-pulse">
              Lab-grown Process
            </h2>
            <div className="w-32 sm:w-40 h-2 bg-gradient-to-r from-yellow-300 via-emerald-400 to-yellow-300 mx-auto mb-8 md:mb-10 rounded-full shadow-lg shadow-yellow-300/50"></div>
            <p className="text-gray-300 max-w-4xl mx-auto text-lg md:text-xl px-4 leading-relaxed font-light">
              Discover the meticulous journey from diamond seed to finished masterpiece through our advanced cultivation process.
            </p>
          </div>
        </AnimatedSection>

        <div className="relative">
          {/* Enhanced Desktop Timeline */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-2 h-full rounded-full overflow-hidden">
            <div className="w-full h-full bg-gradient-to-b from-yellow-300 via-emerald-400 to-yellow-300 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent animate-ping" style={{ animationDuration: '3s' }}></div>
          </div>

          {/* Enhanced Mobile Timeline */}
          <div className="md:hidden absolute left-8 top-0 w-2 h-full rounded-full overflow-hidden">
            <div className="w-full h-full bg-gradient-to-b from-yellow-300 via-emerald-400 to-yellow-300"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>

          {processSteps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 200}>
              {/* Desktop/Tablet Layout */}
              <div className={`hidden md:flex relative items-center mb-20 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-16 text-right' : 'pl-16 text-left'}`}>
                  <div
                    className="group cursor-pointer"
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    <div className={`relative bg-gray-800/90 backdrop-blur-sm p-8 lg:p-10 rounded-3xl border-2 transition-all duration-700 transform hover:scale-105 ${
                      hoveredStep === index
                        ? 'border-yellow-300/80 shadow-2xl shadow-yellow-300/30 -translate-y-4 bg-gray-800/95'
                        : 'border-emerald-400/30 hover:border-yellow-300/60'
                    }`}>
                      {/* Animated Background Gradient */}
                      <div className={`absolute inset-0 rounded-3xl transition-opacity duration-700 ${
                        hoveredStep === index
                          ? 'bg-gradient-to-br from-yellow-300/10 to-emerald-400/10 opacity-100'
                          : 'bg-gradient-to-br from-yellow-300/5 to-emerald-400/5 opacity-70'
                      }`}></div>

                      <div className="relative">
                        <div className="flex items-center gap-4 mb-6">
                          <span className="text-4xl animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                            {step.icon}
                          </span>
                          <h3 className="text-2xl lg:text-3xl font-bold text-[#eee9a7] uppercase tracking-wide">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg lg:text-xl font-light">
                          {step.description}
                        </p>
                      </div>

                      {/* Hover Effect Overlay */}
                      <div className={`absolute inset-0 rounded-3xl border-2 border-yellow-300/30 transition-opacity duration-300 ${
                        hoveredStep === index ? 'opacity-100 animate-ping' : 'opacity-0'
                      }`}></div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Desktop Step Number */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
                  hoveredStep === index ? 'scale-125' : 'hover:scale-110'
                }`}>
                  <div className="relative w-16 lg:w-20 h-16 lg:h-20 bg-gradient-to-br from-yellow-300 via-emerald-400 to-yellow-300 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-2xl shadow-yellow-300/40 cursor-pointer group">
                    <span className="text-gray-900 font-bold text-xl lg:text-2xl">{index + 1}</span>

                    {/* Pulsing Ring Animation */}
                    <div className="absolute inset-0 rounded-full border-2 border-yellow-300/50 animate-ping group-hover:animate-none"></div>
                    <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30 animate-ping" style={{ animationDelay: '1s' }}></div>

                    {/* Rotating Border */}
                    <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-yellow-300 to-emerald-400 animate-spin opacity-20" style={{ animationDuration: '3s' }}></div>
                  </div>
                </div>
              </div>

              {/* Enhanced Mobile Layout */}
              <div className="md:hidden relative flex items-start mb-16">
                {/* Mobile Step Number with Enhanced Animation */}
                <div className="flex-shrink-0 relative mr-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-emerald-400 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-xl shadow-yellow-300/40 relative z-10">
                    <span className="text-gray-900 font-bold text-xl">{index + 1}</span>
                  </div>

                  {/* Mobile Pulsing Effects */}
                  <div className="absolute inset-0 rounded-full border-2 border-yellow-300/40 animate-ping"></div>
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                </div>

                {/* Enhanced Mobile Content */}
                <div className="flex-1 pt-2">
                  <div className="group">
                    <div className="relative bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl border-2 border-emerald-400/40 hover:border-yellow-300/70 transition-all duration-500 hover:shadow-xl hover:shadow-yellow-300/25 hover:scale-105 hover:-translate-y-2">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/8 to-emerald-400/8 rounded-2xl"></div>

                      <div className="relative">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-3xl animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                            {step.icon}
                          </span>
                          <h3 className="text-xl font-bold text-[#eee9a7] uppercase tracking-wide">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-base font-light">
                          {step.description}
                        </p>
                      </div>

                      {/* Mobile Hover Glow */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-300/5 to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Call to Action Section */}
        <AnimatedSection delay={processSteps.length * 200}>
          <div className="text-center mt-20 md:mt-32">
            <div className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-300 to-emerald-400 rounded-full text-gray-900 font-bold text-lg md:text-xl uppercase tracking-wider shadow-2xl shadow-yellow-300/30 hover:shadow-yellow-300/50 transition-all duration-300 hover:scale-105 cursor-pointer">
              Experience Our Craftsmanship
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}