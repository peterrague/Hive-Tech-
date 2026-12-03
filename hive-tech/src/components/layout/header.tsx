"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { healthCheckHref, navigation, siteConfig, whatsappUrl } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-hive flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Hive Tech — home">
          <Logo className="w-[150px] md:w-[186px]" priority />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3.5 py-2 text-sm font-medium text-navy/80 transition-colors hover:bg-cloud hover:text-navy",
                isActive(item.href) && "text-navy after:absolute after:inset-x-3.5 after:-bottom-[27px] after:h-0.5 after:rounded-full after:bg-gold",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
            <Link href={healthCheckHref}>Book Free Health Check</Link>
          </Button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation menu">
                <Menu className="size-5" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-deep/50 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,360px)] flex-col bg-white p-6 shadow-2xl focus:outline-none">
                <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
                <div className="mb-8 flex items-center justify-between">
                  <Logo className="w-40" />
                  <Dialog.Close asChild>
                    <Button variant="ghost" size="icon" aria-label="Close navigation menu">
                      <X className="size-5" />
                    </Button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {navigation.map((item) => (
                    <Dialog.Close asChild key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "rounded-lg px-4 py-3 text-base font-semibold text-navy transition-colors hover:bg-cloud",
                          isActive(item.href) && "bg-cloud text-gold-deep",
                        )}
                      >
                        {item.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                </nav>

                <div className="mt-auto space-y-3 pt-8">
                  <Dialog.Close asChild>
                    <Button asChild variant="gold" className="w-full">
                      <Link href={healthCheckHref}>Book Free Health Check</Link>
                    </Button>
                  </Dialog.Close>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-navy/15 text-sm font-semibold text-navy hover:bg-cloud"
                  >
                    <MessageCircle className="size-4" /> Chat on WhatsApp
                  </a>
                  <p className="pt-2 text-center text-xs text-slate-text">
                    {siteConfig.tagline}
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
