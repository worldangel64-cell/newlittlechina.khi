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
      { title: "New Little China Restaurant" },
      {
        name: "description",
        content:
          "Chinese restaurant in Karachi for dine-in, takeout, delivery, and group celebrations.",
      },
      { name: "author", content: "Lovable" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "New Little China Restaurant" },
      { name: "twitter:title", content: "New Little China Restaurant" },
      { name: "description", content: "Build professional restaurant websites with online menus and ordering capabilities." },
      { property: "og:description", content: "Build professional restaurant websites with online menus and ordering capabilities." },
      { name: "twitter:description", content: "Build professional restaurant websites with online menus and ordering capabilities." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4a1c189e-5630-4fcf-8408-ff87d6054ea9/id-preview-3274ef1c--d7f3b1bf-f2f4-4892-b11c-b4c915d4528d.lovable.app-1777815427933.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4a1c189e-5630-4fcf-8408-ff87d6054ea9/id-preview-3274ef1c--d7f3b1bf-f2f4-4892-b11c-b4c915d4528d.lovable.app-1777815427933.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "canonical",
        href: "https://id-preview--d7f3b1bf-f2f4-4892-b11c-b4c915d4528d.lovable.app/",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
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

function RootComponent() {
  return <Outlet />;
}
