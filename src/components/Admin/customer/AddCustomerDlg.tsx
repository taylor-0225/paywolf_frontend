import React, {FormEvent, useState} from "react";
import {
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup
} from "@mui/material";
import {Close} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import {validateEmail} from "@/utils/validator";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import {CustomerType, PlanEnum, RoleEnum, RoleType} from "@/types";
import AddRoleSelect from "@/components/Admin/customer/AddRoleSelect";
import {useAuthContext} from "@/auth/context";
import AddPlanSelect from "@/components/Admin/customer/AddPlanSelect";

interface Props {
    onClose: (refresh: boolean) => void;
}

export default function AddCustomerDlg({onClose}: Props) {
    const { user } = useAuthContext();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address1, setAddress1] = useState("");
    const [address2, setAddress2] = useState("");
    const [password, setPassword] = useState("");
    const [adding, setAdding] = useState(false);
    const [role, setRole] = useState<RoleType>(RoleEnum.User);
    const [plan, setPlan] = useState<PlanEnum>(PlanEnum.Free);
    const [credits, setCredits] = useState(100);
    const [customerType, setCustomerType] = useState(CustomerType.Individual);
    const [companyName, setCompanyName] = useState("");
    const [companyAddress, setCompanyAddress] = useState("");
    const [companyWebsite, setCompanyWebsite] = useState("");
    const [companyRegistrationNumber, setCompanyRegistrationNumber] = useState("");


    const onAdd = async (event: FormEvent) => {
        event.preventDefault();

        if (!firstName) {
            toast.notify("Please input valid name");
            return;
        }

        if (!lastName) {
            toast.notify("Please input valid name");
            return;
        }

        // validation
        if (!validateEmail(email)) {
            toast.notify("Please input valid Email");
            return;
        }

        let payload: any = {firstName, lastName, email: email.toLowerCase(), password, address1, address2, role, credits, customerType, plan: plan == PlanEnum.Free ? 0 : 1 };
        if (customerType == CustomerType.Individual) {
            if (!phone) {
                toast.notify("Please input valid phone number");
                return;
            }

            payload = {...payload, phone};
        } else {
            if (!companyName) {
                toast.notify("Please input company name");
                return;
            }

            if (!companyRegistrationNumber) {
                toast.notify("Please input company registration number");
                return;
            }

            if (!companyAddress) {
                toast.notify("Please input company name");
                return;
            }

            if (!companyWebsite) {
                toast.notify("Please input website");
                return;
            }

            payload = {...payload, companyName, companyRegistrationNumber, companyAddress, companyWebsite};
        }

        setAdding(true);

        const res = await Apis.addProfile(payload);
        if (res.success) {
            toast.notify("Customer added");
            onClose(true);
        } else {
            toast.notify(res.error_message);
        }

        setAdding(false);
    }

    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="lg" fullWidth>
            <DialogTitle className="font-quicksand p-8 text-4xl font-bold">
                Add Customer
                <IconButton
                    aria-label="close"
                    onClick={() => onClose(false)}
                    sx={{
                        position: 'absolute',
                        right: 24,
                        top: 24,
                    }}
                >
                    <Close/>
                </IconButton>
            </DialogTitle>
            <DialogContent className="sm:px-8 sm:py-6 px-2 py-2">
                <form onSubmit={onAdd}>
                    <div className="sm:flex gap-4 w-full">
                        <div className="w-full">
                            <div className="">
                                <TextInput label="First Name" value={firstName}
onChange={setFirstName}
                                           placeholder={"First Name"}
                                           id="keyword" required/>
                            </div>
                            <div className="mt-4">
                                <TextInput label="Last Name" value={lastName}
onChange={setLastName}
                                           placeholder={"Last Name"}
                                           id="keyword" required/>
                            </div>
                            <div className="mt-4">
                                <TextInput label="Password" value={password}
                                           onChange={setPassword}
                                           placeholder={"Password"}
                                           id="password" type="password"
                                           required/>
                            </div>
                            <div className="mt-4">
                                <TextInput label="Email" value={email}
onChange={setEmail}
                                           placeholder={"Email"}
                                           id="keyword" required/>
                            </div>
                            <div className="mt-4">
                                <AddPlanSelect plan={plan} onSelect={setPlan}/>
                            </div>
                            <div className="mt-4">
                                <TextInput label="Credits" value={credits.toString()}
                                           onChange={(val) => setCredits(Number(val))} type="number"
                                           placeholder={"Credits"}
                                           id="keyword" required/>
                            </div>
                            <div className="mt-4">
                                <AddRoleSelect role={role} isAdmin={user?.role == RoleEnum.Admin} onSelect={setRole}/>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="">
                                <TextInput label="Address" value={address1}
                                           onChange={setAddress1}
                                           placeholder={"Address 1"}
                                           id="keyword" required/>
                                <TextInput value={address2} onChange={setAddress2}
                                           placeholder={"Address 2"}
                                           id="keyword" required={false}/>
                            </div>
                            <RadioGroup
                                row
                                className="mt-4"
                                value={customerType}
                                onChange={(event, value) => { setCustomerType(value as CustomerType); }}
                                name="customer-type"
                            >
                                <FormControlLabel value={CustomerType.Individual} control={<Radio />} label="Individual" />
                                <FormControlLabel value={CustomerType.Company} control={<Radio />} label="Company" />
                            </RadioGroup>
                            {
                                customerType == CustomerType.Company ? (
                                    <div className="mt-4">
                                        <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}
                                               htmlFor="comapny_name">
                                            Company Details <span className="text-red">*</span>
                                        </label>
                                        <div className="mt-2">
                                            <TextInput placeholder="Company Legal Name" value={companyName} onChange={setCompanyName}
                                                       required={false} id="company_name"/>
                                        </div>
                                        <div className="mt-2">
                                            <TextInput placeholder="Company Registration Number" value={companyRegistrationNumber} onChange={setCompanyRegistrationNumber}
                                                       required={false} id="company_registration_number"/>
                                        </div>
                                        <div className="mt-2">
                                            <TextInput placeholder="Company Address" value={companyAddress} onChange={setCompanyAddress}
                                                       required={false} id="company_address"/>
                                        </div>
                                        <div className="mt-2">
                                            <TextInput placeholder="Website" value={companyWebsite} onChange={setCompanyWebsite}
                                                       required={false} id="website"/>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mt-4">
                                        <TextInput label="Phone" value={phone}
                                                   onChange={setPhone}
                                                   placeholder={"Phone"}
                                                   id="keyword" required/>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                    <div className="flex gap-4 mt-4 justify-end">
                        <button
                            type="button"
                            className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => onClose(false)}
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
            </DialogContent>
        </Dialog>)
}