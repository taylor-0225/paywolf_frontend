"use client";
import React from "react";
import {getRoleColor, getRoleLabel} from "@/utils/common";
import {RoleEnum} from "@/types";

interface Props {
    role: RoleEnum
}

export default function CustomerRole({role}: Props) {
    return <div className="rounded-lg px-4 py-1 text-white inline-block" style={{
        fontSize: "11px",
        lineHeight: "17px",
        fontWeight: 600,
        background: getRoleColor(role)
    }}>{getRoleLabel(role)}</div>
}
