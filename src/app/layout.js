import { Inter } from "next/font/google";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import Providers from "../providers/providers";
import { SessionProvider } from "next-auth/react";
import GlobalAuthWatcher from "../components/GlobalAuthWatcher";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Ferretería Texcoco",
  description: "Ferretería Texcoco",
  icons: {
    icon: "/iso_texcoco.svg",
  },
};

// No auth() here: it reads cookies, which makes every page dynamic (the static
// product, category and brand pages included) and writes the whole session,
// access token included, into the HTML of public pages. SessionProvider
// resolves the session in the browser; the middleware still protects routes.
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <AppRouterCacheProvider>
          {/* Re-reading the session every 15 minutes and when the tab regains
              focus is how an open tab finds out that the user logged out in
              another one. */}
          <SessionProvider refetchOnWindowFocus refetchInterval={900}>
            <Providers>
              <GlobalAuthWatcher />
              {children}
              <Analytics debug={false} />
              <SpeedInsights debug={false} />
            </Providers>
          </SessionProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
