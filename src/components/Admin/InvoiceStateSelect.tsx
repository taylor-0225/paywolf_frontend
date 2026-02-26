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
    state: InvoiceState;
    onSelect: (state: InvoiceState) => void;
    className?: String;
    textStyle?: any;
}

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function InvoiceStateSelect({state, onSelect, className = "", textStyle = {}}: Props) {
    const states = [
        { text: "In Progress", value: InvoiceState.InProgress, icon: <Pending /> },
        { text: "Canceled", value: InvoiceState.Canceled, icon: <Cancel /> },
        { text: "Paid", value: InvoiceState.Paid, icon: <Paid /> },
        { text: "Failed", value: InvoiceState.Failed, icon: <DoNotDisturbOn /> }
    ];

    return (
        <div className={"w-full rounded-xl bg-white"}>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black", fontFamily: "Inter", ...textStyle}} htmlFor="invoice-state-select">
                Invoice State
            </label>
            <CustomSelect
                id="invoice-state-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as InvoiceState)}
                size="small"
                value={state}
                required
            >
                {
                    states.map(state => <MenuItem key={state.value} value={state.value}>
                        <div className="flex items-center py-1 px-2 gap-2">
                            {state.icon}
                            {state.text}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}