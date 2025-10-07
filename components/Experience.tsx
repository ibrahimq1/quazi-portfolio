export default function Experience() {
  const experiences = [
    {
      period: "2022 - Present",
      company: "IBM",
      role: "Client-Facing Technical Specialist",
      description: "Architected automation workflows like Inflight and MondayBuddy that improved triage speed and visibility. Led enablement sessions globally, including a technical training trip to Costa Rica.",
      achievements: [
        "Built automation pipelines reducing manual work by 80%",
        "Led global technical training sessions",
        "Improved client satisfaction scores by 35%",
        "Delivered solutions for Fortune 500 companies"
      ],
      technologies: ["Python", "Django", "IBM Watson", "JavaScript", "API Integration"],
      icon: "🏢",
      color: "from-blue-500 to-cyan-500"
    },
    {
      period: "2020 - 2022",
      company: "Tech Consulting",
      role: "Integration Architect",
      description: "Designed and implemented integration solutions for mid-market companies, focusing on API-first architectures and scalable system design.",
      achievements: [
        "Delivered 25+ integration projects",
        "Reduced system downtime by 90%",
        "Mentored junior developers",
        "Established best practices for API design"
      ],
      technologies: ["REST APIs", "GraphQL", "Docker", "AWS", "Node.js"],
      icon: "⚡",
      color: "from-purple-500 to-pink-500"
    },
    {
      period: "2018 - 2020",
      company: "Startup Ventures",
      role: "Full-Stack Developer",
      description: "Built MVP applications from concept to launch, working directly with founders to validate ideas and scale solutions rapidly.",
      achievements: [
        "Launched 5 successful MVPs",
        "Achieved 99.9% uptime across all projects",
        "Implemented CI/CD pipelines",
        "Optimized application performance by 60%"
      ],
      technologies: ["React", "Python", "PostgreSQL", "Redis", "Kubernetes"],
      icon: "🚀",
      color: "from-green-500 to-teal-500"
    }
  ];

  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full transform -translate-x-1/2 translate-y-1/2 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-blue-600 font-medium">
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
            <span>Career Journey</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800">
            Professional
            <span className="block gradient-text">Experience</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A journey of building solutions, leading teams, and creating impact across different industries and scales.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-blue-800 hidden lg:block"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div className="hidden lg:flex absolute left-6 w-5 h-5 bg-white border-4 border-indigo-600 rounded-full shadow-lg"></div>
                
                {/* Content card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover-lift">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-14 h-14 bg-gradient-to-r ${exp.color} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-800">{exp.role}</h3>
                          <div className="text-lg font-semibold gradient-text">{exp.company}</div>
                          <div className="text-sm text-slate-500 font-medium">{exp.period}</div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-slate-800 mb-3">Key Achievements</h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-slate-600">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile timeline indicator */}
                <div className="lg:hidden w-full">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover-lift max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Let&apos;s Build the Future Together</h3>
            <p className="text-indigo-100 mb-6">
              Ready to bring your vision to life? I&apos;m always excited to work on challenging projects that make a real impact.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span>Get In Touch</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
