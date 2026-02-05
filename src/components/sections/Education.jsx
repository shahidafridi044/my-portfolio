import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import portfolioData from '../../data/portfolio.json'
import { FaGraduationCap } from 'react-icons/fa'

export function Education() {
    return (
        <Section id="education" title="Education">
            <div className="max-w-4xl mx-auto space-y-6">
                {portfolioData.education.map((edu, index) => (
                    <GlassCard key={index} className="flex items-start gap-6 p-8 relative overflow-hidden" hoverEffect>
                        <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-auto shrink-0">
                            <FaGraduationCap size={32} />
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                <h3 className="text-2xl font-bold text-white">{edu.institution}</h3>
                                <span className="bg-white/5 px-3 py-1 rounded-full text-sm text-gray-300">{edu.year}</span>
                            </div>
                            <p className="text-lg text-primary font-medium mb-4">{edu.degree}</p>
                            <div className="inline-block px-4 py-2 bg-white/5 rounded-lg border border-white/5">
                                <span className="text-gray-300 font-medium">{edu.score}</span>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </Section>
    )
}
