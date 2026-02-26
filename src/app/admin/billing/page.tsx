"use client";
import React, {FormEvent, useEffect, useState} from "react";
import {
    Checkbox,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableHead,
    TableRow
} from "@mui/material";
import {
    InvoiceState,
    PaymentMethod,
    User
} from "@/types";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import TextInput from "@/components/TextInput";
import DatePicker from "@/components/DatePicker";
import {styled} from "@mui/styles";
import dayjs, {Dayjs} from "dayjs";
import PaymentMethodSelect from "@/components/Admin/PaymentMethodSelect";
import InvoiceStateSelect from "@/components/Admin/InvoiceStateSelect";
import InvoiceFileInput from "@/components/Admin/InvoiceFileInput";

export default function Billing() {
    const [step, setStep] = useState(0);
    const [userId, setUserId] = useState<number | null>(null);
    const [billingId, setBillingId] = useState<number | null>(null);

    let component = null
    switch (step) {
        case 0:
            component = <FirstStep setStep={setStep} />;
            break;
        case 1:
            component = <AddStep1 onNext={(userId) => {
                setUserId(userId);
                setStep(2)
            }} onCancel={() => setStep(0)} />;
            break;
        case 2:
            component = <AddStep2 userId={userId!} setStep={setStep} />;
            break;
        case 3:
            component = <AddStep3 onNext={(billingId) => {
                setBillingId(billingId);
                setStep(4)
            }} onCancel={() => setStep(0)} />;
            break;
        case 4:
            component = <AddStep4 billingId={billingId!} setStep={setStep} />;
            break;
    }

    return (
        <div className="rounded-3xl bg-white py-7 md:px-8 px-4">
            {component}
        </div>
    )
}

type Props = {
    setStep: (step: number) => void;
}

function FirstStep ({setStep}: Props) {
    const [next, setNext] = useState(1);

    return (
        <div className="py-8">
            <div className="font-quicksand text-4xl font-bold">
                What you would like to do?
            </div>
            <div className="flex items-center justify-center gap-12 my-12">
                <button
                    type="button"
                    className={"flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 title3 rounded-xl px-16 py-12 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" + (next == 1 ? " ring-2 outline-none ring-blue-300" : "")}
                    onClick={() => setNext(1)}
                >
                    Add New Invoice
                </button>
                <button
                    type="button"
                    className={"flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 title3 rounded-xl px-16 py-12 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" + (next == 3 ? " ring-2 outline-none ring-blue-300" : "")}
                    onClick={() => setNext(3)}
                >
                    Update Existing Invoice
                </button>
            </div>
            <div className="flex gap-4 mt-4 justify-end">
                <button
                    type="button"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={() => setStep(next)}
                >
                    Next
                </button>
            </div>
        </div>
    )
}

type SProps = {
    onNext: (userId: number) => void;
    onCancel: () => void;
}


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

