import type { Certificate, TimelineItem } from '../types'

export const profile = {
  name: 'Pratyush Pulak Nishank',
  location: 'Bhubaneswar, Odisha',
  tagline: 'Always learning, always evolving',
  roles: ['A Human Being', 'Full-Stack Developer', 'Data Scientist', 'GenAI Engineer'],
  about: "I'm Pratyush Nishank from Odisha — a curious human who loves exploring how things actually work. I'm interested in generative AI, data science, and intelligent systems, always learning, experimenting, and refining ideas. When I'm not building, you'll find me on a badminton court or thinking through the next thing to create.",
  email: 'pratyushnishank286@gmail.com',
  github: 'https://github.com/Pratyush8448',
  // TODO(pratyush): confirm, your resume shows /in/pratyushnishank
  linkedin: 'https://www.linkedin.com/in/pratyush-pulak-nishank-02a10b311',
  resume: 'https://nishank-resume.vercel.app/',
}

export const experience: TimelineItem[] = [
  { title: 'DevOps Industrial Trainee', place: 'Ingenious Techworld', period: 'Jun-Jul 2025' },
  { title: 'Data Science Intern', place: 'Syllogistek System', period: 'Jun-Jul 2024' },
]

export const education: TimelineItem[] = [
  { title: 'B.Tech CSE', place: 'Silicon University', period: '2023-2027' },
  { title: 'B.Sc Data Science and Applications', place: 'IIT Madras', period: '2023-2027' },
  { title: 'Class 12, CBSE, 90%', place: 'Young Blood Public School', period: '2022' },
  { title: 'Matriculation, ICSE, 90%', place: 'Vimala Convent School, Bhawanipatna', period: '2020' },
]

export const certificates: Certificate[] = [
  { title: 'Data Science Foundations', issuer: 'IIT Madras', period: 'Sep 2024' },
  { title: 'Data Science, ML & Deep Learning', issuer: 'Syllogistek', period: 'Jun-Jul 2024' },
  { title: 'The Joy of Computing using Python', issuer: 'NPTEL', period: 'Jul-Oct 2025' },
  { title: 'DevOps Masters', issuer: 'Ingenious-tech', period: 'Jun-Jul 2025' },
  { title: 'Understanding Incubation and Entrepreneurship', issuer: 'NPTEL', period: 'Jan-Apr 2026' },
]