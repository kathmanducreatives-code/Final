export default function WorkExperience() {
  const projects = [
    {
      id: 1,
      title: "CIB on the Mobile",
      company: "Facebook",
      description: "Redesigned the Corporate & Investment Banking mobile experience, focusing on streamlined workflows and intuitive navigation patterns.",
      tags: ["Mobile Design", "Banking", "UX Research"],
      gradient: "linear-gradient(135deg, rgba(138, 43, 226, 0.2) 0%, rgba(99, 102, 241, 0.1) 100%)"
    },
    {
      id: 2,
      title: "Design System",
      company: "Facebook",
      description: "Built and maintained a comprehensive design system that unified product experiences across multiple platforms and teams.",
      tags: ["Component Library", "Documentation", "Accessibility"],
      gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.1) 100%)"
    },
    {
      id: 3,
      title: "Data Visualization",
      company: "Facebook",
      description: "Created interactive dashboards and data visualization tools that helped stakeholders make informed business decisions.",
      tags: ["Charts", "Analytics", "React"],
      gradient: "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(138, 43, 226, 0.1) 100%)"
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
          Work Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2"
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
                style={{ background: project.gradient }}
              />

              <div className="relative p-8">
                {/* 3D glass bubble decoration */}
                <div className="mb-6 flex gap-3">
                  <div 
                    className="w-16 h-16 rounded-2xl relative overflow-hidden"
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
                    className="w-12 h-12 rounded-xl relative overflow-hidden self-end"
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

                <div className="mb-2" style={{ fontWeight: 600, color: 'rgba(168, 85, 247, 0.9)', fontSize: '0.875rem' }}>
                  {project.company}
                </div>

                <h3 className="mb-4 text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  {project.title}
                </h3>

                <p className="mb-6 text-white/70 leading-relaxed" style={{ fontSize: '0.95rem' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-white/80"
                      style={{
                        fontSize: '0.75rem',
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
      </div>
    </section>
  );
}
