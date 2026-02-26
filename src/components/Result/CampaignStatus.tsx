"use client";
import React from "react";
import {CampaignStatusType} from "@/types";
import {
    getCampaignStatusColor,
    getCampaignStatusLabel
} from "@/utils/common";

interface Props {
    status: CampaignStatusType
}

export default function CampaignStatus({status}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white inline-block" style={{
        fontSize: "11px",
        lineHeight: "17px",
        fontWeight: 600,
        background: getCampaignStatusColor(status)
    }}>{getCampaignStatusLabel(status)}</div>
}