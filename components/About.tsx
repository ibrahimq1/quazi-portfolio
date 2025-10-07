export default function About() {
  const skills = [
    { name: 'Python/Django', level: 95, icon: '🐍' },
    { name: 'JavaScript/React', level: 92, icon: '⚛️' },
    { name: 'API Integrations', level: 90, icon: '🔗' },
    { name: 'Cloud & DevOps', level: 88, icon: '☁️' },
    { name: 'Automation', level: 85, icon: '⚡' },
    { name: 'Leadership', level: 87, icon: '👥' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full transform translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-indigo-600 font-medium">
                <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                <span>About Me</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 leading-tight">
                Bridging Business &
                <span className="block gradient-text">Technology</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                I&apos;m an <span className="font-semibold text-indigo-600">Integration Engineer and Technical Lead at IBM Canada</span> specializing in SaaS integrations, API automation, and cloud systems. I build reliable solutions that connect systems and people — from internal tools to enterprise-scale workflows.
              </p>
              
              <p>
                I&apos;ve led multinational teams, built tools used globally, and mentored engineers through structured training programs that accelerate technical onboarding. My approach blends <span className="font-semibold text-purple-600">development, leadership, and design thinking</span> to drive impact and scalability.
              </p>
            </div>

            {/* Recent Initiatives */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-800 mb-4 gradient-text">Recent Initiatives (2025)</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span><strong>Automated Certificate Renewal System</strong> – Designed and architected a self-service SSL certificate automation framework, reducing manual renewal time by 60%.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-1">•</span>
                  <span><strong>Incident Management Process Optimization</strong> – Rebuilt incident tracking workflow using modern integration tooling, improving visibility and reducing escalation delays.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-purple-500 mt-1">•</span>
                  <span><strong>LATAM Enablement Initiative</strong> – Delivered onsite technical enablement in Costa Rica to train and align new SaaS engineers on EDI, automation, and IBM Sterling integrations.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="bg-white rounded-xl p-4 shadow-lg hover-lift">
                <div className="text-2xl font-bold gradient-text">5+</div>
                <div className="text-sm text-slate-600">Years Experience</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-lg hover-lift">
                <div className="text-2xl font-bold gradient-text">IBM</div>
                <div className="text-sm text-slate-600">Current Role</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-lg hover-lift">
                <div className="text-2xl font-bold gradient-text">Global</div>
                <div className="text-sm text-slate-600">Impact</div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover-lift">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Core Expertise</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{skill.icon}</span>
                        <span className="font-medium text-slate-700">{skill.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-blue-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-600 to-blue-800 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 200}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fun fact card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover-lift">
              <h4 className="text-xl font-bold mb-4">🌍 Global Impact</h4>
              <p className="text-indigo-100 leading-relaxed">
                Led technical training sessions across continents, including an enablement trip to Costa Rica, 
                spreading knowledge and building bridges in the global tech community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
