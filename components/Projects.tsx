'use client';
import { useState } from 'react';

type Project = {
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  impact: string;
  link?: string;
  icon: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "MondayBuddy Chrome Extension",
    description: "Integrated monday.com data into Salesforce to eliminate context-switching. Reduced lookup time by 3–4 minutes per case.",
    longDescription: "A sophisticated Chrome extension that seamlessly integrates Monday.com project data directly into Salesforce, enabling support teams to access real-time project insights without context switching. Features intelligent data mapping, automated synchronization, and intuitive UI overlays that surface relevant information at the right time.",
    technologies: ["JavaScript", "Chrome APIs", "Salesforce API", "Monday.com API", "CSS3"],
    impact: "Reduced lookup time by 3-4 minutes per case, eliminating context-switching",
    icon: "🔗",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Inflight Automation MVP",
    description: "Automated report grouping and summary generation for integration logs. Streamlined daily reporting for SaaS admins.",
    longDescription: "An enterprise-grade automation pipeline that processes thousands of integration logs daily using IBM APIs. The system intelligently categorizes, groups, and summarizes log data while sending automated email reports to SaaS administrators. Built with Django and Celery for scale with robust error handling and monitoring.",
    technologies: ["Python", "Django", "Celery", "Redis", "IBM APIs", "PostgreSQL"],
    impact: "Streamlined daily reporting workflow for SaaS administrators",
    icon: "�",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Speech-to-Text Ticketing",
    description: "MVP converting support calls into tickets for faster triage. Estimated to reduce calls by 20%.",
    longDescription: "A proof-of-concept system that converts support phone calls into structured tickets using speech-to-text technology. The system automatically extracts key information, categorizes issues, and creates actionable tickets in the support system, reducing manual workload and improving response times.",
    technologies: ["Python", "Speech-to-Text API", "NLP", "Ticket System API", "Flask"],
    impact: "Estimated to reduce support calls by 20% through automated triage",
    icon: "🎤",
    gradient: "from-green-500 to-teal-500"
  },
  {
    title: "Skill Stamping Automation",
    description: "NLP-based classifier to match issues with expert engineers, enabling faster case assignment accuracy.",
    longDescription: "An intelligent case routing system that uses natural language processing to analyze incoming support tickets and automatically match them with the most qualified engineers based on their expertise. The system learns from past assignments and continuously improves matching accuracy.",
    technologies: ["Python", "NLP", "Machine Learning", "scikit-learn", "API Integration"],
    impact: "Improved case assignment accuracy and reduced resolution time",
    icon: "🏷️",
    gradient: "from-orange-500 to-red-500"
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-indigo-600 font-medium">
            <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
            <span>Featured Work</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800">
            Projects That Make
            <span className="block gradient-text">An Impact</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Here are some of the solutions I&apos;ve built that solve real business challenges 
            and create measurable value for organizations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white rounded-2xl shadow-xl hover-lift cursor-pointer transform transition-all duration-500 overflow-hidden"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Card Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-green-600 font-semibold">
                      ✓ {project.impact}
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-800 font-medium group-hover:translate-x-1 transition-transform duration-200">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl hover-lift max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-slate-600 mb-6">
              Let&apos;s discuss how I can help bring your next project to life with the same passion and expertise.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span>Start a Project</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${selectedProject.gradient} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                    {selectedProject.icon}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-slate-800">{selectedProject.title}</h3>
                    <p className="text-green-600 font-semibold">{selectedProject.impact}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-slate-600 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.link && (
                  <div className="pt-4">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      <span>View Project</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
