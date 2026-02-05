import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { Button } from '../ui/Button'
import portfolioData from '../../data/portfolio.json'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa'

export function Contact() {
    const { contact } = portfolioData.personalInfo

    const handleSubmit = (e) => {
        e.preventDefault()
        // Placeholder for form submission
        alert('Thank you for reaching out! This is a demo form.')
    }

    return (
        <Section id="contact" title="Get In Touch" subtitle="Let's build something amazing together">
            <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

                {/* Contact Info */}
                <div className="space-y-6">
                    <GlassCard className="p-8 h-full flex flex-col justify-center gap-8">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary text-xl">
                                        <FaEnvelope />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium uppercase">Email</p>
                                        <a href={`mailto:${contact.email}`} className="text-lg hover:text-white transition-colors">{contact.email}</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-secondary text-xl">
                                        <FaPhoneAlt />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium uppercase">Phone</p>
                                        <a href={`tel:${contact.phone}`} className="text-lg hover:text-white transition-colors">{contact.phone}</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary text-xl">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium uppercase">Location</p>
                                        <p className="text-lg">{contact.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <p className="text-gray-400 mb-4">Connect with me</p>
                            <div className="flex gap-4">
                                {contact.github && (
                                    <a href={contact.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-lg hover:bg-white/10 hover:text-primary transition-all">
                                        <FaGithub size={24} />
                                    </a>
                                )}
                                {contact.linkedin && (
                                    <a href={contact.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-lg hover:bg-white/10 hover:text-primary transition-all">
                                        <FaLinkedin size={24} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Contact Form */}
                <GlassCard className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-400">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-gray-600"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-400">Your Email</label>
                            <input
                                type="email"
                                id="email"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-gray-600"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-400">Message</label>
                            <textarea
                                id="message"
                                required
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-gray-600 resize-none"
                                placeholder="How can I help you?"
                            />
                        </div>

                        <Button type="submit" className="w-full justify-center">
                            Send Message
                        </Button>
                    </form>
                </GlassCard>
            </div>
        </Section>
    )
}
