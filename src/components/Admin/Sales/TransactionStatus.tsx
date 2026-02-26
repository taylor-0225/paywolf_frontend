"use client";
import React from "react";
import {InvoiceState} from "@/types";
import {
    getTransactionStatusColor,
    getTransactionStatusLabel
} from "@/utils/common";

interface Props {
    status: InvoiceState
}

export default function TransactionStatus({status}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white inline-block" style={{
        fontSize: "11px",
        lineHeight: "17px",
        fontWeight: 600,
        background: getTransactionStatusColor(status)
    }}>{getTransactionStatusLabel(status)}</div>
}