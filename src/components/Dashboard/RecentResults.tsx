"use client";
import React from "react";
import { FileOpen } from "@mui/icons-material";
import ResultStatus from "@/components/Result/ResultStatus";
import ResultAction from "@/components/Result/ResultAction";
import ResultPlatform from "@/components/Result/ResultPlatform";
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
import { ScrapeType } from "@/types";
import { useRouter } from "next/navigation";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { downloadXlsx } from "@/utils/common";

const StyledTableCell = styled(TableCell)(({theme}) => ({
    [`&.${tableCellClasses.head}`]: {
        color: '#99B2C6',
        fontSize: 14,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 15,
    },
}));

const StyledTableRow = styled(TableRow)(({theme}) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: '#f3f3f3',
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

function RecentResults({ scraps }: {scraps: Array<ScrapeType>}) {
    const router = useRouter();

    const onExport = async () => {
        const res = await Apis.getScrapeDownloadFile();
        if (res.success) {
            downloadXlsx(res.data, `scrapes_${Date.now()}.xlsx`);
        } else {
            toast.notify(res.error_message, { type: "error" });
        }
    }

    async function onDownload(id: number) {
        const res = await Apis.getScrapeItemsDownloadFile(id);
        if (res.success) {
            downloadXlsx(res.data, `scrape_${id}_${Date.now()}.xlsx`);
        } else {
            toast.notify(res.error_message, { type: "error" });
        }
    }

    function onView(id: number) {
        router.push(`/dashboard/results/${id}`);
    }

    return (
        <div className="rounded-3xl bg-white p-4 md:py-6 md:px-10">
            <div className="flex justify-between items-center mb-4">
                <label className="title3">Latest Result</label>
                <button className="bg-black-100 py-2 px-8 text-white rounded-2xl headline" onClick={onExport}><FileOpen className="mr-1"/>Export
                </button>
            </div>
            <TableContainer component={Paper}>
                <Table sx={{minWidth: 700}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell><Checkbox /></StyledTableCell>
                            <StyledTableCell>Location</StyledTableCell>
                            <StyledTableCell>Keyword</StyledTableCell>
                            <StyledTableCell align="center">Date</StyledTableCell>
                            <StyledTableCell align="right">Leads</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                            <StyledTableCell align="center">Download</StyledTableCell>
                            <StyledTableCell align="center">View</StyledTableCell>
                            <StyledTableCell align="center">Platform</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {scraps.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell><Checkbox /></StyledTableCell>
                                <StyledTableCell>{row.country}</StyledTableCell>
                                <StyledTableCell>{row.keyword}</StyledTableCell>
                                <StyledTableCell
                                    align="center">{moment(row.createdAt).format("DD/MM/YYYY")}</StyledTableCell>
                                <StyledTableCell align="right">{row.total}</StyledTableCell>
                                <StyledTableCell align="center"><ResultStatus status={row.status}/></StyledTableCell>
                                <StyledTableCell align="center"><ResultAction label="Download"
                                                                              onClick={() => onDownload(row.id)}/></StyledTableCell>
                                <StyledTableCell align="center"><ResultAction label="View"
                                                                              onClick={() => onView(row.id)}/></StyledTableCell>
                                <StyledTableCell align="center"><ResultPlatform
                                    platform={row.platform}/></StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    )
}

export default RecentResults;