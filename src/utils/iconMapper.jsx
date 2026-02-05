import { FaJava, FaReact, FaNodeJs, FaAws, FaDocker, FaGitAlt, FaHtml5, FaCss3Alt, FaDatabase, FaLeaf, FaPaperPlane, FaCode, FaMicrochip, FaServer, FaWifi } from 'react-icons/fa'
import { SiTailwindcss, SiJavascript, SiMysql } from 'react-icons/si'

export function getSkillIcon(skillName) {
    const normalize = (name) => name.toLowerCase().replace(/\./g, '').replace(/\s+/g, '')

    const icons = {
        'java': FaJava,
        'reactjs': FaReact,
        'react': FaReact,
        'tailwindcss': SiTailwindcss,
        'springboot': FaLeaf, // Fallback for Spring
        'nodejs': FaNodeJs,
        'mysql': SiMysql,
        'aws': FaAws,
        'awsec2deployment': FaAws,
        'docker': FaDocker,
        'git': FaGitAlt,
        'maven': FaCode,
        'postman': FaPaperPlane,
        'intellijidea': FaCode,
        'vscode': FaCode,
        'visualstudiocode': FaCode,
        'javascript': SiJavascript,
        'html': FaHtml5,
        'css': FaCss3Alt,
        'database': FaDatabase,
        'iotprojects': FaWifi,
        'datastructuresalgorithms': FaMicrochip,
    }

    const IconComponent = icons[normalize(skillName)] || null

    if (!IconComponent) return null

    return <IconComponent />
}
