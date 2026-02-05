import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { useScrollTo } from '../../hooks/useScrollTo'
import portfolioData from '../../data/portfolio.json'
import { FaArrowRight, FaDownload } from 'react-icons/fa'

export function Hero() {
    const { name, title, tagline, bio, contact } = portfolioData.personalInfo
    const scrollTo = useScrollTo()

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" />

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
                        Available for Hire
                    </span>

                    <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight">
                        Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{name}</span>
                    </h1>

                    <h2 className="text-3xl md:text-5xl text-gray-300 font-medium mb-8">
                        {title}
                    </h2>

                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                        {tagline}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button onClick={() => scrollTo('projects')}>
                            View Projects
                        </Button>
                        <Button variant="secondary" onClick={() => scrollTo('contact')}>
                            Contact Me
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
            </motion.div>
        </section>
    )
}
