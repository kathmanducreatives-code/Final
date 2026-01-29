export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: "Generative AI for Fintech",
      client: "Financial Services Firm",
      description: "Developed a custom GPT-4 powered system for automated financial report generation and risk analysis. The solution processes thousands of transactions daily, generating compliance-ready reports and identifying anomalies with 95% accuracy, reducing analysis time from days to hours.",
      tags: ["LLM Fine-tuning", "Risk Analysis", "Automation"],
      gradient: "linear-gradient(135deg, rgba(138, 43, 226, 0.2) 0%, rgba(99, 102, 241, 0.1) 100%)",
      impact: "60% reduction in operational costs"
    },
    {
      id: 2,
      title: "Predictive Analytics for Logistics",
      client: "Global Logistics Company",
      description: "Built an end-to-end machine learning pipeline using neural networks to predict delivery delays and optimize routing. The system analyzes weather patterns, traffic data, and historical performance to provide real-time recommendations, improving on-time delivery rates significantly.",
      tags: ["Neural Networks", "Time Series", "Optimization"],
      gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.1) 100%)",
      impact: "23% improvement in delivery accuracy"
    }
  ];

  return (
    <section className="relative py-32 px-6">
      {/* Background gradient effects */}
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 
          className="mb-16"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            background: 'linear-gradient(to right, #ffffff, #e9d5ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Selected Case Studies
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="group relative overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
              }}
            >
              {/* Top gradient border effect */}
              <div 
                className="absolute top-0 left-0 right-0 h-1 opacity-60 group-hover:opacity-100 transition-opacity"
                style={{
                  background: 'linear-gradient(90deg, rgba(138, 43, 226, 0.8), rgba(99, 102, 241, 0.8), rgba(168, 85, 247, 0.8))'
                }}
              />

              {/* Gradient background on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: study.gradient }}
              />

              <div className="relative p-10">
                {/* 3D glass bubble decoration */}
                <div className="mb-6 flex gap-3">
                  <div 
                    className="w-20 h-20 rounded-2xl relative overflow-hidden transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.3), rgba(99, 102, 241, 0.2))',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.1), 0 4px 20px rgba(138, 43, 226, 0.2)'
                    }}
                  >
                    {/* Glass reflection effect */}
                    <div 
                      className="absolute top-0 left-0 w-full h-1/2"
                      style={{
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%)'
                      }}
                    />
                  </div>
                  <div 
                    className="w-14 h-14 rounded-xl relative overflow-hidden self-end transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                    style={{
                      background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(138, 43, 226, 0.2))',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.1), 0 4px 15px rgba(168, 85, 247, 0.2)'
                    }}
                  >
                    <div 
                      className="absolute top-0 left-0 w-full h-1/2"
                      style={{
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%)'
                      }}
                    />
                  </div>
                </div>

                <div className="mb-2 flex items-center justify-between">
                  <div style={{ fontWeight: 600, color: 'rgba(168, 85, 247, 0.9)', fontSize: '0.875rem' }}>
                    {study.client}
                  </div>
                  <div 
                    className="px-3 py-1 rounded-full"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: 'rgba(34, 197, 94, 0.1)',
                      color: 'rgba(134, 239, 172, 1)',
                      border: '1px solid rgba(34, 197, 94, 0.3)'
                    }}
                  >
                    {study.impact}
                  </div>
                </div>

                <h3 className="mb-4 text-white" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                  {study.title}
                </h3>

                <p className="mb-6 text-white/70 leading-relaxed" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                  {study.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-full text-white/80"
                      style={{
                        fontSize: '0.8rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/60 mb-6" style={{ fontSize: '1.1rem' }}>
            Ready to transform your business with AI?
          </p>
          <button
            className="relative group px-10 py-5 rounded-full overflow-hidden transition-all duration-500 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.8), rgba(99, 102, 241, 0.8))',
              border: '2px solid rgba(168, 85, 247, 0.5)',
              fontSize: '1.15rem',
              fontWeight: 600,
              boxShadow: '0 0 30px rgba(138, 43, 226, 0.4)'
            }}
          >
            {/* Glowing border effect */}
            <div 
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.6), rgba(99, 102, 241, 0.6))',
                boxShadow: '0 0 50px rgba(138, 43, 226, 0.8), inset 0 0 30px rgba(168, 85, 247, 0.3)',
                animation: 'pulse 2s infinite'
              }}
            />
            <span className="relative z-10 text-white">Book a Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
}
