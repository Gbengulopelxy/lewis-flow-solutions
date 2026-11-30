import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";
import { SiteHeader, SiteFooter, MobileActionBar } from "../components/SiteNavigation";
import { REAL_IMAGES } from "@/lib/business-data";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl font-semibold text-copper">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-foreground">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The plumbing or heating service page you are looking for has moved or does not exist.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Back to Homepage
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded border border-input bg-card px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary transition-colors"
          >
            Contact L H Plumbing & Heating
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">
          Something went wrong loading this page
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please refresh or return to the main plumbing and heating homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded border border-input bg-card px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary transition-colors"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "L H Plumbing & Heating | Gas Safe Plumber Swansea, Neath & Ammanford" },
      {
        name: "description",
        content:
          "Gas Safe heating engineers and bathroom specialists based in Cwmllynfell. Boiler installations from £1,600 across Swansea, Neath, Port Talbot and Ammanford.",
      },
      { name: "author", content: "L H Plumbing & Heating" },
      { name: "theme-color", content: "#1b2333" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "GB-WLS" },
      { name: "geo.placename", content: "Cwmllynfell, Swansea" },
      { name: "geo.position", content: "51.8003972;-3.8233426" },
      { name: "ICBM", content: "51.8003972, -3.8233426" },
      { property: "og:site_name", content: "L H Plumbing & Heating" },
      { property: "og:locale", content: "en_GB" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: REAL_IMAGES.logo, type: "image/png" },
      { rel: "apple-touch-icon", href: REAL_IMAGES.logo },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://vibe.filesafe.space" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..800;1,9..144,500..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLM summary" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Flags that JS is available so scroll-reveal styles only apply when they can animate in */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <HeadContent />
      </head>
      <body className="min-h-screen overflow-x-clip flex flex-col font-sans bg-background text-foreground antialiased selection:bg-primary/20 selection:text-foreground">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();

  // Ensure scroll is at the top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <MobileActionBar />
      <Toaster />
    </QueryClientProvider>
  );
}
