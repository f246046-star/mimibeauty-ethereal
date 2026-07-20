import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/lib/theme";
import { CartProvider } from "@/lib/cart";
import { WishlistProvider } from "@/lib/wishlist";
import { useSmoothScroll } from "@/lib/lenis";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CartDrawer } from "@/components/site/cart-drawer";
import { WishlistDrawer } from "@/components/site/wishlist-drawer";
import { LoadingScreen } from "@/components/site/loading-screen";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { LuxCursor } from "@/components/site/cursor";

function NotFoundComponent() {
  return (
    <div className="grid min-h-[80vh] place-items-center px-4 bg-editorial">
      <div className="max-w-md text-center">
        <p className="text-[11px] uppercase tracking-[0.5em] text-gold">Lost in the ritual</p>
        <h1 className="mt-6 font-display text-[8rem] leading-none text-beige-gradient">404</h1>
        <p className="mt-3 text-sm text-muted-foreground">This page has drifted away. Let's return to something beautiful.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-gold-gradient px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink">Return home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="grid min-h-[70vh] place-items-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl">Something interrupted the ritual.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Refresh and we'll begin again.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-gold-gradient px-6 py-3 text-xs uppercase tracking-widest text-ink">Try again</button>
          <a href="/" className="rounded-full border border-border px-6 py-3 text-xs uppercase tracking-widest">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MIMI Beauty · Small-batch luxury skincare rituals" },
      { name: "description", content: "MIMI Beauty crafts small-batch, botanically active skincare and body oils in Los Angeles and Paris. A quieter luxury for the ritual-obsessed." },
      { property: "og:title", content: "MIMI Beauty · Small-batch luxury skincare rituals" },
      { property: "og:description", content: "Small-batch, botanically active skincare crafted for the ritual-obsessed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#050505" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=Inter+Tight:wght@300;400;500;600&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AppShell() {
  useSmoothScroll();
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <LuxCursor />
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <AppShell />
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
