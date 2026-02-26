"use client";
import React, { useEffect, useState } from "react";
import {
    Checkbox,
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import { styled } from "@mui/styles";
import moment from "moment";
import { TransactionType } from "@/types";
import TransactionStatus from "@/components/Admin/Sales/TransactionStatus";
import TransactionAction from "@/components/Admin/Sales/TransactionAction";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import {UPLOAD_URL} from "@/config";

const StyledTableCell = styled(TableCell)(({theme}) => ({
    [`&.${tableCellClasses.head}`]: {
        color: '#99B2C6',
        fontSize: 14,
        padding: "8px",
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 15,
        borderBottom: "unset",
        padding: "8px",
    },
}));

const StyledTableRow = styled(TableRow)(({theme}) => ({
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

function LatestTransactions() {
    const [list, setList] = useState<Array<TransactionType>>([]);

    useEffect(() => {
        Apis.getRecentSales().then(res => {
            if (res.success) {
                setList(res.data);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, []);

    async function onDetail(invoiceId: string) {
        const res = await Apis.getInvoiceUrl(invoiceId);
        if (res.success) {
            let url = res.data;
            if (!url) {
                return toast.notify("Empty invoice", {type: "error"});
            }

            if (url.indexOf("https://") != 0) {
                url = UPLOAD_URL + url;
            }

            window.open(url, "_blank", "noreferrer")
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
    }

    return (
        <div className="rounded-3xl bg-white sm:py-6 sm:px-10 py-4 px-2">
            <div className="mb-4">
                <label className="title3">Latest Transaction</label>
            </div>
            <TableContainer component={Paper} className="overflow-x-auto" sx={{ background: "unset", boxShadow: "unset" }}>
                <Table aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell><Checkbox/></StyledTableCell>
                            <StyledTableCell>Invoice No.</StyledTableCell>
                            <StyledTableCell align="center">Date</StyledTableCell>
                            <StyledTableCell align="center">Price</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                            <StyledTableCell align="center">Option</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {list.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell><Checkbox/></StyledTableCell>
                                <StyledTableCell>{row.invoiceId.substring(0, 12) + "..."}</StyledTableCell>
                                <StyledTableCell
                                    align="center">{moment(row.billingDate).format("DD/MM/YYYY")}</StyledTableCell>
                                <StyledTableCell align="center"><span
                                    className={row.amount >= 0 ? "text-success" : "text-red"}>{row.amount >= 0 ? `+$${row.amount}` : `-$${-row.amount}`}</span></StyledTableCell>
                                <StyledTableCell align="center"><TransactionStatus
                                    status={row.status}/></StyledTableCell>
                                <StyledTableCell align="center"><TransactionAction label="Download"
                                                                                   onClick={() => onDetail(row.invoiceId)}/></StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}

export default LatestTransactions;