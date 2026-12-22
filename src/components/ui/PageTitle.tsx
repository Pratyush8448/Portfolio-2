export default function PageTitle({ children }: { children: string }) {
  return <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">{children}</h1>
}