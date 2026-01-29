import { Brain, Cpu, Workflow } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: "AI Strategy & Roadmap",
      description: "Developing executive-level AI integration plans that align technology investments with business objectives. I work with C-suite leaders to identify high-impact use cases, assess technical feasibility, and create phased implementation roadmaps that deliver quick wins while building toward transformative change.",
      gradient: "linear-gradient(135deg, rgba(138, 43, 226, 0.2), rgba(99, 102, 241, 0.1))",
      glowColor: "rgba(138, 43, 226, 0.4)"
    },
    {
      icon: Cpu,
      title: "Custom LLM Development",
      description: "Fine-tuning large language models for specific industry data and domain expertise. From healthcare documentation to financial analysis, I create specialized AI systems that understand your unique business context, delivering accuracy and reliability that generic models simply can't match.",
      gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.1))",
      glowColor: "rgba(99, 102, 241, 0.4)"
    },
    {
      icon: Workflow,
      title: "Automation Workflows",
      description: "Using Agentic AI to reduce operational costs and eliminate repetitive tasks. I design and deploy intelligent automation systems that handle everything from customer support to data processing, freeing your team to focus on high-value work while reducing costs by up to 60%.",
      gradient: "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(147, 51, 234, 0.1))",
      glowColor: "rgba(168, 85, 247, 0.4)"
    }
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(138, 43, 226, 0.5) 0%, transparent 70%)'
        }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <h2 
            className="mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              background: 'linear-gradient(to right, #ffffff, #e9d5ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Services
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto" style={{ fontSize: '1.1rem' }}>
            Comprehensive AI solutions tailored to your business needs
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:scale-105"
                style={{
                  background: service.gradient,
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${service.glowColor} 0%, transparent 70%)`,
                    filter: 'blur(20px)'
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div 
                    className="mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: `0 0 30px ${service.glowColor}`
                    }}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 
                    className="mb-4 text-white"
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 700
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p 
                    className="text-white/70 leading-relaxed"
                    style={{
                      fontSize: '0.95rem',
                      lineHeight: 1.7
                    }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Decorative corner element */}
                <div 
                  className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${service.glowColor} 0%, transparent 70%)`,
                    filter: 'blur(30px)'
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
