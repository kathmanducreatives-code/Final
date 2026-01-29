import profileImage from '../../assets/9a32dc10b6c7688e60ae8512262d9a46354478bd.png';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient orb effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(138, 43, 226, 0.6) 0%, rgba(75, 0, 130, 0.3) 50%, transparent 100%)',
            animationDuration: '4s'
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, rgba(67, 56, 202, 0.3) 50%, transparent 100%)',
            animationDuration: '6s',
            animationDelay: '1s'
          }}
        />
        <div 
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-20 blur-2xl animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)',
            animationDuration: '5s',
            animationDelay: '0.5s'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-8 inline-flex items-center gap-4 relative">
              {/* Glowing orb graphic */}
              <div className="relative animate-bounce" style={{ animationDuration: '3s' }}>
                <div 
                  className="w-20 h-20 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, rgba(168, 85, 247, 0.9), rgba(99, 102, 241, 0.6))',
                    boxShadow: '0 0 60px rgba(138, 43, 226, 0.6), 0 0 100px rgba(99, 102, 241, 0.3)',
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                  }}
                />
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3), transparent 60%)'
                  }}
                />
              </div>
              
              {/* Hand-drawn arrow and "Hello!" annotation */}
              <div className="relative">
                <svg 
                  width="120" 
                  height="80" 
                  viewBox="0 0 120 80" 
                  className="absolute -top-16 -left-8"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.3))' }}
                >
                  {/* Curved arrow */}
                  <path
                    d="M 10 70 Q 40 10, 90 30"
                    stroke="rgba(168, 85, 247, 0.8)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Arrow head */}
                  <path
                    d="M 90 30 L 85 25 M 90 30 L 85 35"
                    stroke="rgba(168, 85, 247, 0.8)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                <div 
                  className="absolute -top-20 -left-2 text-purple-300 px-3 py-1 rounded-md whitespace-nowrap animate-pulse"
                  style={{ 
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    textShadow: '0 0 20px rgba(168, 85, 247, 0.5)'
                  }}
                >
                  Hello!
                </div>
              </div>
            </div>

            <h1 
              className="mb-6 animate-fade-in"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                background: 'linear-gradient(to right, #ffffff, #e9d5ff, #c084fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Bridging the Gap Between<br />Human Intelligence<br />and Scalable AI.
            </h1>

            <p 
              className="text-white/80 mx-auto lg:mx-0 animate-fade-in mb-8"
              style={{
                fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
                fontWeight: 500,
                maxWidth: '700px',
                animationDelay: '0.2s',
                lineHeight: 1.6
              }}
            >
              AI Strategy Consultant & Machine Learning Specialist. I help businesses integrate LLMs, automate workflows, and build custom AI-driven products.
            </p>

            {/* CTA Button */}
            <button
              className="relative group px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-105 animate-fade-in"
              style={{
                background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.8), rgba(99, 102, 241, 0.8))',
                border: '2px solid rgba(168, 85, 247, 0.5)',
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 0 30px rgba(138, 43, 226, 0.4)',
                animationDelay: '0.4s'
              }}
            >
              {/* Glowing border effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.6), rgba(99, 102, 241, 0.6))',
                  boxShadow: '0 0 40px rgba(138, 43, 226, 0.8), inset 0 0 20px rgba(168, 85, 247, 0.3)',
                  animation: 'pulse 2s infinite'
                }}
              />
              <span className="relative z-10 text-white">Book a Consultation</span>
            </button>
          </div>

          {/* Right side - Profile picture */}
          <div className="relative group">
            {/* Animated gradient ring */}
            <div 
              className="absolute -inset-4 rounded-full opacity-75 blur-2xl group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'conic-gradient(from 0deg, rgba(138, 43, 226, 0.6), rgba(99, 102, 241, 0.6), rgba(168, 85, 247, 0.6), rgba(138, 43, 226, 0.6))',
                animation: 'spin 8s linear infinite'
              }}
            />
            
            {/* Profile picture container */}
            <div className="relative">
              <div 
                className="w-80 h-80 rounded-full overflow-hidden border-4 relative group-hover:scale-105 transition-transform duration-500"
                style={{
                  borderColor: 'rgba(168, 85, 247, 0.3)',
                  boxShadow: '0 0 60px rgba(138, 43, 226, 0.4), inset 0 0 60px rgba(138, 43, 226, 0.1)'
                }}
              >
                <img
                  src={profileImage}
                  alt="Prasidha Sarawagi"
                  className="w-full h-full object-cover"
                />
                
                {/* Gradient overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.2), rgba(99, 102, 241, 0.2))'
                  }}
                />
              </div>

              {/* Floating particles */}
              <div 
                className="absolute top-10 -right-4 w-3 h-3 rounded-full bg-purple-400 animate-ping"
                style={{ animationDuration: '3s' }}
              />
              <div 
                className="absolute bottom-20 -left-4 w-2 h-2 rounded-full bg-indigo-400 animate-ping"
                style={{ animationDuration: '4s', animationDelay: '1s' }}
              />
              <div 
                className="absolute top-32 -left-6 w-2.5 h-2.5 rounded-full bg-purple-300 animate-ping"
                style={{ animationDuration: '5s', animationDelay: '0.5s' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Custom keyframes for animations */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
}