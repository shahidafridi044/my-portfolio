import { motion } from 'framer-motion'
import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'

export function GlassCard({ children, className, hoverEffect = false, ...props }) {
    return (
        <motion.div
            className={twMerge(
                'glass rounded-2xl p-6 transition-all duration-300',
                hoverEffect && 'glass-hover hover:-translate-y-1',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    )
}
