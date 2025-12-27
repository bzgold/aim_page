import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface SocialLink {
  platform: string
  url: string
  icon: LucideIcon
}

interface TeamMemberCardProps {
  name: string
  title: string
  imageUrl: string
  bio: string
  socialLinks: SocialLink[]
}

export function TeamMemberCard({ name, title, imageUrl, bio, socialLinks }: TeamMemberCardProps) {
  return (
    <div className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/50">
      <div className="mb-6 overflow-hidden rounded-lg">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={name}
          width={400}
          height={400}
          className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <h3 className="mb-2 text-2xl font-bold text-card-foreground">{name}</h3>
      <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">{title}</p>
      <p className="mb-6 leading-relaxed text-muted-foreground">{bio}</p>
      <div className="flex gap-3">
        {socialLinks.map((link) => (
          <Button
            key={link.platform}
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-muted-foreground hover:text-primary"
            asChild
          >
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <link.icon className="h-4 w-4" />
              <span className="sr-only">{link.platform}</span>
            </a>
          </Button>
        ))}
      </div>
    </div>
  )
}
