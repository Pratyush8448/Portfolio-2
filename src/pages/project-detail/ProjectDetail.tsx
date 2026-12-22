// src/pages/project-detail/ProjectDetail.tsx
import { useParams } from 'react-router'
import PageTitle from '../../components/ui/PageTitle'
import { projects } from '../../data/projects'
export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  return <PageTitle>{project?.title ?? 'Project not found'}</PageTitle>
}