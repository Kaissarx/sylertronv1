/**
 * Technology icons map – one source of truth for all categories and their logos.
 * Each category (frontend, backend, databases, apis, devops) has an array of { name, Icon }.
 * Icons from react-icons/si (Simple Icons).
 */
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiFlask,
  SiOpenjdk,
  SiSpringboot,
  SiPhp,
  SiLaravel,
  SiRuby,
  SiRubyonrails,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiSqlite,
  SiGraphql,
  SiSwagger,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiGit,
} from 'react-icons/si'
import { FallbackIcon } from '../assets/icons/FallbackIcon'

/**
 * TECHNOLOGIES_MAP – categories linked to their technologies with logo components and official colors.
 * Use getTechnologiesByCategory(key) to get a filtered list for the section.
 */
export const TECHNOLOGIES_MAP = {
  frontend: [
    { name: 'HTML', Icon: SiHtml5, color: '#E34C26' },
    { name: 'CSS', Icon: SiCss3, color: '#1572B6' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
    { name: 'React', Icon: SiReact, color: '#61DAFB' },
    { name: 'Angular', Icon: SiAngular, color: '#DD0031' },
    { name: 'Vue.js', Icon: SiVuedotjs, color: '#4FC08D' },
    { name: 'Next.js', Icon: SiNextdotjs, color: '#000000' },
  ],
  backend: [
    { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
    { name: 'Express', Icon: SiExpress, color: '#000000' },
    { name: 'Python', Icon: SiPython, color: '#3776AB' },
    { name: 'Django', Icon: SiDjango, color: '#092E20' },
    { name: 'Flask', Icon: SiFlask, color: '#000000' },
    { name: 'Java', Icon: SiOpenjdk, color: '#007396' },
    { name: 'Spring Boot', Icon: SiSpringboot, color: '#6DB33F' },
    { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
    { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
    { name: 'Ruby', Icon: SiRuby, color: '#CC342D' },
    { name: 'Rails', Icon: SiRubyonrails, color: '#CC0000' },
  ],
  databases: [
    { name: 'SQL', Icon: SiSqlite, color: '#003B57' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791' },
    { name: 'MySQL', Icon: SiMysql, color: '#00758F' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#13AA52' },
    { name: 'Redis', Icon: SiRedis, color: '#DC382D' },
  ],
  apis: [
    { name: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
    { name: 'REST APIs', Icon: SiSwagger, color: '#85EA2D' },
  ],
  devops: [
    { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
    { name: 'Kubernetes', Icon: SiKubernetes, color: '#326CE5' },
    { name: 'AWS', Icon: SiAmazonwebservices, color: '#FF9900' },
    { name: 'Azure', Icon: FallbackIcon, color: '#0078D4' },
    { name: 'Git', Icon: SiGit, color: '#F1502F' },
  ],
}

/** Category labels for UI */
export const TECHNOLOGY_CATEGORIES = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'databases', label: 'Databases' },
  { key: 'apis', label: 'APIs' },
  { key: 'devops', label: 'DevOps' },
]

/**
 * Get technologies for a category (filtered from the map).
 * @param {string} categoryKey - One of: frontend, backend, databases, apis, devops
 * @returns {Array<{ name: string, Icon: React.Component }>}
 */
export function getTechnologiesByCategory(categoryKey) {
  return TECHNOLOGIES_MAP[categoryKey] ?? []
}

/** Get all technologies as a flat list (for search or count) */
export function getAllTechnologies() {
  return Object.values(TECHNOLOGIES_MAP).flat()
}
