import { useEffect, useRef, useState } from 'react';
import { Diamond, Gem } from 'lucide-react';

const DiamondComparison = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardAnimations, setCardAnimations] = useState({ left: false, right: false });
  const sectionRef = useRef(null);
  const leftCardRef = useRef(null);
  const rightCardRef = useRef(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    // Main section observer
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    // Card observers with staggered delays
    const leftCardObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setCardAnimations(prev => ({ ...prev, left: true }));
          }, 200);
        }
      },
      { threshold: 0.2 }
    );

    const rightCardObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setCardAnimations(prev => ({ ...prev, right: true }));
          }, 400);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
      observers.push(sectionObserver);
    }
    if (leftCardRef.current) {
      leftCardObserver.observe(leftCardRef.current);
      observers.push(leftCardObserver);
    }
    if (rightCardRef.current) {
      rightCardObserver.observe(rightCardRef.current);
      observers.push(rightCardObserver);
    }

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  const comparisonItems = {
    labGrown: [
      { icon: "💰", title: "Price", desc: "30–40% more affordable" },
      { icon: "🌱", title: "Ethics", desc: "100% conflict-free & sustainable" },
      { icon: "💎", title: "Quality", desc: "Identical chemical & physical properties" },
      { icon: "🌍", title: "Environment", desc: "Minimal environmental impact" },
      { icon: "📦", title: "Availability", desc: "Customizable sizes & consistent supply" },
      { icon: "🏆", title: "Certification", desc: "Certified by IGI & GIA" },
      { icon: "⏳", title: "Creation Time", desc: "Created in weeks to months" }
    ],
    natural: [
      { icon: "💰", title: "Price", desc: "Much higher cost due to rarity" },
      { icon: "🌱", title: "Ethics", desc: "Mining often raises ethical concerns" },
      { icon: "💎", title: "Quality", desc: "Same quality, but limited by nature" },
      { icon: "🌍", title: "Environment", desc: "Mining damages ecosystems" },
      { icon: "📦", title: "Availability", desc: "Rare in larger or specific cuts" },
      { icon: "🏆", title: "Certification", desc: "Certified by IGI & GIA" },
      { icon: "⏳", title: "Creation Time", desc: "Formed over millions of years" }
    ]
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-emerald-900/20 to-gray-900 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className={`absolute inset-0 bg-gradient-to-br from-yellow-200/20 via-transparent to-yellow-200/10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
        }`}></div>
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-yellow-200/30 rounded-full transition-all duration-1000 delay-${i * 200} ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animation: isVisible ? `float ${3 + i * 0.5}s ease-in-out infinite` : 'none'
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl font-bold text-yellow-200 mb-4 uppercase tracking-wider">
            Lab-Grown vs Natural Diamonds
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            A brilliant comparison to help you make the right choice.
          </p>
        </div>
        
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Lab-Grown Diamond Card */}
            <div 
              ref={leftCardRef}
              className={`bg-gradient-to-br from-yellow-200/10 to-emerald-800/20 rounded-2xl border-2 border-yellow-200/40 p-8 shadow-2xl shadow-yellow-200/20 relative overflow-hidden transition-all duration-1000 ${
                cardAnimations.left 
                  ? 'opacity-100 translate-x-0 scale-100' 
                  : 'opacity-0 -translate-x-8 scale-95'
              } hover:shadow-yellow-200/30 hover:scale-105 hover:-translate-y-2`}
            >
              {/* Animated golden glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br from-yellow-200/10 to-transparent rounded-2xl transition-all duration-700 ${
                cardAnimations.left ? 'opacity-100' : 'opacity-0'
              }`}></div>
              
              {/* Sparkle effects */}
              <div className="absolute top-4 right-4 w-4 h-4 bg-yellow-200/60 rounded-full animate-ping"></div>
              <div className="absolute bottom-6 left-6 w-2 h-2 bg-yellow-200/80 rounded-full animate-pulse"></div>
              
              <div className="relative z-10">
                {/* Card Header */}
                <div className={`text-center mb-8 pb-6 border-b border-yellow-200/30 transition-all duration-500 delay-300 ${
                  cardAnimations.left ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Diamond className="w-8 h-8 text-yellow-200 animate-pulse" />
                    <h3 className="text-2xl font-bold text-yellow-200 uppercase tracking-wide">
                      Lab-Grown Diamond
                    </h3>
                    <span className="text-green-400 text-2xl animate-bounce">✅</span>
                  </div>
                  <div className="w-16 h-1 bg-gradient-to-r from-yellow-200 to-emerald-400 mx-auto rounded-full"></div>
                </div>
                
                {/* Comparison Points */}
                <div className="space-y-6">
                  {comparisonItems.labGrown.map((item, index) => (
                    <div 
                      key={index} 
                      className={`flex items-start space-x-4 p-4 rounded-lg bg-yellow-200/10 border border-yellow-200/20 hover:border-yellow-200/40 hover:bg-yellow-200/15 transition-all duration-500 ${
                        cardAnimations.left 
                          ? 'opacity-100 translate-x-0' 
                          : 'opacity-0 translate-x-4'
                      }`}
                      style={{ 
                        transitionDelay: cardAnimations.left ? `${400 + index * 100}ms` : '0ms' 
                      }}
                    >
                      <span className="text-2xl flex-shrink-0 transition-transform hover:scale-110">
                        {item.icon}
                      </span>
                      <div>
                        <h4 className="text-lg font-semibold text-yellow-200 mb-1 uppercase tracking-wide">
                          {item.title}
                        </h4>
                        <p className="text-yellow-200/90 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Natural Diamond Card */}
            <div 
              ref={rightCardRef}
              className={`bg-gray-900/60 rounded-2xl border-2 border-gray-500/30 p-8 shadow-xl relative overflow-hidden transition-all duration-1000 ${
                cardAnimations.right 
                  ? 'opacity-100 translate-x-0 scale-100' 
                  : 'opacity-0 translate-x-8 scale-95'
              } hover:scale-105 hover:-translate-y-2`}
            >
              {/* Subtle glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br from-gray-500/5 to-transparent rounded-2xl transition-all duration-700 ${
                cardAnimations.right ? 'opacity-100' : 'opacity-0'
              }`}></div>
              
              <div className="relative z-10">
                {/* Card Header */}
                <div className={`text-center mb-8 pb-6 border-b border-gray-500/30 transition-all duration-500 delay-300 ${
                  cardAnimations.right ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Gem className="w-8 h-8 text-gray-400" />
                    <h3 className="text-2xl font-bold text-gray-300 uppercase tracking-wide">
                      Natural Diamond
                    </h3>
                    <span className="text-red-400 text-2xl">❌</span>
                  </div>
                  <div className="w-16 h-1 bg-gradient-to-r from-gray-400 to-emerald-600 mx-auto rounded-full"></div>
                </div>
                
                {/* Comparison Points */}
                <div className="space-y-6">
                  {comparisonItems.natural.map((item, index) => (
                    <div 
                      key={index} 
                      className={`flex items-start space-x-4 p-4 rounded-lg bg-emerald-900/20 border border-gray-500/20 hover:border-gray-500/30 hover:bg-emerald-900/30 transition-all duration-500 ${
                        cardAnimations.right 
                          ? 'opacity-100 translate-x-0' 
                          : 'opacity-0 translate-x-4'
                      }`}
                      style={{ 
                        transitionDelay: cardAnimations.right ? `${400 + index * 100}ms` : '0ms' 
                      }}
                    >
                      <span className="text-2xl flex-shrink-0 opacity-70 transition-transform hover:scale-110">
                        {item.icon}
                      </span>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-300 mb-1 uppercase tracking-wide">
                          {item.title}
                        </h4>
                        <p className="text-gray-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
};

export default DiamondComparison;


