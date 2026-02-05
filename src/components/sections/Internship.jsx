import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import portfolioData from '../../data/portfolio.json'
import { FaBriefcase } from 'react-icons/fa'

export function Internship() {
    return (
        <Section id="internship" title="Experience" className="bg-black/20">
            <div className="max-w-4xl mx-auto">
                {portfolioData.internship.map((exp, index) => (
                    <GlassCard key={index} className="p-8" hoverEffect>
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-1/3">
                                <h3 className="text-xl font-bold text-white mb-1">{exp.company}</h3>
                                <p className="text-primary font-medium mb-3">{exp.role}</p>
                                <span className="text-sm text-gray-400 block mb-4 md:mb-0">{exp.duration}</span>
                            </div>

                            <div className="md:w-2/3 border-l border-white/10 pl-0 md:pl-6">
                                <ul className="space-y-3">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </Section>
    )
}
