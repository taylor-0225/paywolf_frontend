"use client";
import React from "react";
import {PaymentMethod} from "@/types";
import {AccountBalance, CreditCardSharp, CurrencyBitcoin} from "@mui/icons-material";

interface Props {
    method: PaymentMethod
}

export default function TransactionPaymentMethod({method}: Props) {
    const paymentMethods = {
        [PaymentMethod.WireTransfer]: {text: "Wire", icon: <AccountBalance/>},
        [PaymentMethod.Card]: {text: "Card", icon: <CreditCardSharp/>},
        [PaymentMethod.Crypto]: {text: "Crypto", icon: <CurrencyBitcoin/>}
    };

    const m = paymentMethods[method];

    return <div className="flex items-center py-1 px-2 gap-2">
        {m.icon}
        {m.text}
    </div>
}