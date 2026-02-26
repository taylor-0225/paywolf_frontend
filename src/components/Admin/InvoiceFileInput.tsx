import React from "react";
import {MenuItem, Select} from "@mui/material";
import {styled} from "@mui/styles";
import {InvoiceState} from "@/types";
import {
    Cancel,
    DoNotDisturbOn,
    Paid,
    Pending
} from "@mui/icons-material";

interface Props {
    file: any;
    onSelect: (file: any) => void;
    required?: boolean;
}

export default function InvoiceFileInput({file, onSelect, required = true}: Props) {
    return (
        <div className={"w-full rounded-xl bg-white"}>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black", fontFamily: "Inter"}} htmlFor="invoice-file-select">
                Invoice
            </label>
            <input
                id="invoice-file-select"
                className="w-full mt-1"
                type="file"
                onChange={(event) => {
                    const files = event.target.files;
                    if (files && files.length) {
                        onSelect(files[0])
                    }
                }}
                accept="application/pdf"
                required={required}
            />
        </div>
    );
}