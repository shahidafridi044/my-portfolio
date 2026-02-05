import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import portfolioData from '../../data/portfolio.json'

export function Footer() {
    const { name, contact } = portfolioData.personalInfo

    return (
        <footer className="py-8 border-t border-white/5 bg-black/20">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} {name}. All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    {contact.github && (
                        <a href={contact.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <FaGithub size={20} />
                        </a>
                    )}
                    {contact.linkedin && (
                        <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <FaLinkedin size={20} />
                        </a>
                    )}
                    <a href={`mailto:${contact.email}`} className="text-gray-400 hover:text-white transition-colors">
                        <FaEnvelope size={20} />
                    </a>
                </div>
            </div>
        </footer>
    )
}
