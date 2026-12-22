// src/pages/home/Home.tsx
import PageTitle from '../../components/ui/PageTitle'
import { profile } from '../../data/profile'
export default function Home() { return <PageTitle>{profile.name}</PageTitle> }