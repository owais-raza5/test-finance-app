import { Poppins } from "next/font/google";
import { ConfigProvider } from "antd";
import { theme } from "../theme";
import AntComponentsRegistry from "./lib/antdRegistry";
import { ThemeWrapper } from "./lib/theme-wrapper";
import "./styles/globals.css";
import { Providers } from "./redux/provider";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--poppins",
});

export const metadata = {
  title: "Financial App",
  description: "Financial app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Providers>
          <ConfigProvider theme={theme}>
            <ThemeWrapper>
              <AntComponentsRegistry>{children}</AntComponentsRegistry>
            </ThemeWrapper>
          </ConfigProvider>
        </Providers>
      </body>
    </html>
  );
}
