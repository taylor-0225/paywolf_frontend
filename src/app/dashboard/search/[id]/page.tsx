"use client";
import React, {useEffect, useState} from "react";
import {Search} from "@mui/icons-material";
import {CircularProgress, TablePagination} from "@mui/material";
import {
    LeadListLinkedinItem, LeadListWebScraperItem, ScrapePlatformEnum, ScrapePlatformType,
} from "@/types";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {useParams} from "next/navigation";
import {TablePaginationActions} from "@/components/Pagination/TablePaginationActions";
import {LeadListTable} from "@/components/Search/LeadListTable";

let nt: NodeJS.Timeout | null = null;

export default function SearchResults() {
    const params = useParams();
    const leadListId = params.id;
    const [searchText, setSearchText] = useState("");
    const [platform, setPlatform] = useState<ScrapePlatformType>(ScrapePlatformEnum.All);
    const [items, setItems] = useState<Array<LeadListLinkedinItem | LeadListWebScraperItem>>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [refresh, setRefresh] = useState(false);
    const [rowsPerPage, setRowsPerPage] = React.useState(50);
    const [totalCount, setTotalCount] = React.useState(0);
    const [selectAll, setSelectAll] = useState(false);
    const [selectedIds, setSelectedIds] = useState<Array<number>>([]);

    const fetchLeadListItems = async () => {
        setLoading(true);
        const res = await Apis.getLeadListItems(Number(leadListId), currentPage, rowsPerPage, searchText);
        if (res.success) {
            const newRows = res.data.items;
            setPlatform(res.data.platform);
            setItems(newRows);
            setTotalCount(res.data.totalResults);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchLeadListItems();
    }, [refresh, currentPage]);

    useEffect(() => {
        if (nt) {
            clearTimeout(nt);
        }
        nt = setTimeout(() => {
            if (currentPage == 1) {
                fetchLeadListItems();
            } else {
                setCurrentPage(1);
            }
            nt = null;
        }, 2 * 1000);

    }, [searchText]);

    const handleChangePage = (event: unknown, newPage: number) => {
        setCurrentPage(newPage + 1);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setCurrentPage(1);
    };

    return (
        <div className="rounded-3xl bg-white sm:py-8 sm:px-10 px-2 py-8">
            <div className="flex justify-between items-center mb-4">
                <label className="title3">All Leads</label>
                <div className="bg-white rounded-lg py-1 px-2 flex w-[200px] border-[1px]">
                    <Search className="text-grey-100"/>
                    <input id="search-text" className="outline-0 flex-grow text-md px-1" value={searchText}
                           placeholder="Search" onChange={(event) => setSearchText(event.target.value)}/>
                </div>
            </div>
            <LeadListTable
                platform={platform}
                items={items}
                isFreeAccount={false}
                isProAccount={true}
                selectedIds={selectedIds}
                onSelectItem={(id, selected) => {
                    if (selected && !selectedIds.includes(id)) {
                        setSelectedIds([...selectedIds, id]);
                    } else if (!selected && selectedIds.includes(id)) {
                        setSelectedIds(selectedIds.filter(sid => sid != id));
                    }
                }}
                selectAll={selectAll}
                onSelectAll={(selected) => {
                    setSelectAll(selected);
                    if(!selected) {
                        setSelectedIds([]);
                    }
                }} />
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
                    rowsPerPageOptions={[50, 100]}
                    component="div"
                    count={totalCount}
                    rowsPerPage={rowsPerPage}
                    page={currentPage - 1}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                />
            </div>
        </div>
    )
}