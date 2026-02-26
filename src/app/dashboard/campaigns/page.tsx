"use client";
import React, {useEffect, useState} from "react";
import {AddCircle, Search} from "@mui/icons-material";
import {
    CircularProgress,
    Paper,
    Switch,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow
} from "@mui/material";
import moment from "moment/moment";
import {styled} from "@mui/styles";
import {CampaignStatusEnum, CampaignType} from "@/types";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import CampaignDlg from "@/components/Campaign/CampaignDlg";
import {TablePaginationActions} from "@/components/Pagination/TablePaginationActions";
import CampaignStatus from "@/components/Result/CampaignStatus";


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

export default function Campaigns() {
    const [searchText, setSearchText] = useState("");
    const [items, setItems] = useState<Array<CampaignType>>([]);
    const [editCampaign, setEditCampaign] = useState<CampaignType | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(1);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [openNewDlg, setOpenNewDlg] = useState(false);
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        setLoading(true);

        Apis.getCampaigns(currentPage, rowsPerPage, searchText).then((res) => {
            if (res.success) {
                setItems(res.data.items);
                setTotalResults(res.data.totalResults);
            } else {
                toast.notify(res.error_message, {type: 'error'})
            }
            setLoading(false);
        }).catch((error: any) => {
            setLoading(false);
        })
    }, [currentPage, rowsPerPage, refresh])

    const onChangeStatus = async (id: number, shouldRun: boolean) => {
        const res = await Apis.changeCampaign(id, shouldRun);
        if (res.success) {
            toast.notify(shouldRun ? "Campaign is starting" : "Campaign is stopping");
            setRefresh(!refresh);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
    }

    const handleChangePage = (event: unknown, newPage: number) => {
        setCurrentPage(newPage + 1);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setCurrentPage(1);
    };

    return (
        <div className="rounded-3xl bg-white sm:py-8 sm:px-10 px-2 py-8">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                <label className="title3">Campaigns</label>
                <div className="flex justify-end items-center gap-4 flex-wrap sm:justify-between">
                    <button className="bg-black-100 py-2 px-8 text-white rounded-2xl headline" onClick={() => setOpenNewDlg(true)}><AddCircle className="mr-1"/>New Campaign</button>
                    <div className="bg-white rounded-lg py-1 px-2 flex w-[200px] border-[1px]">
                        <Search className="text-grey-100"/>
                        <input id="search-text" className="outline-0 flex-grow text-md px-1" value={searchText}
                               placeholder="Search" onChange={(event) => setSearchText(event.target.value)}/>
                    </div>
                </div>
            </div>
            <TableContainer component={Paper}>
                <Table sx={{minWidth: 700}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell className="w-[64px]"></StyledTableCell>
                            <StyledTableCell>Name</StyledTableCell>
                            <StyledTableCell align="center">Date</StyledTableCell>
                            <StyledTableCell align="center">Leads</StyledTableCell>
                            <StyledTableCell align="center">Done</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {items.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell className="w-[90px]">
                                    <Switch checked={row.status != CampaignStatusEnum.Preparing && row.status != CampaignStatusEnum.Paused}
                                            disabled={row.status == CampaignStatusEnum.Failed || row.status == CampaignStatusEnum.Processing || row.status == CampaignStatusEnum.Completed}
                                            onChange={(event) => onChangeStatus(row.id, event.target.checked)}/>
                                </StyledTableCell>
                                <StyledTableCell><label className="cursor-pointer text-blue-500" onClick={() => {
                                    setEditCampaign(row);
                                    setOpenNewDlg(true);
                                }}>{row.name}</label></StyledTableCell>
                                <StyledTableCell
                                    align="center">{moment(row.createdAt).format("DD/MM/YYYY")}</StyledTableCell>
                                <StyledTableCell align="center">{row.total}</StyledTableCell>
                                <StyledTableCell align="center">{row.done}</StyledTableCell>
                                <StyledTableCell align="center"><CampaignStatus status={row.status}/></StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <div className="mt-8 mb-4 text-center">
                {
                    loading &&
                        <CircularProgress
                            size={32}
                            disableShrink
                            sx={{color: "black"}}
                        />
                }
                <TablePagination
                    rowsPerPageOptions={[10, 25, 50]}
                    component="div"
                    count={totalResults}
                    rowsPerPage={rowsPerPage}
                    page={currentPage - 1}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                />
            </div>
            {
                openNewDlg && <CampaignDlg campaign={editCampaign} onClose={(r) => {
                    if (r) {
                        setRefresh(!refresh);
                    }
                    setEditCampaign(undefined);
                    setOpenNewDlg(false)
                }} />
            }
        </div>
    )
}