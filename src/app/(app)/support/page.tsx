"use client";

import {useEffect} from "react";
import {useTelegram} from "@/providers/telegram-provider";

export default function SupportPage() {
    const {webApp} = useTelegram();

    useEffect(() => {
        if (!webApp) return;
        webApp.BackButton.hide();
        webApp.MainButton.hide();
        webApp.disableClosingConfirmation();
    }, [webApp]);

    return (
        <div style={{maxWidth: 480, margin: "0 auto", padding: 16}}>
            <div style={{fontSize: 14, fontWeight: 700, marginBottom: 8, color: "var(--text-color)"}}>
                Поддержка
            </div>
            <div style={{color: "var(--hint-color)"}}>
                Напиши нам в Telegram: <span style={{color: "var(--accent-color)"}}>@leostore_support</span>
            </div>
        </div>
    );
}

