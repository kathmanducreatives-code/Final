export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      {/* Subtle gradient effect */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(138, 43, 226, 0.4) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 
          className="mb-12"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            background: 'linear-gradient(to right, #ffffff, #e9d5ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          About Me
        </h2>

        <div className="space-y-6">
          <p 
            className="text-white/90 leading-relaxed"
            style={{
              fontSize: 'clamp(1.1rem, 1.5vw, 1.25rem)',
              fontWeight: 400,
              lineHeight: 1.8
            }}
          >
            With over 5 years of experience in data science and business automation, I've built a career 
            on transforming complex business challenges into elegant AI-powered solutions. My expertise 
            spans neural networks, predictive analytics, and large language models—but what truly sets 
            me apart is my ability to bridge the gap between cutting-edge technology and real-world 
            business value. I don't just build models; I architect comprehensive AI strategies that 
            drive measurable ROI and sustainable competitive advantages.
          </p>

          <p 
            className="text-white/90 leading-relaxed"
            style={{
              fontSize: 'clamp(1.1rem, 1.5vw, 1.25rem)',
              fontWeight: 400,
              lineHeight: 1.8
            }}
          >
            From fine-tuning LLMs for industry-specific applications to deploying agentic AI systems 
            that reduce operational costs by up to 60%, my work focuses on practical implementation 
            rather than theoretical possibilities. I've helped organizations across fintech, logistics, 
            and healthcare leverage AI to automate workflows, unlock insights from their data, and 
            build products that scale. Whether you're looking to integrate AI into existing systems 
            or build something entirely new, I bring both the technical depth and strategic vision 
            to make it happen.
          </p>
        </div>
      </div>
    </section>
  );
}