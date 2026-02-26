"use client";
import React, { useEffect, useMemo, useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import ResultStatus from "@/components/Result/ResultStatus";
import ResultAction from "@/components/Result/ResultAction";
import ResultPlatform from "@/components/Result/ResultPlatform";
import { FileOpen, Search } from "@mui/icons-material";
import {
    Checkbox, CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import moment from "moment/moment";
import { styled } from "@mui/styles";
import { ScrapePlatformEnum, ScrapeStatusEnum, ScrapeType } from "@/types";
import ScrapingDlg from "@/components/Result/ScrapingDlg";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { useRouter } from "next/navigation";
import { downloadXlsx } from "@/utils/common";
import ResultType from "@/components/Result/ResultType";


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

export default function AllResults() {
    const router = useRouter();
    const [searchText, setSearchText] = useState("");
    const [results, setResults] = useState<Array<ScrapeType>>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        setLoading(true);

        Apis.getScrapes(currentPage).then((res) => {
            if (res.success) {
                const newRows = res.data.items;
                setResults([...results, ...newRows]);
                setTotalPages(res.data.totalPages);
            } else {
                toast.notify(res.error_message, {type: 'error'})
            }
            setLoading(false);
        }).catch((error: any) => {
            setLoading(false);
        })
    }, [currentPage])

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

    const onLoadMore = () => {
        setCurrentPage(currentPage + 1);
    }

    const filteredResults = useMemo(() => {
        // Filter by search text
        if (searchText) {
            const text = searchText.trim();
            return results.filter(i => i.country.includes(text) || i.keyword.includes(text) || (i.region && i.region.includes(text)));
        }
        return results;
    }, [searchText, results]);

    return (
        <div className="rounded-3xl bg-white sm:py-8 sm:px-10 px-2 py-8">
            <div className="flex justify-between items-center mb-4">
                <label className="title3">All Result</label>
                <div className="bg-white rounded-lg py-1 px-2 flex w-[200px] border-[1px]">
                    <Search className="text-grey-100"/>
                    <input id="search-text" className="outline-0 flex-grow text-md px-1"
value={searchText}
                           placeholder="Search" onChange={(event) => setSearchText(event.target.value)}/>
                </div>
            </div>
            <TableContainer component={Paper}>
                <Table sx={{minWidth: 700}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell><Checkbox/></StyledTableCell>
                            <StyledTableCell align="center">Type</StyledTableCell>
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
                        {filteredResults.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell><Checkbox/></StyledTableCell>
                                <StyledTableCell align="center"><ResultType
                                    searchType={row.scrapeType}/></StyledTableCell>
                                <StyledTableCell>{row.region ? `${row.region}, ${row.country}` : row.country}</StyledTableCell>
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
            <div className="mt-8 mb-4 text-center">
                {
                    loading ?
                        <CircularProgress
                            size={32}
                            disableShrink
                            sx={{color: "black"}}
                        /> :
                        totalPages > currentPage ?
                            <div className="title3 cursor-pointer" onClick={() => onLoadMore()}>Show More</div> : null
                }
            </div>
        </div>
    )
}