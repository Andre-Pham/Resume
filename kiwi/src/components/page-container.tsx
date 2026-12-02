import { MobileNav } from "@/components/mobile-nav"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import { useTheme } from "@/hooks"
import { Moon, SunMedium } from "lucide-react"
import { Link, Outlet } from "react-router-dom"

const NAV_ITEMS = [
  { href: "/showcase", label: "Showcase" },
  { href: "/career", label: "Career" },
  { href: "/socials", label: "Socials" },
  { href: "/education", label: "Education" },
]

export function PageContainer() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="bg-background min-w-max">
      <header className="bg-background sticky top-0 z-50">
        <div className="bg-background/20 absolute inset-x-0 top-full h-0.5 backdrop-blur-[256px]" />

        <div className="mx-auto flex w-max items-center gap-8 px-8 py-6 whitespace-nowrap">
          <Link to="/">
            <Text variant="h5" className="relative z-50">
              Andre Pham
            </Text>
          </Link>

          <Separator orientation="vertical" className="relative z-50 min-h-6" />

          <div className="hidden items-center gap-6 sm:flex">
            <nav aria-label="Main">
              <ul className="flex items-center gap-6">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href} className="block">
                      <Text>{item.label}</Text>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              className="cursor-pointer"
            >
              {theme === "dark" ? (
                <Moon className="size-4" />
              ) : (
                <SunMedium className="size-4" />
              )}
            </button>
          </div>

          <MobileNav items={NAV_ITEMS} className="sm:hidden" />
        </div>
      </header>

      <main className="flex w-0 min-w-full flex-col items-center px-8 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
