export default function Leadership() {
  const achievements = [
    {
      title: "LATAM SaaS Team Growth",
      description: "Built and scaled a LATAM SaaS support team from 0 → 14 engineers in 6 months.",
      icon: "📈",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      title: "Global Onboarding Curriculum",
      description: "Designed a 16-week onboarding curriculum adopted globally by IBM Sterling teams.",
      icon: "📚",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Costa Rica Technical Enablement",
      description: "Conducted technical enablement trip to Costa Rica to establish new team processes.",
      icon: "✈️",
      gradient: "from-green-500 to-teal-500"
    },
    {
      title: "Mentorship & Training",
      description: "Regularly mentor interns and new hires in debugging, automation, and client communication.",
      icon: "👥",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="leadership" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.1),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-indigo-400 font-medium">
            <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400"></div>
            <span>Leadership Impact</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Leadership &
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Mentorship
            </span>
          </h2>
          
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Building teams, designing processes, and enabling engineers to grow and succeed.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${achievement.gradient} mb-6`}>
                <span className="text-2xl">{achievement.icon}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                {achievement.title}
              </h3>
              
              <p className="text-slate-300 text-lg leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        {/* Technical Stack Section */}
        <div className="mt-20 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Stack</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-indigo-400 mb-4">Core</h4>
              <div className="space-y-2 text-slate-300">
                <div>Python, JavaScript, Django, React</div>
                <div>Node, Flask</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-purple-400 mb-4">Integrations</h4>
              <div className="space-y-2 text-slate-300">
                <div>API Gateway, Salesforce</div>
                <div>Monday.com, EDI, SFTP, FTP(S)</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-green-400 mb-4">Cloud & DevOps</h4>
              <div className="space-y-2 text-slate-300">
                <div>IBM Cloud, Azure, Kubernetes</div>
                <div>Docker, Jenkins, GitHub Actions</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-orange-400 mb-4">Automation</h4>
              <div className="space-y-2 text-slate-300">
                <div>Bash, PowerAutomate</div>
                <div>Watsonx, RPA</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-blue-400 mb-4">Databases</h4>
              <div className="space-y-2 text-slate-300">
                <div>PostgreSQL, MongoDB</div>
                <div>MySQL, DB2</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}