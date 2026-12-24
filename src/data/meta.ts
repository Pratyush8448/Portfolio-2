import { profile } from './profile'
import { projects } from './projects'

// TODO(pratyush): confirm live URL (also in index.html and public/robots.txt)
export const siteUrl = 'https://pratyush-pulak-nishank.vercel.app'

export const routes = ['/', '/about', '/projects', '/code', '/skills', '/contact',
  ...projects.map((p) => `/projects/${p.slug}`)]

export function getMeta(path: string) {
  const project = projects.find((p) => `/projects/${p.slug}` === path)
  const section = project?.title ?? path.slice(1).replace(/^./, (c) => c.toUpperCase())
  return {
    title: path === '/' ? `${profile.name} | Portfolio` : `${section} | ${profile.name}`,
    description: project?.summary ?? `Portfolio of ${profile.name}: AI, machine learning, web and DevOps projects.`,
  }
}