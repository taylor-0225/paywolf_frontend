import React, { FormEvent, useState } from "react";
import moment from "moment";
import { Close, Menu, Search } from "@mui/icons-material";
import {
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Paper,
    Table, TableBody, TableCell, tableCellClasses, TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import Notifications from "@/components/Notifications";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import CustomerStatus from "@/components/Admin/customer/CustomerStatus";
import { styled } from "@mui/styles";
import { User } from "@/types";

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

interface Props {
    toggleDrawer: () => void;
}

export default function AdminHeader({ toggleDrawer }: Props) {
    const [searchText, setSearchText] = useState("");
    const [showOpenDlg, setShowOpenDlg] = useState(false);
    const [customers, setCustomers] = useState<Array<User>>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [searching, setSearching] = useState(false);

    const onSearch = async (event: FormEvent) => {
        event.preventDefault();
        if (searching || searchText.length < 1) return;

        setSearching(true);
        const res = await Apis.getCustomerList(searchText, 1, "new");
        if (res.success) {
            if (res.data.totalResults < 1) {
                toast.notify("No customers");
            } else {
                setShowOpenDlg(true);
                setCustomers(res.data.items);
                setPage(res.data.currentPage);
                setTotalPages(res.data.totalPages);
                setTotalItems(res.data.totalResults);
            }
        } else {
            toast.notify(res.error_message, { type: "error"});
        }
        setSearching(false);
    }

    const onLoadMore = () => {
        setPage(page + 1);
    }

    return (
        <div className="flex gap-6 w-full flex-wrap-reverse xl:gap-6">
            <form onSubmit={onSearch} className="bg-white rounded-2xl flex-grow p-4 flex relative">
                <input id="search-text" className="outline-0 flex-grow title4 px-4" value={searchText} placeholder="Search" onChange={(event) => setSearchText(event.target.value.trim())}/>
                <Search className="text-grey-100" />
                {
                    searching &&
                    <div className="flex absolute w-full h-full items-center justify-center left-0 top-0">
                        <CircularProgress size={24} sx={{ color: "gray" }} />
                    </div>
                }
            </form>
            <div className="flex gap-2 xl:gap-6 items-center w-full sm:w-[unset]">
                <div className="bg-white rounded-2xl px-2 md:px-12 py-4 text-lg font-bold sm:title3 flex-grow text-center">
                    {moment().format("lll")}
                </div>
                <Notifications/>
                <div className="bg-white rounded-2xl xl:hidden">
                    <IconButton
                        aria-label="toggle"
                        onClick={() => toggleDrawer()}
                        sx={{
                            padding: "16px"
                        }}
                    >
                        <Menu />
                    </IconButton>
                </div>
            </div>

            <Dialog onClose={() => setShowOpenDlg(false)} open={showOpenDlg} maxWidth="lg" fullWidth>
                <DialogTitle className="font-quicksand p-8 text-4xl font-bold">
                    Found {totalItems} Customers
                    <IconButton
                        aria-label="close"
                        onClick={() => setShowOpenDlg(false)}
                        sx={{
                            position: 'absolute',
                            right: 24,
                            top: 24,
                        }}
                    >
                        <Close/>
                    </IconButton>
                </DialogTitle>
                <DialogContent className="px-8 py-6">
                    <TableContainer component={Paper} sx={{background: "unset", boxShadow: "unset"}}>
                        <Table sx={{minWidth: 700}} aria-label="customized table">
                            <TableHead>
                                <TableRow>
                                    <StyledTableCell>Cus No.</StyledTableCell>
                                    <StyledTableCell>Customer Name</StyledTableCell>
                                    <StyledTableCell align="center">Phone</StyledTableCell>
                                    <StyledTableCell>Email</StyledTableCell>
                                    <StyledTableCell align="center">Status</StyledTableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {customers.map((row) => (
                                    <StyledTableRow key={row.id}>
                                        <StyledTableCell>{row.id}</StyledTableCell>
                                        <StyledTableCell>{row.firstName} {row.lastName}</StyledTableCell>
                                        <StyledTableCell
                                            align="center">{row.phone}</StyledTableCell>
                                        <StyledTableCell>{row.email}</StyledTableCell>
                                        <StyledTableCell align="center"><CustomerStatus active={row.isActive}/></StyledTableCell>
                                    </StyledTableRow>
                                ))}
                            </TableBody>
                        </Table>

                        <div className="mt-8 mb-4 text-center">
                            {
                                searching ?
                                    <CircularProgress
                                        size={32}
                                        disableShrink
                                        sx={{color: "black"}}
                                    /> :
                                    page < totalPages &&
                                    <div className="title3 cursor-pointer" onClick={() => onLoadMore()}>Show More</div>
                            }
                        </div>
                    </TableContainer>
                </DialogContent>
            </Dialog>
        </div>
    )
}