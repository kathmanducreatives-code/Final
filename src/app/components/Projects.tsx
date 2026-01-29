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
      image: "https://images.unsplash.com/photo-1733503711060-1df31554390f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlfGVufDF8fHx8MTc2ODIzMTQ3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
      color: "rgba(138, 43, 226, 0.3)"
    },
    {
      id: 2,
      title: "Fitness Tracker App",
      category: "Mobile App",
      description: "Track workouts, monitor progress, and achieve fitness goals with personalized workout plans and nutrition tracking.",
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzY4MTI2NjI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["React Native", "Firebase", "Redux", "Chart.js"],
      color: "rgba(99, 102, 241, 0.3)"
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      category: "Dashboard",
      description: "Real-time analytics dashboard with interactive charts, custom reports, and data visualization for business insights.",
      image: "https://images.unsplash.com/photo-1583932692875-a42450d50acf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzY4MTg3MzUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["Vue.js", "D3.js", "Express", "MongoDB"],
      color: "rgba(168, 85, 247, 0.3)"
    },
    {
      id: 4,
      title: "Social Media Platform",
      category: "Web Application",
      description: "Connect with friends, share moments, and discover content with advanced algorithms and real-time messaging.",
      image: "https://images.unsplash.com/photo-1699040309386-11c615ed64d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMGludGVyZmFjZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjgxNTM5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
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
              className="group relative overflow-hidden rounded-3xl transition-all duration-700"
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

              {/* Project image */}
              <div className="relative h-64 overflow-hidden">
                <div 
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Gradient overlay */}
                <div 
                  className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, ${project.color} 100%)`
                  }}
                />

                {/* Floating action buttons */}
                <div 
                  className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{
                    transform: hoveredIndex === index ? 'translateY(0)' : 'translateY(-20px)'
                  }}
                >
                  <button 
                    className="p-3 rounded-full transition-all duration-300 hover:scale-110"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <Github className="w-5 h-5 text-white" />
                  </button>
                  <button 
                    className="p-3 rounded-full transition-all duration-300 hover:scale-110"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Category badge */}
                <div 
                  className="absolute top-4 left-4 px-4 py-2 rounded-full"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    fontSize: '0.875rem',
                    fontWeight: 600
                  }}
                >
                  {project.category}
                </div>
              </div>

              {/* Project details */}
              <div className="p-8">
                <h3 className="mb-3 text-white" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                  {project.title}
                </h3>
                
                <p className="mb-6 text-white/70 leading-relaxed" style={{ fontSize: '0.95rem' }}>
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 rounded-lg text-white/80 transition-all duration-300 hover:scale-105"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: hoveredIndex === index ? `0 0 20px ${project.color}` : 'none'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Animated corner accent */}
              <div 
                className="absolute bottom-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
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