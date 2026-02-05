import { motion } from 'framer-motion'
import { twMerge } from 'tailwind-merge'

export function Section({ id, children, className, title, subtitle }) {
    return (
        <section id={id} className={twMerge("py-20 relative", className)}>
            <div className="max-w-6xl mx-auto px-6">
                {(title || subtitle) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        className="mb-12 text-center"
                    >
                        {title && (
                            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="text-gray-400 max-w-2xl mx-auto">
                                {subtitle}
                            </p>
                        )}
                        <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full opacity-50" />
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </div>
        </section>
    )
}
