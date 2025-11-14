'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  Database,
  Server,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  MessageSquare,
  Send
} from 'lucide-react';

export default function Home() {
  const [aiMessage, setAiMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const skills = [
    { name: 'React/Next.js', icon: Code2, level: 95 },
    { name: 'Node.js/Express', icon: Server, level: 90 },
    { name: 'AI/ML Integration', icon: Brain, level: 88 },
    { name: 'PostgreSQL/MongoDB', icon: Database, level: 92 },
    { name: 'Python/FastAPI', icon: Code2, level: 85 },
    { name: 'TypeScript', icon: Code2, level: 93 },
  ];

  const projects = [
    {
      title: 'AI Chat Platform',
      description: 'Real-time AI-powered chat application with natural language processing',
      tech: ['Next.js', 'OpenAI API', 'WebSocket', 'Redis'],
      link: '#'
    },
    {
      title: 'E-Commerce Analytics',
      description: 'Full-stack dashboard with AI-driven insights and recommendations',
      tech: ['React', 'Node.js', 'TensorFlow.js', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'Code Assistant Bot',
      description: 'AI bot that helps developers write, review, and debug code',
      tech: ['Python', 'FastAPI', 'LangChain', 'GPT-4'],
      link: '#'
    },
    {
      title: 'Smart Automation Suite',
      description: 'Workflow automation platform with AI-powered decision making',
      tech: ['TypeScript', 'Express', 'MongoDB', 'AWS Lambda'],
      link: '#'
    },
  ];

  const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;

    setIsThinking(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        `That's an interesting question about "${aiMessage}". As a full-stack developer, I'd approach this by first analyzing the requirements, then designing a scalable architecture using modern frameworks like Next.js for the frontend and Node.js/Python for the backend.`,
        `Great question! "${aiMessage}" can be solved effectively using AI/ML techniques. I typically integrate models through APIs, fine-tune them for specific use cases, and ensure optimal performance through caching and async processing.`,
        `Regarding "${aiMessage}" - I've built several projects tackling similar challenges. The key is choosing the right tech stack and implementing best practices for security, scalability, and user experience.`,
        `Excellent point about "${aiMessage}". In my experience, combining traditional web technologies with AI capabilities creates powerful solutions. I usually leverage frameworks like LangChain for AI integration and ensure clean separation of concerns.`,
      ];

      setAiResponse(responses[Math.floor(Math.random() * responses.length)]);
      setIsThinking(false);
      setAiMessage('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 -top-48 -left-48 animate-float"></div>
          <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 -bottom-48 -right-48 animate-float" style={{animationDelay: '1s'}}></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-6"
          >
            <Brain className="w-20 h-20 text-purple-400 animate-pulse" />
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            Full Stack Developer
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Building intelligent web applications with <span className="text-purple-400 font-semibold">AI integration</span>
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 glass rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Get In Touch
            </motion.a>
          </div>

          <div className="flex gap-6 justify-center mt-12">
            <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github className="w-6 h-6" />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Mail className="w-6 h-6" />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 gradient-text">Technical Expertise</h2>
            <p className="text-gray-400 text-lg">Modern technologies & frameworks I work with</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <skill.icon className="w-8 h-8 text-purple-400" />
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
            <p className="text-gray-400 text-lg">AI-powered applications & full-stack solutions</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <Sparkles className="w-8 h-8 text-purple-400 group-hover:animate-pulse" />
                  <a href={project.link} className="text-gray-400 hover:text-white transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-sm text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-bold mb-4 gradient-text">Ask the AI Assistant</h2>
            <p className="text-gray-400 text-lg">Interactive AI-powered Q&A about my work and expertise</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-8 ai-glow"
          >
            <form onSubmit={handleAiChat} className="mb-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <MessageSquare className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={aiMessage}
                    onChange={(e) => setAiMessage(e.target.value)}
                    placeholder="Ask about my projects, skills, or experience..."
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isThinking}
                  className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isThinking ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <Send className="w-6 h-6" />
                  )}
                </motion.button>
              </div>
            </form>

            {aiResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-purple-600/10 border border-purple-600/30 rounded-lg"
              >
                <div className="flex items-start gap-4">
                  <Brain className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                  <p className="text-gray-200 leading-relaxed">{aiResponse}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6 gradient-text">Let's Build Something Amazing</h2>
            <p className="text-gray-400 text-xl mb-12">
              Ready to bring your ideas to life with cutting-edge technology and AI
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:contact@portfolio.dev"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              <Mail className="w-6 h-6" />
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Full Stack Developer Portfolio. Built with Next.js, TypeScript & AI.</p>
        </div>
      </footer>
    </div>
  );
}
