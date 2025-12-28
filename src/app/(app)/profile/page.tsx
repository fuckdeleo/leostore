"use client";

import {useEffect} from "react";
import {useTelegram} from "@/providers/telegram-provider";

export default function ProfilePage() {
    const {user, webApp} = useTelegram();

    useEffect(() => {
        if (!webApp) return;
        webApp.BackButton.hide();
        webApp.MainButton.hide();
        webApp.disableClosingConfirmation();
    }, [webApp]);

    return (
        <div style={{maxWidth: 480, margin: "0 auto", padding: 16}}>
            <div style={{fontSize: 14, fontWeight: 700, marginBottom: 8, color: "var(--text-color)"}}>
                Профиль
            </div>

            {!user ? (
                <div style={{color: "var(--hint-color)"}}>
                    Профиль доступен внутри Telegram.
                </div>
            ) : (
                <div style={{display: "grid", gap: 8, color: "var(--text-color)"}}>
                    <div>
                        <span style={{color: "var(--hint-color)"}}>Имя:</span> {user.first_name}{" "}
                        {user.last_name || ""}
                    </div>
                    {user.username ? (
                        <div>
                            <span style={{color: "var(--hint-color)"}}>Username:</span> @{user.username}
                        </div>
                    ) : null}
                    <div>
                        <span style={{color: "var(--hint-color)"}}>Telegram ID:</span> {user.id}
                    </div>
                </div>
            )}
        </div>
    );
}

