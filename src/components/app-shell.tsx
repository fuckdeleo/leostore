"use client";

import {PropsWithChildren, useEffect, useMemo, useRef} from "react";
import {usePathname, useRouter} from "next/navigation";

const TABS: Array<{
    path: "/home" | "/catalog" | "/cart" | "/support" | "/profile";
    label: string;
    ariaLabel: string;
    icon: "home" | "grid" | "cart" | "help" | "user";
}> = [
    {path: "/home", label: "Главная", ariaLabel: "Главная", icon: "home"},
    {path: "/catalog", label: "Каталог", ariaLabel: "Каталог", icon: "grid"},
    {path: "/cart", label: "Корзина", ariaLabel: "Корзина", icon: "cart"},
    {path: "/support", label: "Поддержка", ariaLabel: "Поддержка", icon: "help"},
    {path: "/profile", label: "Профиль", ariaLabel: "Профиль", icon: "user"},
];

function Icon({name}: { name: (typeof TABS)[number]["icon"] }) {
    switch (name) {
        case "home":
            return (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                        d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V12H9v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />
                </svg>
            );
        case "grid":
            return (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                </svg>
            );
        case "cart":
            return (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M9 21h.01" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M20 21h.01" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                </svg>
            );
        case "help":
            return (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path
                        d="M9.09 9a3 3 0 1 1 5.82 1c0 2-3 3-3 3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M12 17h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
            );
        case "user":
            return (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
            );
    }
}

export default function AppShell({children}: PropsWithChildren) {
    const router = useRouter();
    const pathname = usePathname();
    const tabbarRef = useRef<HTMLElement | null>(null);

    const activeIndex = useMemo(() => {
        const idx = TABS.findIndex((t) => pathname === t.path);
        return idx >= 0 ? idx : 0;
    }, [pathname]);

    useEffect(() => {
        const el = tabbarRef.current;
        if (!el) return;
        el.style.setProperty("--active-index", String(activeIndex));
    }, [activeIndex]);

    return (
        <div className="app">
            <header className="header" aria-label="Заголовок">
                <div className="header__title">lèostore</div>
            </header>

            <main className="main" role="main">
                {children}
            </main>

            <nav ref={(n) => (tabbarRef.current = n)} className="tabbar" aria-label="Навигация">
                {TABS.map((tab) => {
                    const isActive = pathname === tab.path;
                    return (
                        <button
                            key={tab.path}
                            className={`tab ${isActive ? "tab--active" : ""}`}
                            type="button"
                            aria-label={tab.ariaLabel}
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => router.push(tab.path)}
                        >
                            <span className="tab__icon">
                                <Icon name={tab.icon}/>
                            </span>
                            <span className="tab__label">{tab.label}</span>
                        </button>
                    );
                })}
                <div className="tabbar__active-indicator" aria-hidden="true"/>
            </nav>

            <div id="toast" className="toast" role="status" aria-live="polite"/>
        </div>
    );
}

