"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";
import LocaleSelection from "../locale-selection";

const Header = () => {
  // Navbar toggle
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => {
    setNavbarOpen(!navbarOpen);
  };

  // Sticky Navbar
  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => {
    if (window.scrollY >= 80) {
      setSticky(true);
    } else {
      setSticky(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => window.removeEventListener("scroll", handleStickyNavbar); // Clean up the listener
  }, []);

  // submenu handler
  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index) => {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  };

  const usePathName = usePathname();

  return (
    <>
      <header
        className={`header left-0 top-0 z-40 flex w-full items-center ${
          sticky
            ? "fixed z-[9999] bg-white !bg-opacity-80 shadow-sticky backdrop-blur-sm transition dark:bg-gray-dark dark:shadow-sticky-dark"
            : "absolute bg-transparent"
        }`}
      >
        <div className="container">
          <div className="relative -mx-4 flex items-center justify-between">
            <div className="flex items-center w-60 max-w-full px-4 xl:mr-12">
              <Link
                href="/"
                className={`header-logo flex items-center ${
                  sticky ? "py-5 lg:py-2" : "py-8"
                }`}
              >
                <Image
                  src="/images/logo/xn-logo.png"
                  alt="logo"
                  width={50} 
                  height={50} 
                  className="dark:hidden"
                />
                <Image
                  src="/images/logo/xn-logo.png"
                  alt="logo"
                  width={60} // Adjust size as needed
                  height={60} // Adjust size as needed
                  className="hidden w-full dark:block"
                />
                <span className="ml-3 text-base sm:text-2xl font-medium whitespace-nowrap text-black dark:text-black">
                  ExtraNonce Ltd
                </span>
              </Link>
            </div>
            <div className="flex w-full items-center justify-end px-4">
              <div>
                <LocaleSelection />
              </div>
              
                {/* <div><ThemeToggler /></div> */}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
