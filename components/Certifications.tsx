type Cert = { 
  name: string;
  issuer: string;
  year: string;
  icon: string;
  color: string;
  description: string;
};

export default function Certifications() {
  const certs: Cert[] = [
    { 
      name: "IBM Cloud Essentials",
      issuer: "IBM",
      year: "2023",
      icon: "☁️",
      color: "from-blue-500 to-cyan-500",
      description: "Cloud architecture and deployment strategies"
    },
    { 
      name: "IBM Cloud Essentials V3",
      issuer: "IBM",
      year: "2024",
      icon: "☁️",
      color: "from-blue-500 to-cyan-500",
      description: "Cloud architecture and deployment strategies"
    },
    { 
      name: "IBM Developer Jumpstart – Practitioner",
      issuer: "IBM",
      year: "2024",
      icon: "�",
      color: "from-indigo-500 to-purple-500",
      description: "Modern development practices and methodologies"
    },
    { 
      name: "IBM Robotic Process Automation – Basic",
      issuer: "IBM",
      year: "2024",
      icon: "🤖",
      color: "from-purple-500 to-pink-500",
      description: "Robotic Process Automation fundamentals"
    },
    { 
      name: "Enterprise Design Thinking Practitioner",
      issuer: "IBM",
      year: "2024",
      icon: "�",
      color: "from-green-500 to-teal-500",
      description: "User-centered design and innovation processes"
    },
    { 
      name: "Introduction to Containers, Kubernetes, and OpenShift",
      issuer: "IBM",
      year: "2024",
      icon: "📦",
      color: "from-orange-500 to-red-500",
      description: "Container orchestration and cloud-native development"
    },
    { 
      name: "Docker Essentials: A Developer Introduction",
      issuer: "IBM",
      year: "2024",
      icon: "🐳",
      color: "from-blue-600 to-blue-800",
      description: "Containerization and development workflows"
    }
  ];

  return (
    <section id="certifications" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full transform translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-blue-600 font-medium">
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
            <span>Continuous Learning</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800">
            Certified in Cloud, 
            <span className="block gradient-text">Automation, and Design Thinking</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Continuous learning through industry-recognized certifications in cloud technologies, 
            automation, and design thinking practices.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {certs.map((cert, index) => (
            <div
              key={cert.name}
              className="group bg-white rounded-2xl p-6 shadow-xl hover-lift cursor-pointer transform transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Cert header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className={`w-14 h-14 bg-gradient-to-r ${cert.color} rounded-xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {cert.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:gradient-text transition-all duration-300">
                    {cert.name}
                  </h3>
                  <div className="text-sm text-slate-500 font-medium">{cert.issuer} • {cert.year}</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 leading-relaxed mb-4">
                {cert.description}
              </p>

              {/* Badge */}
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 bg-gradient-to-r ${cert.color} text-white rounded-full text-sm font-medium shadow-md`}>
                  Certified
                </span>
                <div className="text-xs text-slate-400 font-medium">
                  {cert.year}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <div className="text-center bg-white rounded-2xl p-6 shadow-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">6+</div>
            <div className="text-slate-600 font-medium">Certifications</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">50+</div>
            <div className="text-slate-600 font-medium">Training Hours</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">5</div>
            <div className="text-slate-600 font-medium">Tech Domains</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-xl hover-lift">
            <div className="text-3xl font-bold gradient-text mb-2">100%</div>
            <div className="text-slate-600 font-medium">Up-to-date</div>
          </div>
        </div>

        {/* Learning philosophy */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover-lift max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold mb-4">🎯 Learning Philosophy</h3>
                <p className="text-indigo-100 leading-relaxed">
                  &ldquo;Technology evolves rapidly, and staying ahead means being a perpetual student. 
                  Each certification represents not just knowledge gained, but a commitment to excellence 
                  and delivering cutting-edge solutions.&rdquo;
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-indigo-100">
                  <span className="text-xl">📚</span>
                  <span>Continuous Learning Mindset</span>
                </div>
                <div className="flex items-center space-x-3 text-indigo-100">
                  <span className="text-xl">🔬</span>
                  <span>Hands-on Practice & Labs</span>
                </div>
                <div className="flex items-center space-x-3 text-indigo-100">
                  <span className="text-xl">🌐</span>
                  <span>Industry Best Practices</span>
                </div>
                <div className="flex items-center space-x-3 text-indigo-100">
                  <span className="text-xl">🚀</span>
                  <span>Innovation & Implementation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
