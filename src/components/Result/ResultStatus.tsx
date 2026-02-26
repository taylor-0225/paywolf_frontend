"use client";
import React from "react";
import { ScrapeStatusType } from "@/types";
import { getResultStatusColor, getResultStatusLabel } from "@/utils/common";

interface Props {
    status: ScrapeStatusType
}

export default function ResultStatus({status}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white inline-block" style={{
        fontSize: "11px",
        lineHeight: "17px",
        fontWeight: 600,
        background: getResultStatusColor(status)
    }}>{getResultStatusLabel(status)}</div>
}