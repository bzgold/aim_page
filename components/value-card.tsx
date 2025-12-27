interface ValueCardProps {
  emoji: string
  title: string
  description: string
}

export function ValueCard({ emoji, title, description }: ValueCardProps) {
  return (
    <div className="rounded-lg border border-border bg-background p-8 transition-all hover:border-primary/50">
      <div className="mb-4 text-4xl">{emoji}</div>
      <h3 className="mb-3 text-xl font-bold text-foreground">{title}</h3>
      <p className="leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}
