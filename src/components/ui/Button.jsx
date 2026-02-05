import { motion } from 'framer-motion'
import { twMerge } from 'tailwind-merge'

export function Button({
    children,
    variant = 'primary',
    className,
    href,
    icon: Icon,
    ...props
}) {
    const baseStyles = "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 active:scale-95 cursor-pointer"

    const variants = {
        primary: "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:brightness-110",
        secondary: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/10",
        outline: "border border-white/20 text-white hover:bg-white/5 hover:border-white/40",
        ghost: "text-gray-400 hover:text-white hover:bg-white/5"
    }

    const Component = href ? motion.a : motion.button

    return (
        <Component
            href={href}
            className={twMerge(baseStyles, variants[variant], className)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {Icon && <Icon className="text-xl" />}
            {children}
        </Component>
    )
}
