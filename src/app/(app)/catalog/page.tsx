"use client";

import {useCallback, useEffect, useMemo} from "react";
import {useRouter} from "next/navigation";
import StoreFront from "@/components/store-front";
import ProductOverview from "@/components/product-overview";
import {useTelegram} from "@/providers/telegram-provider";
import {useAppContext} from "@/providers/context-provider";

export default function CatalogPage() {
    const router = useRouter();
    const {webApp} = useTelegram();
    const {state, dispatch} = useAppContext();

    const hasCart = state.cart.size > 0;

    const mainClass = useMemo(() => {
        // storefront-mode is "default"; item-mode triggers product overlay CSS
        return `${state.mode}-mode`;
    }, [state.mode]);

    const goToCart = useCallback(() => router.push("/cart"), [router]);

    useEffect(() => {
        // entering catalog should show product grid
        dispatch({type: "storefront"});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!webApp) return;

        const onBack = () => {
            if (state.mode === "item") {
                dispatch({type: "storefront"});
                return;
            }
            webApp.BackButton.hide();
        };

        webApp.BackButton.onClick(onBack);

        if (state.mode === "item") webApp.BackButton.show();
        else webApp.BackButton.hide();

        return () => {
            webApp.BackButton.offClick(onBack);
        };
    }, [webApp, state.mode, dispatch]);

    useEffect(() => {
        if (!webApp) return;

        webApp.MainButton.setParams({text_color: "#fff", color: "#31b545"});

        const onMain = () => goToCart();
        webApp.MainButton.onClick(onMain);

        if (hasCart) {
            webApp.MainButton.setText("КОРЗИНА");
            webApp.MainButton.show();
            webApp.enableClosingConfirmation();
        } else {
            webApp.MainButton.hide();
            webApp.disableClosingConfirmation();
        }

        return () => {
            webApp.MainButton.offClick(onMain);
        };
    }, [webApp, hasCart, goToCart]);

    return (
        <div className={mainClass}>
            <StoreFront/>
            <ProductOverview/>
        </div>
    );
}

