"use client";
import React, {useEffect, useState} from "react";
import {
    Checkbox,
    CircularProgress,
    IconButton,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import {styled} from "@mui/styles";
import {CustomerType, PlanEnum, User} from "@/types";
import {Business, Delete, EditOutlined, FileOpen, Person, Search} from "@mui/icons-material";
import CustomerStatus from "@/components/Admin/customer/CustomerStatus";
import {downloadXlsx} from "@/utils/common";
import EditCustomerDlg from "@/components/Admin/customer/EditCustomerDlg";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import DelayTextField from "@/components/TextInput/DelayTextField";
import CustomerRole from "@/components/Admin/customer/CustomerRole";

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

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

const sortFields = [
    {field: "new", label: "Newest"},
    {field: "name", label: "Name"},
    {field: "credits", label: "Credits"},
];

function CustomersList({reload}: {reload: boolean}) {
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState<number | undefined>(undefined);
    const [refresh, setRefresh] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [editingCustomer, setEditingCustomer] = useState<User | null>(null);
    const [sortBy, setSortBy] = useState("new");
    const [data, setData] = useState<Array<User>>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        setRefresh(!refresh);
    }, [reload]);

    useEffect(() => {
        if (loading) return;
        setLoading(true);
        Apis.getCustomerList(searchText, page, sortBy).then((res) => {
            if (res.success) {
                if (page == 1) {
                    setData(res.data.items);
                } else {
                    setData([...data, ...res.data.items]);
                }
                setPage(Number(res.data.currentPage));
                setTotalPages(Number(res.data.totalPages));
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
            setLoading(false);
        })
    }, [sortBy, page, searchText, refresh]);

    const onDelete = async (id: number) => {
        if (confirm("Are your sure to delete the customer?")) {
            setSubmitting(id);
            const res = await Apis.deleteCustomer(id);
            if (res.success) {
                toast.notify("Customer deleted");
                setData(data.filter((item) => item.id != id));
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
            setSubmitting(undefined);
        }
    }

    const onExport = async () => {
        const res = await Apis.getDownloadCustomerListFile(searchText, sortBy);
        if (res.success) {
            downloadXlsx(res.data, `customers_${Date.now()}.xlsx`);
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
    };

    const onLoadMore = () => {
        setPage(page + 1);
    }

    return (
        <div className="rounded-3xl bg-white py-7 md:px-8 px-4">
            <div className="mb-4 flex gap-4 justify-between md:flex-nowrap flex-wrap">
                <div className="flex items-center">
                    <label className="title2">Customer List</label>
                    <CustomSelect
                        id="sort-item-select"
                        className="ml-4"
                        onChange={(event) => setSortBy(event.target.value as string)}
                        size="small"
                        value={sortBy}
                    >
                        {
                            sortFields.map((field, index) => <MenuItem key={index} value={field.field}>
                                {field.label}
                            </MenuItem>)
                        }
                    </CustomSelect>
                </div>
                <div className="flex items-center">
                    <button className="bg-black-100 py-2 px-8 text-white rounded-2xl headline flex items-center"
                            onClick={onExport}><FileOpen className="mr-1"/><span>Export</span></button>
                    <div className="ml-4 bg-[#FAFAFA] rounded-lg py-2 px-2 flex w-[200px]">
                        <DelayTextField
                            id="search-text"
                            placeholder="Search"
                            value={searchText}
                            onChange={(text) => {
                                setPage(1);
                                setSearchText(text);
                            }}
                            className="outline-0 flex-grow text-md px-1 bg-[#FAFAFA]"
                            delay={3000}
                        />
                        <Search className="text-grey-100"/>
                    </div>
                </div>
            </div>

            <TableContainer component={Paper} sx={{background: "unset", boxShadow: "unset"}}>
                <Table sx={{minWidth: 700}} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell><Checkbox/></StyledTableCell>
                            <StyledTableCell>Cus No.</StyledTableCell>
                            <StyledTableCell>Customer Name</StyledTableCell>
                            <StyledTableCell align="center">Phone</StyledTableCell>
                            <StyledTableCell>Email</StyledTableCell>
                            <StyledTableCell align="right">Credits</StyledTableCell>
                            <StyledTableCell align="center">Plan</StyledTableCell>
                            <StyledTableCell align="center">Status</StyledTableCell>
                            <StyledTableCell align="center">Role</StyledTableCell>
                            <StyledTableCell align="center">Type</StyledTableCell>
                            <StyledTableCell align="center">Option</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row) => (
                            <StyledTableRow key={row.id}>
                                <StyledTableCell><Checkbox/></StyledTableCell>
                                <StyledTableCell>{row.id}</StyledTableCell>
                                <StyledTableCell>{row.firstName} {row.lastName}</StyledTableCell>
                                <StyledTableCell
                                    align="center">{row.phone}</StyledTableCell>
                                <StyledTableCell>{row.email}</StyledTableCell>
                                <StyledTableCell align="right">{row.credits}</StyledTableCell>
                                <StyledTableCell align="center">{row.plan === 0 ? "Free" : "Ultimate"}</StyledTableCell>
                                <StyledTableCell align="center"><CustomerStatus active={row.isActive}/></StyledTableCell>
                                <StyledTableCell align="center"><CustomerRole role={row.role}/></StyledTableCell>
                                <StyledTableCell align="center">
                                    {
                                        row.customerType == CustomerType.Company ?
                                            (<Business />) :
                                            (<Person />)
                                    }
                                </StyledTableCell>
                                <StyledTableCell align="center">
                                    <IconButton
                                        aria-label="close"
                                        onClick={() => onDelete(row.id)}
                                    >
                                        <Delete className="text-red"/>
                                    </IconButton>
                                    <IconButton
                                        aria-label="close"
                                        onClick={() => setEditingCustomer(row)}
                                        sx={{marginLeft: 1}}
                                    >
                                        <EditOutlined/>
                                    </IconButton>
                                </StyledTableCell>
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
                        page < totalPages &&
                        <div className="title3 cursor-pointer" onClick={() => onLoadMore()}>Show More</div>
                }
            </div>

            {
                editingCustomer &&
                <EditCustomerDlg customer={editingCustomer} onClose={(forceRefresh) => {
                    if (forceRefresh) {
                        setRefresh(!refresh)
                    }
                    setEditingCustomer(null);
                }}/>
            }
        </div>
    );
}

export default CustomersList;