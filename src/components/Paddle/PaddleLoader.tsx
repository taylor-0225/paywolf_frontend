import Script from "next/script";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { useAuthContext } from "@/auth/context";

export function PaddleLoader() {
    const { reAuth } = useAuthContext();

    return (
        <Script
            src="https://cdn.paddle.com/paddle/v2/paddle.js"
            onLoad={() => {
                if (process.env.NEXT_PUBLIC_PADDLE_SANDBOX == "true") {
                    Paddle.Environment.set("sandbox");
                }
                Paddle.Setup({
                    token: process.env.NEXT_PUBLIC_PADDLE_TOKEN,
                    eventCallback: (event: any) => {
                        // console.log('event', event);
                        if(event.name == 'checkout.completed') {
                            const customerId = event.data.customer.id;
                            const email = event.data.customer.email;
                            const addressId = event.data.customer.address.id;
                            const priceId = event.data.items[0].price_id;
                            const total = event.data.totals.total;
                            Apis.createPaddlePayment({ email, customerId, addressId, priceId, total }).then(() => {
                                toast.notify("Purchased credits successfully");

                                // re auth
                                reAuth();
                            }).catch((error: any) => {
                                toast.notify(error.message, { type: "error" });
                            })
                        }
                    }
                });
            }}
        />
    );
}