let timer: any = null;
function AddStep1({onNext, onCancel}: SProps){
    const [name, setName] = useState("");
    const [items, setItems] = useState<Array<User>>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    useEffect(() => {
      loadUsers();
    }, [page]);

    useEffect(() => {
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            loadUsers();
            timer = null;
        }, 3000);
    }, [name]);

    const loadUsers = () => {
        setLoading(true);
        Apis.getCustomerList(name, page, "firstName").then((res) => {
            if (res.success) {
                if (page == 1) {
                    setItems(res.data.items);
                } else {
                    setItems([...items, ...res.data.items]);
                }
                setPage(Number(res.data.currentPage));
                setTotalPages(Number(res.data.totalPages));
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
            setLoading(false);
        })
    }

    const onLoadMore = () => {
        setPage(page + 1);
    }

    const onClickNext = () => {
        if (!selectedUserId) {
            return toast.notify("Please select customer!", {type: "error"});
        }
        onNext(selectedUserId);
    }

    return (
        <div className="py-8">
            <div className="font-quicksand text-4xl font-bold">
                Billing
            </div>
            <div className="flex flex-wrap">
                <div className="sm:flex w-full gap-8 mt-4">
                    <div className="w-full">
                        <TextInput label="Seach Client" placeholder="Client Name" value={name} onChange={setName}
                                   required={false} id="client_name"/>
                    </div>
                    <div className="w-full">
                        <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Search Result</label>
                        <Table className="bg-[#FAFAFA] mt-1 focus-visible:outline-0 text-black-100 w-full rounded-[8px]">
                            <TableHead>
                                <TableRow>
                                    <StyledTableCell></StyledTableCell>
                                    <StyledTableCell align="center">Client Name</StyledTableCell>
                                    <StyledTableCell align="center">Email</StyledTableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {items.map((row: any) => (
                                    <StyledTableRow key={row.id}>
                                        <StyledTableCell><Checkbox checked={row.id == selectedUserId} onChange={(event) => {
                                            if (event.target.checked) {
                                                setSelectedUserId(row.id)
                                            } else {
                                                setSelectedUserId(null);
                                            }
                                        }}/></StyledTableCell>
                                        <StyledTableCell align="center">{row.firstName} {row.lastName}</StyledTableCell>
                                        <StyledTableCell align="center">{row.email}</StyledTableCell>
                                    </StyledTableRow>
                                ))}
                            </TableBody>
                        </Table>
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
                    </div>
                </div>
            </div>
            <div className="flex gap-4 mt-4 justify-end">
                <button
                    type="button"
                    className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={onCancel}
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={onClickNext}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

function AddStep3({onNext, onCancel}: SProps){
    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [items, setItems] = useState<Array<User>>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [selectedBillingId, setSelectedBillingId] = useState(null);

    useEffect(() => {
        loadInvoices();
    }, [page]);

    useEffect(() => {
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            loadInvoices();
            timer = null;
        }, 3000);
    }, [invoiceNumber]);

    const loadInvoices = () => {
        setLoading(true);
        Apis.getSalesHistory("all", page, 10, invoiceNumber).then((res) => {
            if (res.success) {
                if (page == 1) {
                    setItems(res.data.items);
                } else {
                    setItems([...items, ...res.data.items]);
                }
                setPage(Number(res.data.currentPage));
                setTotalPages(Number(res.data.totalPages));
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
            setLoading(false);
        })
    }

    const onLoadMore = () => {
        setPage(page + 1);
    }

    const onClickNext = () => {
        if (!selectedBillingId) {
            return toast.notify("Please select invoice!", {type: "error"});
        }
        onNext(selectedBillingId);
    }

    return (
        <div className="py-8">
            <div className="font-quicksand text-4xl font-bold">
                Billing
            </div>
            <div className="flex flex-wrap">
                <div className="sm:flex w-full gap-8 mt-4">
                    <div className="w-full">
                        <TextInput label="Seach Invoice" placeholder="Invoice Number" value={invoiceNumber} onChange={setInvoiceNumber}
                                   required={false} id="invoice_number"/>
                    </div>
                    <div className="w-full">
                        <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Search Result</label>
                        <Table className="bg-[#FAFAFA] mt-1 focus-visible:outline-0 text-black-100 w-full rounded-[8px]">
                            <TableHead>
                                <TableRow>
                                    <StyledTableCell></StyledTableCell>
                                    <StyledTableCell align="center">Invoice Number</StyledTableCell>
                                    <StyledTableCell align="center">Client Name</StyledTableCell>
                                    <StyledTableCell align="center">Email</StyledTableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {items.map((row: any) => (
                                    <StyledTableRow key={row.id}>
                                        <StyledTableCell><Checkbox checked={row.id == selectedBillingId} onChange={(event) => {
                                            if (event.target.checked) {
                                                setSelectedBillingId(row.id)
                                            } else {
                                                setSelectedBillingId(null);
                                            }
                                        }}/></StyledTableCell>
                                        <StyledTableCell align="center">{row.invoiceId}</StyledTableCell>
                                        <StyledTableCell align="center">{(row.user.firstName ?? "") + " " + (row.user.lastName ?? "")}</StyledTableCell>
                                        <StyledTableCell align="center">{row.user.email}</StyledTableCell>
                                    </StyledTableRow>
                                ))}
                            </TableBody>
                        </Table>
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
                    </div>
                </div>
            </div>
            <div className="flex gap-4 mt-4 justify-end">
                <button
                    type="button"
                    className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={onCancel}
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={onClickNext}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

type IProps = {
    setStep: (step: number) => void;
    userId: number;
}

function AddStep2({ setStep, userId }: IProps) {
    const [billingDate, setBillingDate] = useState<Dayjs | null>(dayjs());
    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [amount, setAmount] = useState("");
    const [creditsAmount, setCreditsAmount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState(PaymentMethod.WireTransfer);
    const [invoiceState, setInvoiceState] = useState(InvoiceState.InProgress);
    const [invoiceFile, setInvoiceFile] = useState<any>(null);
    const [adding, setAdding] = useState(false);

    const onAdd = async (event: FormEvent) => {
        event.preventDefault();

        if (!billingDate) {
            toast.notify("Please input company name");
            return;
        }

        if (!creditsAmount) {
            toast.notify("Please input company registration number");
            return;
        }

        if (!invoiceNumber) {
            toast.notify("Please input company name");
            return;
        }

        if (!amount) {
            toast.notify("Please input website");
            return;
        }

        if (!invoiceFile) {
            toast.notify("Please input invoice file");
            return;
        }

        const formData = new FormData();
        formData.append("userId", userId.toString());
        formData.append("billingDate", billingDate.toString());
        formData.append("creditsAmount", userId.toString());
        formData.append("invoiceNumber", invoiceNumber);
        formData.append("amount", amount.toString());
        formData.append("paymentMethod", paymentMethod);
        formData.append("invoiceState", invoiceState);
        formData.append("file", invoiceFile);

        setAdding(true);

        const res = await Apis.addBilling(formData);
        if (res.success) {
            toast.notify("Billing added successfully");
            setStep(1);
        } else {
            toast.notify(res.error_message);
        }

        setAdding(false);
    }

    return (
        <form onSubmit={onAdd}>
            <div className="sm:flex gap-4 w-full">
                <div className="w-full">
                    <div className="">
                        <DatePicker label="Date" placeholder="Date" value={billingDate} onChange={setBillingDate}
                                   required id="date"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Invoice Number" placeholder="Invoice Number" value={invoiceNumber} onChange={setInvoiceNumber}
                                   required id="invoice_number"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Amount" placeholder="Amount" value={amount} onChange={setAmount}
                                   required id="amount" type="number"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Credits Amount" placeholder="Credits Amount" value={creditsAmount} onChange={setCreditsAmount}
                                   required id="credits_amount" type="number"/>
                    </div>
                </div>
                <div className="w-full">
                    <div className="">
                        <PaymentMethodSelect method={paymentMethod} onSelect={setPaymentMethod}/>
                    </div>
                    <div className="mt-4">
                        <InvoiceStateSelect state={invoiceState} onSelect={setInvoiceState}/>
                    </div>
                    <div className="mt-4">
                        <InvoiceFileInput file={invoiceFile} onSelect={setInvoiceFile}/>
                    </div>
                </div>
            </div>
            <div className="flex gap-4 mt-4 justify-end">
                <button
                    type="button"
                    className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={() => setStep(1)}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                    {adding ? (
                        <CircularProgress
                            size={24}
                            disableShrink
                            sx={{color: "white"}}
                        />
                    ) : (
                        "Add"
                    )}
                </button>
            </div>
        </form>
    )
}

type VProps = {
    setStep: (step: number) => void;
    billingId: number;
}

function AddStep4({ setStep, billingId }: VProps) {
    const [billingDate, setBillingDate] = useState<Dayjs | null>(dayjs());
    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [amount, setAmount] = useState("");
    const [creditsAmount, setCreditsAmount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState(PaymentMethod.WireTransfer);
    const [invoiceState, setInvoiceState] = useState(InvoiceState.InProgress);
    const [invoiceFile, setInvoiceFile] = useState<any>(null);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        Apis.getBilling(billingId).then(res => {
            if (res.success) {
                const billing = res.data;
                setBillingDate(dayjs(billing.billingDate))
                setAmount(billing.amount);
                setCreditsAmount(billing.creditsAmount);
                setInvoiceNumber(billing.invoiceId);
                setPaymentMethod(billing.paymentMethod);
                setInvoiceState(billing.status);
            }
        })
    }, []);

    const onUpdate = async (event: FormEvent) => {
        event.preventDefault();

        if (!billingDate) {
            toast.notify("Please input company name");
            return;
        }

        if (!creditsAmount) {
            toast.notify("Please input company registration number");
            return;
        }

        if (!invoiceNumber) {
            toast.notify("Please input company name");
            return;
        }

        if (!amount) {
            toast.notify("Please input website");
            return;
        }

        const formData = new FormData();
        formData.append("id", billingId.toString());
        formData.append("billingDate", billingDate.toString());
        formData.append("creditsAmount", creditsAmount.toString());
        formData.append("invoiceNumber", invoiceNumber);
        formData.append("amount", amount.toString());
        formData.append("paymentMethod", paymentMethod);
        formData.append("invoiceState", invoiceState);
        if (invoiceFile) {
            formData.append("file", invoiceFile);
        }

        setUpdating(true);

        const res = await Apis.updateBilling(formData);
        if (res.success) {
            toast.notify("Billing updated successfully");
            setStep(3);
        } else {
            toast.notify(res.error_message);
        }

        setUpdating(false);
    }

    return (
        <form onSubmit={onUpdate}>
            <div className="sm:flex gap-4 w-full">
                <div className="w-full">
                    <div className="">
                        <DatePicker label="Date" placeholder="Date" value={billingDate} onChange={setBillingDate}
                                    required id="date"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Invoice Number" placeholder="Invoice Number" value={invoiceNumber} onChange={setInvoiceNumber}
                                   required id="invoice_number"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Amount" placeholder="Amount" value={amount} onChange={setAmount}
                                   required id="amount" type="number"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Credits Amount" placeholder="Credits Amount" value={creditsAmount} onChange={setCreditsAmount}
                                   required id="credits_amount" type="number"/>
                    </div>
                </div>
                <div className="w-full">
                    <div className="">
                        <PaymentMethodSelect method={paymentMethod} onSelect={setPaymentMethod}/>
                    </div>
                    <div className="mt-4">
                        <InvoiceStateSelect state={invoiceState} onSelect={setInvoiceState}/>
                    </div>
                    <div className="mt-4">
                        <InvoiceFileInput file={invoiceFile} required={false} onSelect={setInvoiceFile}/>
                    </div>
                </div>
            </div>
            <div className="flex gap-4 mt-4 justify-end">
                <button
                    type="button"
                    className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={() => setStep(3)}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                    {updating ? (
                        <CircularProgress
                            size={24}
                            disableShrink
                            sx={{color: "white"}}
                        />
                    ) : (
                        "Save"
                    )}
                </button>
            </div>
        </form>
    )
}