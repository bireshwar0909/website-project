import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/helping_components/ThemeProvider";
import ThemeSwitcher from "@/helping_components/ThemeSwitcher";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Toaster position="top-center" />
          {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}