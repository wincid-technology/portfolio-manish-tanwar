import "./globals.css";
import Navbar from "@/Compos/Navbar";
import Footer from "@/Compos/Footer";
import SmoothScroll from "@/othercomponents/SmoothScroll";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Manish Tanwar - Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Toaster
          position="top-center"
          toastOptions={{
            className: 'z-[9999]',
            style: { background: '#fff', color: 'black' },
          }}
        />
        <SmoothScroll>
          <Navbar />
          {children}

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
