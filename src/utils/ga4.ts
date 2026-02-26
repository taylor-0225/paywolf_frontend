import ReactGA from "react-ga4";
import { GA_MEASUREMENT_ID } from "@/config";

export class GoogleAnalytics4 {
    static pageView(path: string) {
        ReactGA.initialize(GA_MEASUREMENT_ID);
        ReactGA.send({ hitType: "pageview", page: path });
    }

    static purchase(tid: string, price: number, planId: string, planName: string) {
        ReactGA.initialize(GA_MEASUREMENT_ID);
        ReactGA.gtag('event', 'purchase', {
            transaction_id: tid,
            value: price,
            items: [
                {
                    item_id: planId,
                    item_name: planName,
                    item_category: "plan",
                    quantity: 1,
                }
            ]
        })
    }

    static refund(tid: string, price: number, planId: string, planName: string) {
        ReactGA.initialize(GA_MEASUREMENT_ID);
        ReactGA.gtag('event', 'refund', {
            transaction_id: tid,
            value: price,
            items: [
                {
                    item_id: planId,
                    item_name: planName,
                    item_category: "plan",
                    quantity: 1,
                }
            ]
        })
    }
}