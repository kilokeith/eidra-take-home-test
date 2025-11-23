import localFont from "next/font/local";

// Amazon Ember Display font family
export const sfPro = localFont({
  src: [
    {
      path: "../../public/fonts/SF-Pro-Display-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro-display",
  preload: true,
  display: "swap",
});
