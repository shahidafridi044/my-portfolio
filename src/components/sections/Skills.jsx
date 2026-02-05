import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { getSkillIcon } from '../../utils/iconMapper'
import portfolioData from '../../data/portfolio.json'

export function Skills() {
    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <Section id="skills" title="Technical Skills" subtitle="My proficiency in tools and technologies">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolioData.skills.map((group, index) => (
                    <motion.div
                        key={group.category}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        variants={variants}
                    >
                        <GlassCard className="h-full hover:border-primary/30 transition-colors">
                            <h3 className="text-xl font-bold mb-4 text-gray-200 border-b border-white/5 pb-2">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {group.items.map((skill) => {
                                    const Icon = getSkillIcon(skill)
                                    return (
                                        <div
                                            key={skill}
                                            className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg border border-white/5 hover:bg-white/10 transition-colors"
                                        >
                                            {Icon && <span className="text-primary text-lg">{Icon}</span>}
                                            <span className="text-sm font-medium text-gray-300">{skill}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </Section>
    )
}
