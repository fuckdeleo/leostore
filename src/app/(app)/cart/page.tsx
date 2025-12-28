"use client";

import {useCallback, useEffect, useMemo} from "react";
import {useRouter} from "next/navigation";
import OrderOverview from "@/components/order-overview";
import ProductOverview from "@/components/product-overview";
import {useTelegram} from "@/providers/telegram-provider";
import {useAppContext} from "@/providers/context-provider";

export default function CartPage() {
    const router = useRouter();
    const {webApp, user} = useTelegram();
    const {state, dispatch} = useAppContext();

    const mainClass = useMemo(() => {
        return `${state.mode}-mode`;
    }, [state.mode]);

    const handleCheckout = useCallback(async () => {
        if (!webApp) return;

        webApp.MainButton.showProgress();
        const invoiceSupported = webApp.isVersionAtLeast("6.1");
        const items = Array.from(state.cart.values()).map((item) => ({
            id: item.product.id,
            count: item.count,
        }));

        const body = JSON.stringify({
            userId: user?.id,
            chatId: webApp.initDataUnsafe.chat?.id,
            invoiceSupported,
            comment: state.comment,
            shippingZone: state.shippingZone,
            items,
        });

        try {
            const res = await fetch("api/orders", {method: "POST", body});
            const result = await res.json();

            if (invoiceSupported) {
                webApp.openInvoice(result.invoice_link, function (status) {
                    webApp.MainButton.hideProgress();
                    if (status === "paid") {
                        webApp.close();
                    } else if (status === "failed") {
                        webApp.HapticFeedback.notificationOccurred("error");
                    } else {
                        webApp.HapticFeedback.notificationOccurred("warning");
                    }
                });
            } else {
                webApp.showAlert("Некоторые функции недоступны. Обновите Telegram.");
                webApp.MainButton.hideProgress();
            }
        } catch (_) {
            webApp.showAlert("Ошибка при оформлении заказа.");
            webApp.MainButton.hideProgress();
        }
    }, [webApp, state.cart, state.comment, state.shippingZone, user?.id]);

    useEffect(() => {
        // entering cart should show order overview
        dispatch({type: "order"});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!webApp) return;

        const onBack = () => {
            if (state.mode === "item") {
                dispatch({type: "order"});
                return;
            }
            router.push("/catalog");
        };

        webApp.BackButton.onClick(onBack);
        webApp.BackButton.show();

        return () => {
            webApp.BackButton.offClick(onBack);
        };
    }, [webApp, state.mode, dispatch, router]);

    useEffect(() => {
        if (!webApp) return;

        webApp.MainButton.setParams({text_color: "#fff", color: "#31b545"});
        webApp.MainButton.setText("ОФОРМИТЬ");

        const onMain = () => handleCheckout();
        webApp.MainButton.onClick(onMain);

        if (state.cart.size > 0) {
            webApp.MainButton.show();
            webApp.enableClosingConfirmation();
        } else {
            webApp.MainButton.hide();
            webApp.disableClosingConfirmation();
        }

        return () => {
            webApp.MainButton.offClick(onMain);
        };
    }, [webApp, handleCheckout, state.cart.size]);

    return (
        <div className={mainClass}>
            <OrderOverview/>
            <ProductOverview/>
        </div>
    );
}

