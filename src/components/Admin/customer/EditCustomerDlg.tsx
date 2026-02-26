import {
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Switch
} from "@mui/material";
import {Close, ErrorOutline} from "@mui/icons-material";
import React, {FormEvent, useEffect, useState} from "react";
import TextInput2 from "@/components/TextInput/TextInput2";
import CountrySelect2 from "@/components/Settings/CountrySelect2";
import {CustomerType, PlanEnum, RoleEnum, RoleType, User} from "@/types";
import RoleSelect from "@/components/Admin/customer/RoleSelect";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {hasNumberLetter, hasUpperCase} from "@/utils/validator";
import {useAuthContext} from "@/auth/context";
import PlanSelect from "@/components/Admin/customer/PlanSelect";


interface Props {
    customer: User | null;
    onClose: (refresh: boolean) => void;
}

export default function EditCustomerDlg({onClose, customer}: Props) {
    const { user } = useAuthContext();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [vatId, setVatID] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [country, setCountry] = useState("US");
    const [role, setRole] = useState<RoleType>(RoleEnum.User);
    const [plan, setPlan] = useState<PlanEnum>(PlanEnum.Free);
    const [active, setActive] = useState(false);
    const [credits, setCredits] = useState(0);
    const [saving, setSaving] = useState(false);
    const [customerType, setCustomerType] = useState(CustomerType.Individual);
    const [companyName, setCompanyName] = useState("");
    const [companyAddress, setCompanyAddress] = useState("");
    const [companySite, setCompanySite] = useState("");
    const [companyRegistrationNumber, setCompanyRegistrationNumber] = useState("");

    useEffect(() => {
        if (customer) {
            setFirstName(customer.firstName);
            setLastName(customer.lastName);
            setPhone(customer.phone);
            setVatID(customer.vatId ?? "");
            setEmail(customer.email);
            setCountry(customer.country);
            setRole(customer.role);
            setPlan(customer.plan == 0 ? PlanEnum.Free : PlanEnum.Ultimate);
            setCredits(customer.credits);
            setActive(customer.isActive);
            setCompanyName(customer.company ?? "");
            setCompanyAddress(customer.companyAddress ?? "");
            setCompanySite(customer.companySite ?? "");
            setCompanyRegistrationNumber(customer.registrationNumber ?? "");
            setCustomerType(customer.customerType);
        }
    }, [customer]);

    const onSave = async (event: FormEvent) => {
        event.preventDefault();
        if (!customer) return;
        if (password) {
            if (password.length < 8 || !hasNumberLetter(password) || !hasUpperCase(password)) {
                toast.notify("Use 8 or more characters with a mix of letters, numbers & uppercase letter.");
                return;
            }
            if (!confirm("Are your sure to update the customer's password?")) {
                return;
            }
        }

        let payload: any = {
            firstName,
            lastName,
            email: email.toLowerCase(),
            country,
            role,
            plan: plan == PlanEnum.Free ? 0 : 1,
            isActive: active,
            credits,
        };

        if (customerType == CustomerType.Company) {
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

            if (!companySite) {
                toast.notify("Please input website");
                return;
            }
            payload = {...payload, companyName, companyRegistrationNumber, companyAddress, companySite};
        } else {
            payload = {...payload, vatId, phone};
        }

        setSaving(true);
        if (password) {
            payload = {
                ...payload,
                password,
            }
        }
        const res = await Apis.updateCustomer(customer.id, payload);
        if (res.success) {
            toast.notify("Customer updated");
            onClose(true);
        } else {
            toast.notify(res.error_message, {type: "error"});
        }

        setSaving(false);
    }

    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="lg" fullWidth>
            <DialogTitle className="font-quicksand p-8 text-4xl font-bold">
                Edit Customer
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
            <DialogContent className="px-8 py-6">
                <form autoComplete="off" onSubmit={onSave}>
                    <div className="rounded-2xl bg-primary-light p-6 mt-6">
                        <div className="flex gap-2">
                            <TextInput2 placeholder="First Name" value={firstName}
                                        name="first_name"
                                        onChange={setFirstName} required
                                        id="first-name"/>
                            <TextInput2 placeholder="Last Name" value={lastName}
                                        name="last_name"
                                        onChange={setLastName} required
                                        id="last-name"/>
                        </div>
                        {
                            customerType == CustomerType.Individual &&
                            <div className="flex gap-2 mt-2">
                                <TextInput2 placeholder="" label="Contact Phone"
                                            name="phone"
                                            value={phone} onChange={setPhone}
                                            required
                                            id="contact-phone"/>
                                <TextInput2 placeholder="" label="VAT ID"
                                            name="vat_id"
                                            value={vatId} onChange={setVatID}
                                            required={false}
                                            id="vat-id"/>
                            </div>
                        }
                        <div className="flex gap-2 mt-2">
                            <TextInput2 placeholder="" label="Email"
                                        name="email"
                                        value={email} onChange={setEmail}
                                        required
                                        id="email"/>
                            <CountrySelect2 country={country} onSelect={setCountry} className="px-5 py-4" />
                        </div>
                        <div className="flex gap-2 mt-2">
                            <TextInput2 placeholder="Password" label="Password"
                                        name="new_password"
                                        value={password} onChange={setPassword}
                                        id="new-password" type="password"
                                        required={false}/>
                            <RoleSelect role={role} disabled={user?.role == RoleEnum.Staff} onSelect={setRole}/>
                        </div>
                        <div className="flex gap-2 mt-2">
                            <PlanSelect plan={plan} onSelect={setPlan}/>
                            <TextInput2 placeholder="" label="Credits"
                                        name="credits"
                                        type="number" value={credits.toString()}
                                        onChange={(value) => setCredits(Number(value))}
                                        disabled={role != RoleEnum.User}
                                        required={false}
                                        id="credits"/>
                        </div>
                        {
                            customerType == CustomerType.Company &&
                            <div className="mt-2">
                                <div className="w-full rounded-xl bg-white px-5 py-4">
                                    <div className="mb-4">
                                        <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}}>
                                            Company Details
                                        </label>
                                    </div>
                                    <div className="rounded-[8px] flex items-center gap-2 text-gray-400 py-3">
                                        <input
                                               className="focus-visible:outline-0 text-black-100 w-full text-md font-inter"
                                               value={companyName}
                                               onChange={(event) => setCompanyName(event.target.value)}
                                               placeholder="Company Legal Name"
                                               type="text"
                                               required={false}
                                               autoComplete="new-password" aria-autocomplete="none"
                                               />
                                        <input
                                            className="focus-visible:outline-0 text-black-100 w-full text-md font-inter"
                                            value={companyRegistrationNumber}
                                            onChange={(event) => setCompanyRegistrationNumber(event.target.value)}
                                            placeholder="Company Registration Number"
                                            type="text"
                                            required={false}
                                            autoComplete="new-password" aria-autocomplete="none"
                                        />
                                    </div>
                                    <div className="rounded-[8px] flex items-center gap-2 text-gray-400 py-3">
                                        <input
                                            className="focus-visible:outline-0 text-black-100 w-full text-md font-inter"
                                            value={companyAddress}
                                            onChange={(event) => setCompanyAddress(event.target.value)}
                                            placeholder="Company Address"
                                            type="text"
                                            required={false}
                                            autoComplete="new-password" aria-autocomplete="none"
                                        />
                                        <input
                                            className="focus-visible:outline-0 text-black-100 w-full text-md font-inter"
                                            value={companySite}
                                            onChange={(event) => setCompanySite(event.target.value)}
                                            placeholder="Website"
                                            type="text"
                                            required={false}
                                            autoComplete="new-password" aria-autocomplete="none"
                                        />
                                    </div>
                                </div>
                            </div>
                        }
                        <div className="w-full rounded-xl bg-white mt-2 px-5 py-4">
                            <label style={{
                                fontWeight: 700,
                                fontSize: 12,
                                lineHeight: "18px",
                                color: "#1C1C1C66",
                                fontFamily: "Inter"
                            }}>
                                Status
                            </label>
                            <div className="text-gray-400">
                                <FormControlLabel control={<Switch checked={active}
                                                                   onChange={(event) => setActive(event.target.checked)}/>}
                                                  label="Active"/>
                            </div>
                        </div>

                        {
                            customer && customer.isActive && !active &&
                            <div className="rounded-2xl bg-white p-6 mt-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-md font-bold text-black-100">Notifications</label>
                                    <span className="bg-red text-white px-2 py-1 rounded-md text-sm">
                                    Deactivate Account
                                </span>
                                </div>

                                <div className="mt-4 rounded-xl bg-primary-purple-50 flex text-black-100 p-4">
                                    <div><ErrorOutline className="w-5 h-5"/></div>
                                    <div className="ml-2 pt-1">
                                        <div className="font-inter text-md">You Are Deactivating This Account</div>
                                    </div>
                                </div>
                                <div className="flex items-center h-5 mt-4">
                                    <input
                                        id="confirm-deactivation"
                                        type="checkbox"
                                        value=""
                                        className="w-4 h-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                                        required
                                    />
                                    <label
                                        htmlFor="confirm-deactivation"
                                        className="ml-2 text-md font-inter text-black-100 dark:text-white"
                                    >
                                        I confirm this account deactivation
                                    </label>
                                </div>
                            </div>
                        }

                    </div>

                    <div className="flex gap-4 mt-8 justify-end">
                        <button
                            type="button"
                            className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => onClose(false)}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        >
                            {saving ? (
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

            </DialogContent>
        </Dialog>
    );
}