"use client";
import React, {useEffect, useState} from "react";
import ResultAction from "@/components/Result/ResultAction";
import ResultPlatform from "@/components/Result/ResultPlatform";
import {
    Checkbox, CircularProgress, IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead, TablePagination,
    TableRow
} from "@mui/material";
import { styled } from "@mui/styles";
import moment from "moment";
import {LeadList} from "@/types";
import { useRouter } from "next/navigation";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {TablePaginationActions} from "@/components/Pagination/TablePaginationActions";
import {Delete} from "@mui/icons-material";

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

function SearchLists({ refresh }: {refresh: boolean}) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [leadLists, setLeadLists] = useState<Array<LeadList>>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [refreshInner, setRefreshInner] = useState(false);
    const [deleting, setDeleting] = useState<number | null>(null);

    useEffect(() => {
        setLoading(true);
        Apis.getLeadList(currentPage, 10).then((res) => {
            if (res.success) {
                setLeadLists(res.data.items);
                setTotalResults(res.data.totalResults);
            } else {
                toast.notify(res.error_message, {type: 'error'})
                setLoading(false);
            }
        }).catch((error: any) => {
            setLoading(false);
        })
    }, [refresh, currentPage, refreshInner]);


    const onDelete = async (id: number)=> {
        setDeleting(id);
        const res = await Apis.deleteLeadList(id);
        if (res.success) {
            setRefreshInner(!refreshInner);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
        setDeleting(null);
    }

    function onView(id: number) {
        router.push(`/dashboard/search/${id}`);
    }

    return (
        <div className="rounded-3xl bg-white p-4 md:py-6 md:px-10">
            <div className="flex justify-between items-center mb-4">
                <label className="title3">All Lists</label>
                {/*<button className="bg-black-100 py-2 px-8 text-white rounded-2xl headline" onClick={onExport}><FileOpen className="mr-1"/>Export*/}
                {/*</button>*/}
            </div>
            <TableContainer component={Paper}>
                <Table sx={{minWidth: 700}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Keyword</StyledTableCell>
                            <StyledTableCell>Location</StyledTableCell>
                            <StyledTableCell>Region</StyledTableCell>
                            <StyledTableCell align="center">Date</StyledTableCell>
                            <StyledTableCell align="right">Leads</StyledTableCell>
                            <StyledTableCell align="center">View</StyledTableCell>
                            <StyledTableCell align="center">Platform</StyledTableCell>
                            <StyledTableCell></StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {leadLists.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell>{row.listName}</StyledTableCell>
                                <StyledTableCell>{row.keyword}</StyledTableCell>
                                <StyledTableCell>{row.country}</StyledTableCell>
                                <StyledTableCell>{row.region}</StyledTableCell>
                                <StyledTableCell
                                    align="center">{moment(row.createdAt).format("DD/MM/YYYY")}</StyledTableCell>
                                <StyledTableCell align="right">{row.total}</StyledTableCell>
                                <StyledTableCell align="center"><ResultAction label="View"
                                                                              onClick={() => onView(row.id)}/></StyledTableCell>
                                <StyledTableCell align="center"><ResultPlatform
                                    platform={row.platform}/></StyledTableCell>
                                <StyledTableCell align="center">
                                    {
                                        deleting && deleting == row.id ?
                                            <CircularProgress
                                                size={24}
                                                disableShrink
                                                sx={{color: "blue"}}
                                            />
                                            :
                                        <IconButton
                                            aria-label="close"
                                            onClick={() => onDelete(row.id)}
                                        >
                                            <Delete className="text-red"/>
                                        </IconButton>
                                    }
                                </StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[10]}
                component="div"
                count={totalResults}
                rowsPerPage={10}
                page={currentPage - 1}
                onPageChange={(event, newPage) => setCurrentPage(newPage + 1)}
                onRowsPerPageChange={() => {}}
                ActionsComponent={TablePaginationActions}
            />
        </div>
    )
}

export default SearchLists;