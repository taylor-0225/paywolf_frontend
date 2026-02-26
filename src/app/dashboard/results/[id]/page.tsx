"use client";
import React, {useEffect, useMemo, useState} from "react";
import {Search} from "@mui/icons-material";
import {Box, CircularProgress, LinearProgress, TablePagination} from "@mui/material";
import {
    ScrapeItemType, ScrapeLinkedInCompanyItemType,
    ScrapeLinkedInPersonItemType,
    ScrapePlatformEnum,
    ScrapeStatusEnum,
    ScrapeType,
    ScrapeTypeEnum
} from "@/types";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {useParams} from "next/navigation";
import {useAuthContext} from "@/auth/context";
import {ResultAll} from "@/components/Result/ResultAll";
import {ResultLinkedInPerson} from "@/components/Result/ResultLinkedInPerson";
import {TablePaginationActions} from "@/components/Pagination/TablePaginationActions";
import {ResultLinkedInCompany} from "@/components/Result/ResultLinkedInCompany";

let nt: NodeJS.Timeout | null = null;

export default function ScrapeResults() {
    const params = useParams();
    const { user } = useAuthContext();
    const scrapeId = params.id;
    const [searchText, setSearchText] = useState("");
    const [scrape, setScrape] = useState<ScrapeType | null>(null);
    const [scrapeItems, setScrapeItems] = useState<Array<ScrapeItemType | ScrapeLinkedInPersonItemType | ScrapeLinkedInCompanyItemType>>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [refresh, setRefresh] = useState(false);
    const [rowsPerPage, setRowsPerPage] = React.useState(50);
    const [totalCount, setTotalCount] = React.useState(0);

    const fetchScrapeItems = async () => {
        setLoading(true);
        const res = await Apis.getScrapeItems(Number(scrapeId), currentPage, rowsPerPage, searchText);
        if (res.success) {
            const newRows = res.data.items;
            setScrapeItems(newRows);
            setTotalPages(res.data.totalPages);
            setTotalCount(res.data.totalResults);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
        setLoading(false);
    }

    useEffect(() => {
        if (scrape) {
            fetchScrapeItems();
        }
    }, [scrape, currentPage]);

    useEffect(() => {
        if (nt) {
            clearTimeout(nt);
        }
        nt = setTimeout(() => {
            if (currentPage == 1) {
                fetchScrapeItems();
            } else {
                setCurrentPage(1);
            }
            nt = null;
        }, 2 * 1000);

    }, [searchText]);

    useEffect(() => {
        setLoading(true);

        Apis.getScrape(Number(scrapeId)).then((res) => {
            if (res.success) {
                setScrape(res.data);

                // refresh while processing every 10s
                if ([ScrapeStatusEnum.Processing, ScrapeStatusEnum.Waiting].includes(res.data.status)) {
                    setTimeout(() => setRefresh(!refresh), 1000 * 30);
                }
            } else {
                toast.notify(res.error_message, {type: 'error'})
            }
            setLoading(false);
        }).catch((error: any) => {
            setLoading(false);
        })
    }, [scrapeId, refresh, setRefresh]);

    const handleChangePage = (event: unknown, newPage: number) => {
        setCurrentPage(newPage + 1);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setCurrentPage(1);
    };

    const table = useMemo(() => {
        if (scrape?.platform == ScrapePlatformEnum.LinkedIn) {
            switch (scrape.scrapeType) {
                case ScrapeTypeEnum.Leads:
                    return <ResultLinkedInPerson items={scrapeItems as Array<ScrapeLinkedInPersonItemType>}/>
                case ScrapeTypeEnum.Company:
                    return <ResultLinkedInCompany items={scrapeItems as Array<ScrapeLinkedInCompanyItemType>}/>
            }
            return null;
        }
        return <ResultAll items={scrapeItems as Array<ScrapeItemType>}/>
    },[scrape, scrapeItems]);

    return (
        <div className="rounded-3xl bg-white sm:py-8 sm:px-10 px-2 py-8">
            {
                scrape?.status == ScrapeStatusEnum.Waiting &&
                <Box className="pt-4 pb-4">
                    <div className="flex justify-between mb-2">
                        <label className="title4">Waiting</label>
                        <label className="title4">Your request is in queue</label>
                    </div>
                    <LinearProgress />
                </Box>
            }
            {
                scrape?.status == ScrapeStatusEnum.Processing &&
                <Box className="pt-4 pb-8">
                    <div className="flex justify-between mb-2">
                        <label className="title4">Processing</label>
                        <label className="title4">{scrapeItems.length} fetched</label>
                    </div>
                    <LinearProgress />
                </Box>
            }
            <div className="flex justify-between items-center mb-4">
                <label className="title3">All Leads</label>
                <div className="bg-white rounded-lg py-1 px-2 flex w-[200px] border-[1px]">
                    <Search className="text-grey-100"/>
                    <input id="search-text" className="outline-0 flex-grow text-md px-1" value={searchText}
                           placeholder="Search" onChange={(event) => setSearchText(event.target.value)}/>
                </div>
            </div>
            {table}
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