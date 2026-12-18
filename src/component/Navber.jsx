"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiBriefcase, FiSun, FiMoon } from "react-icons/fi";
import { signOut, useSession } from "@/lib/auth-client";
import { usePathname, useRouter } from "next/navigation";

const Avatar = ({ user }) =>
  user.image ? (
    <img
      src={user.image}
      alt={user.name || "User"}
      className="h-9 w-9 rounded-full object-cover ring-2 ring-[#6254ff] ring-offset-2 ring-offset-black"
    />
  ) : (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6254ff] to-[#9d4edd] text-sm font-semibold text-white ring-2 ring-white/20">
      {user.name?.charAt(0).toUpperCase() || "U"}
    </div>
  );

const ThemeToggle = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    title={theme === "dark" ? "Light mode" : "Dark mode"}
    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white/70 text-lg text-amber-500 shadow-sm transition hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
  >
    {theme === "dark" ? <FiSun /> : <FiMoon className="text-[#6254ff]" />}
  </button>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setTheme] = useState(() =>
    typeof document !== "undefined" &&
    !document.documentElement.classList.contains("dark")
      ? "light"
      : "dark"
  );

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("hireloop-theme", next);
    } catch (error) {}
  };


  const handleLogout = async () => {
    try {
      await signOut();
      router.refresh();
      router.push("/signIn");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinks = [
    { name: "Jobs", href: "/jobs" },
    { name: "Company", href: "/companies" },
    { name: "Pricing", href: "/pricing" },
  ];

  const linkClass = (href) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      pathname === href
        ? "bg-[#6254ff]/10 text-[#6254ff] dark:bg-white/10 dark:text-white"
        : "text-gray-600 hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/80 dark:border-white/10 dark:bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 md:px-10 lg:px-16">
        {/* Logo - Left Side */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6254ff] to-[#9d4edd] text-white shadow-lg shadow-[#6254ff]/40">
            <FiBriefcase className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-gray-900 dark:text-white">hire</span>
            <span className="bg-gradient-to-r from-[#8b7fff] to-orange-400 bg-clip-text text-transparent">
              loop
            </span>
          </span>
        </Link>

        {/* Desktop Navigation - Right Side */}
        <div className="hidden items-center gap-1.5 md:flex">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className={linkClass(link.href)}>
              {link.name}
            </Link>
          ))}

          <span className="mx-2 h-6 w-px bg-gray-200 dark:bg-white/10" aria-hidden="true" />

          <ThemeToggle theme={theme} onToggle={toggleTheme} />

          {user ? (
            <>
              <Link href="/dashboard" className={linkClass("/dashboard")}>
                Dashboard
              </Link>
              <Avatar user={user} />

              <button
                onClick={handleLogout}
                className="ml-1 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-gray-400 hover:bg-gray-900/5 hover:text-gray-900 dark:border-white/20 dark:text-gray-300 dark:hover:border-white/40 dark:hover:bg-white/5 dark:hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/signIn" className={linkClass("/signIn")}>
                Sign In
              </Link>

              <Link
                href="/signUp"
                className="ml-1 rounded-full bg-gradient-to-r from-[#6254ff] to-[#8b5cf6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#6254ff]/40 transition hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile: Avatar + Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          {user && <Avatar user={user} />}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white/70 text-xl text-gray-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="w-full border-t border-gray-200 bg-white/95 dark:border-white/10 dark:bg-black/90 px-5 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    pathname === link.href
                      ? "bg-[#6254ff]/10 text-[#6254ff] dark:bg-white/10 dark:text-white"
                      : "text-gray-600 hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {user ? (
              <>
                <li>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      handleLogout();
                    }}
                    className="block w-full rounded-xl border border-gray-300 px-5 py-3 text-center text-sm font-medium text-gray-600 transition hover:border-gray-400 hover:text-gray-900 dark:border-white/20 dark:text-gray-300 dark:hover:border-white/40 dark:hover:text-white"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/signIn"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
                  >
                    Sign In
                  </Link>
                </li>

                <li>
                  <Link
                    href="/signUp"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl bg-gradient-to-r from-[#6254ff] to-[#8b5cf6] px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-[#6254ff]/40 transition hover:brightness-110"
                  >
                    Get Started
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
