import React from "react";
import { ScrapeStatusType } from "@/types";
import { getResultStatusColor, getResultStatusLabel } from "@/utils/common";

interface Props {
    label: string;
    onClick: () => void;
}

export default function ResultAction({label, onClick}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white cursor-pointer inline-block"
                style={{fontSize: "11px", lineHeight: "17px", fontWeight: 600, background: 'black'}}
                onClick={() => onClick()}>{label}</div>
}