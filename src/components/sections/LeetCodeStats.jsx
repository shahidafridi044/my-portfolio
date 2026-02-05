import { motion } from 'framer-motion'
import { Section } from '../ui/Section'
import portfolioData from '../../data/portfolio.json'

export function LeetCodeStats() {
    const { leetCodeStats, contact } = portfolioData.personalInfo

    // Calculate percentages for the circle
    // Note: These are rough visual estimates or simple calculations
    const total = leetCodeStats.totalQuestions;
    const solved = leetCodeStats.totalSolved;

    // Circle configuration
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (solved / total) * circumference * 5; // Multiplied by 5 to make it visually fill more of the circle for the "rank" effect or just use fixed visual for now

    // We will use a visual representation that looks like the screenshot
    // The "Easy" is usually Teal, "Medium" is Yellow, "Hard" is Red

    return (
        <Section id="leetcode" title="Coding Profile" subtitle="My comprehensive problem-solving statistics on LeetCode.">
            <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">

                {/* Visual Chart Card */}
                <div className="glass p-8 rounded-3xl flex flex-col items-center justify-center relative">
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        {/* Background Circle */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="96"
                                cy="96"
                                r={radius}
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-white/10"
                            />
                            {/* Progress Circle (Gold/Yellowish to match LeetCode brand or generic) */}
                            <motion.circle
                                initial={{ strokeDashoffset: circumference }}
                                whileInView={{ strokeDashoffset: circumference - ((solved / 2000) * circumference) }} // Scaling it up visually effectively
                                viewport={{ once: false }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                cx="96"
                                cy="96"
                                r={radius}
                                stroke="url(#gradient)"
                                strokeWidth="8"
                                strokeLinecap="round"
                                fill="transparent"
                                style={{ strokeDasharray: circumference }}
                            />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#facc15" />
                                    <stop offset="100%" stopColor="#fbbf24" />
                                </linearGradient>
                            </defs>
                        </svg>

                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-white">{solved}</span>
                            <span className="text-xs text-gray-400 uppercase tracking-wider">Solved</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid Card */}
                <div className="grid grid-cols-1 gap-4">
                    <StatRow label="Easy" count={leetCodeStats.easy} total={924} color="bg-teal-400" />
                    <StatRow label="Medium" count={leetCodeStats.medium} total={2002} color="bg-yellow-400" />
                    <StatRow label="Hard" count={leetCodeStats.hard} total={906} color="bg-red-400" />

                    <a
                        href={contact.leetcode}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-hover mt-4 p-4 rounded-xl flex items-center justify-between group cursor-pointer border border-white/5"
                    >
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-400">Global Ranking</span>
                            <span className="text-xl font-bold text-white">{leetCodeStats.ranking}</span>
                        </div>
                        <span className="text-primary group-hover:translate-x-1 transition-transform">
                            View Profile &rarr;
                        </span>
                    </a>
                </div>
            </div>
        </Section>
    )
}

function StatRow({ label, count, total, color }) {
    const percentage = (count / total) * 100;

    return (
        <div className="glass p-4 rounded-xl flex items-center gap-4">
            <div className={`w-2 h-12 rounded-full ${color}`} />
            <div className="flex-1">
                <div className="flex justify-between items-end mb-1">
                    <span className="text-sm font-medium text-gray-300">{label}</span>
                    <span className="text-sm text-gray-400">
                        <span className="text-white font-bold text-lg">{count}</span>
                        <span className="text-xs opacity-60">/{total}</span>
                    </span>
                </div>
                {/* Progress Bar */}
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: false }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`h-full ${color}`}
                    />
                </div>
            </div>
        </div>
    )
}
