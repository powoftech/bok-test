import {
  Noto_Sans as FontSans,
  Playfair_Display as FontHeading,
} from "next/font/google"

import { cn } from "./utils"

const fontHeading = FontHeading({
  subsets: ["latin"],
  variable: "--font-heading",
})

const fontSans = FontSans({ subsets: ["latin"], variable: "--font-sans" })

export const fontVariables = cn(fontSans.variable, fontHeading.variable)
