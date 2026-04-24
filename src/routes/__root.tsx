import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sarah Abbas — Portfolio 2026" },
      { name: "description", content: "Bridging industry and academia in semiconductor design. Open to PhD positions across GCC & MENA." },
      { name: "author", content: "Sarah Abbas" },
      { property: "og:title", content: "Sarah Abbas — Portfolio 2026" },
      { property: "og:description", content: "Bridging industry and academia in semiconductor design. Open to PhD positions across GCC & MENA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Sarah Abbas — Portfolio 2026" },
      { name: "twitter:description", content: "Bridging industry and academia in semiconductor design. Open to PhD positions across GCC & MENA." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1618fc31-92c3-4217-8067-b62d596e2509/id-preview-c14a9c94--c8fd51da-6feb-4840-9a0c-f07747118ce1.lovable.app-1777066217313.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1618fc31-92c3-4217-8067-b62d596e2509/id-preview-c14a9c94--c8fd51da-6feb-4840-9a0c-f07747118ce1.lovable.app-1777066217313.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
  return <Outlet />;
}
