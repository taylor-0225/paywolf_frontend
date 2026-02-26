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
import moment from "moment";
import React, { useEffect, useState } from "react";
import { styled } from "@mui/styles";
import { SaveAlt } from "@mui/icons-material";
import { TransactionType } from "@/types";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import {UPLOAD_URL} from "@/config";
import TransactionStatus from "@/components/Admin/Sales/TransactionStatus";
import TransactionPaymentMethod from "@/components/Admin/Sales/TransactionPaymentMethod";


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

export function BillingHistory({mode}: {mode: string}) {
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [list, setList] = useState<Array<TransactionType>>([]);

    useEffect(() => {
        Apis.getSalesClientHistory(mode, page).then(res => {
            if (res.success) {
                setList(res.data.items);
                setTotalPages(res.data.totalPages);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, [mode, page]);

    async function onDownload (invoiceId: string) {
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
        <div className="py-4">
            <TableContainer component={Paper} sx={{ background: "unset", boxShadow: "unset" }}>
                <Table sx={{minWidth: 550}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Date</StyledTableCell>
                            <StyledTableCell>Customer</StyledTableCell>
                            <StyledTableCell align="center">Amount</StyledTableCell>
                            <StyledTableCell align="center">Credits Amount</StyledTableCell>
                            <StyledTableCell align="center">Invoice</StyledTableCell>
                            <StyledTableCell align="center">Payment Method</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {list.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell>{moment(row.billingDate).format("MMM DD, YYYY")}</StyledTableCell>
                                <StyledTableCell>{(row.user.firstName ?? "") + " " + (row.user.lastName ?? "")}</StyledTableCell>
                                <StyledTableCell align="center">${row.amount}</StyledTableCell>
                                <StyledTableCell align="center">{row.creditsAmount}</StyledTableCell>
                                <StyledTableCell align="center"><button onClick={() => onDownload(row.invoiceId)}><SaveAlt /> PDF </button></StyledTableCell>
                                <StyledTableCell align="center"><TransactionPaymentMethod method={row.paymentMethod} /></StyledTableCell>
                                <StyledTableCell align="center"><TransactionStatus status={row.status}/></StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    )
}

export function AdminBillingHistory({mode}: {mode: string}) {
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [list, setList] = useState<Array<TransactionType>>([]);

    useEffect(() => {
        Apis.getSalesHistory(mode, page).then(res => {
            if (res.success) {
                setList(res.data.items);
                setTotalPages(res.data.totalPages);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, [mode, page]);

    async function onDownload (invoiceId: string) {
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
        <div className="py-4 sm:px-6">
            <TableContainer component={Paper} sx={{ background: "unset", boxShadow: "unset" }}>
                <Table sx={{minWidth: 550}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Date</StyledTableCell>
                            <StyledTableCell>Customer</StyledTableCell>
                            <StyledTableCell>Amount</StyledTableCell>
                            <StyledTableCell align="center">Credits Amount</StyledTableCell>
                            <StyledTableCell align="center">Invoice</StyledTableCell>
                            <StyledTableCell align="center">Payment Method</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {list.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell>{moment(row.billingDate).format("MMM DD, YYYY")}</StyledTableCell>
                                <StyledTableCell>{(row.user.firstName ?? "") + " " + (row.user.lastName ?? "")}</StyledTableCell>
                                <StyledTableCell>${row.amount}</StyledTableCell>
                                <StyledTableCell align="center">{row.creditsAmount}</StyledTableCell>
                                <StyledTableCell align="center"><button onClick={() => onDownload(row.invoiceId)}><SaveAlt /> PDF </button></StyledTableCell>
                                <StyledTableCell align="center"><TransactionPaymentMethod method={row.paymentMethod} /></StyledTableCell>
                                <StyledTableCell align="center"><TransactionStatus status={row.status}/></StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    )
}