import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import portfolioData from '../../data/portfolio.json'
import { FaBullseye, FaCheckCircle, FaUser } from 'react-icons/fa'

export function About() {
    return (
        <Section id="about" title="About Me" subtitle="Who I am compared to what I do">
            <div className="space-y-16">

                {/* Bio */}
                <div className="max-w-4xl mx-auto text-center">
                    <div className="p-8 glass rounded-2xl">
                        <div className="flex justify-center mb-6 text-primary">
                            <FaUser size={40} />
                        </div>
                        <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                            {portfolioData.about.text.map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Goals */}
                    <GlassCard className="p-8" hoverEffect>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="p-3 bg-primary/10 rounded-lg text-primary">
                                <FaBullseye size={24} />
                            </span>
                            <h3 className="text-2xl font-bold text-white">My Goals</h3>
                        </div>
                        <ul className="space-y-4">
                            {portfolioData.goals.map((goal, index) => (
                                <li key={index} className="flex items-start gap-3 text-gray-300">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                    <span>{goal}</span>
                                </li>
                            ))}
                        </ul>
                    </GlassCard>

                    {/* Why Hire Me */}
                    <GlassCard className="p-8" hoverEffect>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="p-3 bg-secondary/10 rounded-lg text-secondary">
                                <FaCheckCircle size={24} />
                            </span>
                            <h3 className="text-2xl font-bold text-white">Why Hire Me</h3>
                        </div>
                        <ul className="space-y-4">
                            {portfolioData.whyHireMe.map((reason, index) => (
                                <li key={index} className="flex items-start gap-3 text-gray-300">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                                    <span>{reason}</span>
                                </li>
                            ))}
                        </ul>
                    </GlassCard>
                </div>
            </div>
        </Section>
    )
}
