"use client";
import React from "react";
import { getCustomerStatusColor, getCustomerStatusLabel } from "@/utils/common";

interface Props {
    active: boolean
}

export default function CustomerStatus({active}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white inline-block" style={{
        fontSize: "11px",
        lineHeight: "17px",
        fontWeight: 600,
        background: getCustomerStatusColor(active)
    }}>{getCustomerStatusLabel(active)}</div>
}
