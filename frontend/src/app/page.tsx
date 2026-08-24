import { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Code, Briefcase, FileText, Mail, ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import { projectsApi } from '@/lib/api';
import { postsApi } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProjectCard } from '@/components/projects/ProjectCard';

export const metadata: Metadata = {
  title: 'Portfolio | Fullstack Developer',
  description: 'Fullstack developer crafting digital experiences with clean code and thoughtful design.',
};

export default async function HomePage() {
  const { projects: featuredProjects } = await projectsApi.featured();
  const { posts: latestPosts } = await postsApi.list({ published: 'true', limit: '3' });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-dark-bg dark:via-dark-bg dark:to-slate-900" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,transparent)]" />
        
        <div className="container relative py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-center mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-sm font-medium mb-6"
            >
              <Code className="h-4 w-4" />
              Fullstack Developer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6"
            >
              Crafting Digital Experiences with{' '}
              <span className="gradient-text">Clean Code</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto"
            >
              I build scalable web applications, intuitive user interfaces, and robust backend systems. 
              Passionate about clean architecture, developer experience, and creating products that matter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/projects">
                <Button size="lg" className="gap-2">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">Get in Touch</Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-12 flex items-center justify-center gap-8"
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 dark:text-slate-400 transition-all duration-200" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 dark:text-slate-400 transition-all duration-200" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-500 hover:text-sky-500 hover:bg-sky-50 dark:hover:bg-sky-900/30 dark:text-slate-400 transition-all duration-200" aria-label="Twitter">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="mailto:hello@example.com" className="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 dark:text-slate-400 transition-all duration-200" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <svg className="h-6 w-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">A selection of my recent and most impactful work.</p>
              </div>
              <Link href="/projects">
                <Button variant="outline">View All Projects</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ProjectCard project={project} featured />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      {latestPosts.length > 0 && (
        <section className="section bg-slate-50 dark:bg-dark-card">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="section-title">Latest Articles</h2>
                <p className="section-subtitle">Thoughts on development, tutorials, and technical insights.</p>
              </div>
              <Link href="/blog">
                <Button variant="outline">Read More</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`}>
                    <Card hover className="h-full flex flex-col" padding="md">
                      {post.coverImage && (
                        <div className="-mx-6 -mt-6 mb-6 rounded-t-xl overflow-hidden aspect-video">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      )}

                      <div className="flex-1 flex flex-col">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.slice(0, 3).map(({ tag }) => (
                            <span key={tag.id} className="px-2 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                              {tag.name}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {post.title}
                        </h3>

                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1 line-clamp-2">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-500 pt-4 border-t border-slate-200 dark:border-slate-700">
                          <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          <span>{Math.ceil(post.content.length / 1000)} min read</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills / Tech Stack */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Technologies & Tools</h2>
            <p className="section-subtitle">My go-to stack for building modern applications.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              { name: 'TypeScript', icon: '📘', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
              { name: 'React', icon: '⚛️', color: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400' },
              { name: 'Next.js', icon: '▲', color: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' },
              { name: 'Node.js', icon: '🟢', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' },
              { name: 'PostgreSQL', icon: '🐘', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400' },
              { name: 'Tailwind CSS', icon: '🎨', color: 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-400' },
              { name: 'Prisma', icon: '📊', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
              { name: 'Docker', icon: '🐳', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
              { name: 'Git', icon: '📝', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' },
              { name: 'AWS', icon: '☁️', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' },
              { name: 'GraphQL', icon: '◇', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400' },
              { name: 'Testing', icon: '✅', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' },
            ].map((tech) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="card-hover text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${tech.color} mb-3 text-2xl`}>
                  {tech.icon}
                </div>
                <span className="font-medium text-slate-900 dark:text-white">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary-600 dark:bg-primary-700">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start a Project?
            </h2>
            <p className="text-primary-100 mb-8 text-lg">
              Let's collaborate and build something amazing together. 
              I'm always open to discussing new opportunities and interesting challenges.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}