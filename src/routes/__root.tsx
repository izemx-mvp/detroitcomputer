import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import logoUrl from "../assets/logo.webp";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { FloatingActions } from "@/components/site/assistant";
import { CartDrawer } from "@/components/site/cart-drawer";
import { CtaBand, Footer } from "@/components/site/footer";
import { Header, TopBar } from "@/components/site/header";
import { SearchDialog } from "@/components/site/search";
import { ErrorPage, NotFoundPage } from "@/components/site/status-pages";
import { hydrateStores } from "@/stores";

function SiteLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    hydrateStores();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only z-[100] rounded-full bg-cta px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <TopBar />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <CtaBand />
        <Footer />
        <CartDrawer />
        <SearchDialog />
        <FloatingActions />
        <Toaster
          position="bottom-left"
          toastOptions={{
            classNames: {
              toast: "!rounded-2xl !border-border !shadow-lift !font-sans",
              title: "!font-bold",
              actionButton: "!bg-cta !rounded-full !font-semibold",
            },
          }}
        />
      </div>
    </MotionConfig>
  );
}

function NotFoundComponent() {
  return <NotFoundPage />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <ErrorPage
      onRetry={() => {
        router.invalidate();
        reset();
      }}
    />
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#072F6B" },
      { title: "Detroit Computer" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Saira+Condensed:wght@600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoUrl, type: "image/webp" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    </QueryClientProvider>
  );
}
