import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Web Application",
      description: "A modern e-commerce platform with advanced filtering, real-time inventory updates, and seamless checkout experience.",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
      color: "rgba(138, 43, 226, 0.3)"
    },
    {
      id: 2,
      title: "Fitness Tracker App",
      category: "Mobile App",
      description: "Track workouts, monitor progress, and achieve fitness goals with personalized workout plans and nutrition tracking.",
      tech: ["React Native", "Firebase", "Redux", "Chart.js"],
      color: "rgba(99, 102, 241, 0.3)"
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      category: "Dashboard",
      description: "Real-time analytics dashboard with interactive charts, custom reports, and data visualization for business insights.",
      tech: ["Vue.js", "D3.js", "Express", "MongoDB"],
      color: "rgba(168, 85, 247, 0.3)"
    },
    {
      id: 4,
      title: "Social Media Platform",
      category: "Web Application",
      description: "Connect with friends, share moments, and discover content with advanced algorithms and real-time messaging.",
      tech: ["Next.js", "GraphQL", "Redis", "WebSocket"],
      color: "rgba(147, 51, 234, 0.3)"
    }
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl animate-pulse pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, transparent 70%)',
          animationDuration: '7s'
        }}
      />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl animate-pulse pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, transparent 70%)',
          animationDuration: '9s',
          animationDelay: '2s'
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
            Featured Projects
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto" style={{ fontSize: '1.1rem' }}>
            A selection of my recent work showcasing design and development expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl transition-all duration-700 h-full flex flex-col"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transform: hoveredIndex === index ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Animated gradient border */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"
                style={{
                  background: `linear-gradient(135deg, ${project.color}, transparent)`,
                  padding: '2px',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'exclude'
                }}
              />

              {/* Project details */}
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  {/* Category badge */}
                  <div
                    className="px-4 py-2 rounded-full"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    {project.category}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button
                      className="p-2 rounded-full transition-all duration-300 hover:bg-white/10"
                      aria-label="View Code"
                    >
                      <Github className="w-5 h-5 text-white/70 hover:text-white" />
                    </button>
                    <button
                      className="p-2 rounded-full transition-all duration-300 hover:bg-white/10"
                      aria-label="View Project"
                    >
                      <ExternalLink className="w-5 h-5 text-white/70 hover:text-white" />
                    </button>
                  </div>
                </div>

                <h3 className="mb-4 text-white group-hover:text-purple-300 transition-colors duration-300" style={{ fontSize: '2rem', fontWeight: 700 }}>
                  {project.title}
                </h3>

                <p className="mb-8 text-white/60 leading-relaxed flex-grow" style={{ fontSize: '1rem' }}>
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 rounded-lg text-white/60 transition-all duration-300 group-hover:text-white group-hover:bg-white/5"
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Animated corner accent */}
              <div
                className="absolute bottom-0 right-0 w-64 h-64 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at bottom right, ${project.color} 0%, transparent 70%)`,
                  filter: 'blur(40px)'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}