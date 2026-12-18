import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navber from "@/component/Navber";
import Footer from "@/component/Footer";
import { ToastContainer } from "react-toastify";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HireLoop - Find Your Dream Job",
  description: "HireLoop connects job seekers and employers with smart job search, company profiles and recruiter tools.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme='dark'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      <Navber/>
        {children}
        <ToastContainer/>
        <Footer/>
        </body>
    </html>
  );
}
