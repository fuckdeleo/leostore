"use client";

import {useEffect, useMemo} from "react";
import {useRouter} from "next/navigation";
import {useTelegram} from "@/providers/telegram-provider";
import {useAppContext} from "@/providers/context-provider";

export default function HomePage() {
    const router = useRouter();
    const {user, webApp} = useTelegram();
    const {state} = useAppContext();

    useEffect(() => {
        if (!webApp) return;
        webApp.BackButton.hide();
        webApp.MainButton.hide();
        webApp.disableClosingConfirmation();
    }, [webApp]);

    const cartCount = useMemo(() => {
        return Array.from(state.cart.values()).reduce((sum, item) => sum + item.count, 0);
    }, [state.cart]);

    return (
        <div style={{maxWidth: 480, margin: "0 auto", padding: 16}}>
            <div style={{fontSize: 14, fontWeight: 700, marginBottom: 8, color: "var(--text-color)"}}>
                Привет{user?.first_name ? `, ${user.first_name}` : ""}!
            </div>
            <div style={{color: "var(--hint-color)", marginBottom: 16}}>
                Добро пожаловать в lèostore.
            </div>

            <div style={{display: "grid", gap: 10}}>
                <button onClick={() => router.push("/catalog")}>Открыть каталог</button>
                <button onClick={() => router.push("/cart")} disabled={cartCount === 0}>
                    Корзина {cartCount ? `(${cartCount})` : ""}
                </button>
            </div>
        </div>
    );
}

