import React, {FormEvent, useState} from "react";
import {
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Switch
} from "@mui/material";
import {Close, Person} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import {BillingAddressType, CustomerType} from "@/types";
import {useAuthContext} from "@/auth/context";
import CountrySelect2 from "@/components/Settings/CountrySelect2";

interface Props {
    onClose: (refresh: boolean) => void;
    address: BillingAddressType
}

export default function UpdateBillingAddressDlg({onClose, address}: Props) {
    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="lg" fullWidth>
            <DialogTitle className="font-quicksand p-8 text-4xl font-bold">
                Billing Address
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
            <DialogContent className="sm:px-8 sm:py-6 px-4 py-2">
                <BillingAddressForm onClose={onClose} address={address}/>
            </DialogContent>
        </Dialog>)
}

function BillingAddressForm({ onClose, address }: Props) {
    const { user } = useAuthContext();
    return user?.customerType == CustomerType.Individual ? <PersonBillingAddress onClose={onClose} address={address} /> : <CompanyBillingAddress onClose={onClose} address={address} />;
}

function PersonBillingAddress({ onClose, address: baddr }: Props) {
    const [firstName, setFirstName] = useState(baddr.firstName);
    const [lastName, setLastName] = useState(baddr.lastName);
    const [country, setCountry] = useState(baddr.country);
    const [address, setAddress] = useState(baddr.address);
    const [vatId, setVatId] = useState(baddr.vatId);
    const [phone, setPhone] = useState(baddr.phone);
    const [updating, setUpdating] = useState(false);
    const [isActive, setIsActive] = useState(false);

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

        if (!address) {
            toast.notify("Please input valid address");
            return;
        }

        let payload: any = {id: baddr.id, firstName, lastName, address, phone, vatId, country, isActive };

        setUpdating(true);

        const res = await Apis.updateBillingAddress(payload);
        if (res.success) {
            toast.notify("Billing address added");
            onClose(true);
        } else {
            toast.notify(res.error_message);
        }

        setUpdating(false);
    }

    return (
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
                        <TextInput label="Phone (Optional)" value={phone}
                                   onChange={setPhone}
                                   placeholder={"+852 19850622"}
                                   id="phone" type="text"
                                   required={false}/>
                    </div>
                    <div className="mt-4">
                        <CountrySelect2 country={country} onSelect={setCountry} textStyle={{ fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black" }}/>
                    </div>
                </div>
                <div className="w-full">
                    <div className="">
                        <TextInput label="Last Name" value={lastName}
                                   onChange={setLastName}
                                   placeholder={"Last Name"}
                                   id="keyword" required/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="VatID (Optional)" value={vatId}
                                   onChange={setVatId}
                                   placeholder={"VAT ID ( Optional )"}
                                   id="vatid" type="text"
                                   required={false}/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="FullAddress" value={address}
                                   onChange={setAddress}
                                   placeholder={"Address"}
                                   id="keyword" required/>
                    </div>
                    <div className="mt-4">
                        <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}}>
                            Status
                        </label>
                        <div className="text-gray-400">
                            <FormControlLabel control={<Switch checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />} label="Active" />
                        </div>
                    </div>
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

function CompanyBillingAddress({ onClose, address }: Props) {
    const [companyName, setCompanyName] = useState(address.companyName);
    const [companyAddress, setCompanyAddress] = useState(address.companyAddress);
    const [companyWebsite, setCompanyWebsite] = useState(address.companyWebsite);
    const [companyRegistrationNumber, setCompanyRegistrationNumber] = useState(address.registrationNumber);
    const [contactPersonName, setContactPersonName] = useState(address.contactPersonName);
    const [country, setCountry] = useState(address.country);
    const [updating, setUpdating] = useState(false);
    const [isActive, setIsActive] = useState(address.isActive);

    const onAdd = async (event: FormEvent) => {
        event.preventDefault();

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

        const payload = {id: address.id, companyName, companyRegistrationNumber, companyAddress, companyWebsite, contactPersonName, isActive};

        setUpdating(true);

        const res = await Apis.updateBillingAddress(payload);
        if (res.success) {
            toast.notify("Billing address updated");
            onClose(true);
        } else {
            toast.notify(res.error_message);
        }

        setUpdating(false);
    }

    return (
        <form onSubmit={onAdd}>
            <div className="sm:flex gap-4 w-full">
                <div className="w-full">
                    <div className="">
                        <TextInput label="Company Legal Name" placeholder="Company Legal Name" value={companyName} onChange={setCompanyName}
                                   required id="company_name"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Website" placeholder="Website" value={companyWebsite} onChange={setCompanyWebsite}
                                   required={false} id="website"/>
                    </div>
                    <div className="mt-4">
                        <CountrySelect2 country={country} onSelect={setCountry} />
                    </div>
                </div>
                <div className="w-full">
                    <div className="">
                        <TextInput label="Company Address" placeholder="Company Address" value={companyAddress} onChange={setCompanyAddress}
                                   required id="company_address"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Company Registration Number" placeholder="Company Registration Number" value={companyRegistrationNumber} onChange={setCompanyRegistrationNumber}
                                   required={false} id="company_registration_number"/>
                    </div>
                    <div className="mt-4">
                        <TextInput label="Contact Person Name" placeholder="Contact Person Name" value={contactPersonName} onChange={setContactPersonName}
                                   required={false} id="contact_person_name"/>
                    </div>
                    <div className="mt-4">
                        <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}}>
                            Status
                        </label>
                        <div className="text-gray-400">
                            <FormControlLabel control={<Switch checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />} label="Active" />
                        </div>
                    </div>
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