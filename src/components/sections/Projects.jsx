import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import portfolioData from '../../data/portfolio.json'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

export function Projects() {
    return (
        <Section id="projects" title="Featured Projects" subtitle="Solutions built for real-world problems">
            <div className="space-y-12">
                {portfolioData.projects.map((project, index) => (
                    <GlassCard key={project.id} className="p-8 md:p-10" hoverEffect>
                        <div className="flex flex-col lg:flex-row gap-10">
                            <div className="flex-1 space-y-6">
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                                        <div className="flex gap-3">
                                            {project.links.github && (
                                                <a href={project.links.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <FaGithub size={24} />
                                                </a>
                                            )}
                                            {project.links.live && (
                                                <a href={project.links.live} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <FaExternalLinkAlt size={20} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-xl text-primary font-medium">{project.summary}</p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-1">Problem</h4>
                                        <p className="text-gray-300 leading-relaxed">{project.problem}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-1">Solution</h4>
                                        <p className="text-gray-300 leading-relaxed">{project.solution}</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-3">Key Features</h4>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-white/5">
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map(tech => (
                                            <Badge key={tech}>{tech}</Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </Section>
    )
}
