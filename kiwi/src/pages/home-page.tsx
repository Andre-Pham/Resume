import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import { useTheme } from "@/hooks"
import { Moon, Sun } from "lucide-react"
import { Link } from "react-router-dom"

const NAV_ITEMS = [
  { href: "/showcase", label: "Showcase" },
  { href: "/career", label: "Career" },
  { href: "/socials", label: "Socials" },
  { href: "/education", label: "Education" },
]

export function HomePage() {
  const { toggleTheme } = useTheme()

  // TODO:
  // Do full lighthouse and accessibility check

  return (
    <main className="bg-background">
      <div className="flex min-h-[80svh] flex-1 flex-col items-center p-8">
        <div className="min-h-0 flex-1" />

        <div className="w-fit max-w-full">
          <img
            src="/assets/computer-frog.png"
            alt="Cool frog profile"
            className="bg-muted aspect-square w-14 max-w-full rounded-full object-cover min-[500px]:w-16 md:w-22"
          />

          <div className="mt-6">
            <p className="font-plus-jakarta-sans max-w-full text-[32px] leading-9 font-black min-[500px]:hidden">
              Andre Pham
            </p>
            <p className="font-plus-jakarta-sans hidden max-w-full leading-none font-black whitespace-nowrap min-[500px]:block min-[500px]:text-[48px] md:text-[64px]">
              andre<span className="italic">pham</span>.com
            </p>

            <Text variant="lg" className="mt-6 max-w-lg">
              I’m a mobile and full stack developer who specialises in native
              iOS, Node.js, and React.
            </Text>
          </div>

          <Separator className="mt-8" />

          <nav aria-label="Main" className="mt-8">
            <ul className="flex flex-wrap items-center gap-3 md:gap-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Button
                    className="font-gitlab-mono font-semibold"
                    variant="secondary"
                    size="sm"
                    asChild
                  >
                    <Link to={item.href}>{item.label}</Link>
                  </Button>
                </li>
              ))}

              <li>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={toggleTheme}
                  aria-label="Toggle light/dark mode"
                >
                  <Sun className="dark:hidden" aria-hidden="true" />
                  <Moon className="hidden dark:block" aria-hidden="true" />
                </Button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="h-12" />

        <div className="min-h-0 flex-1" />
      </div>
    </main>
  )
}
