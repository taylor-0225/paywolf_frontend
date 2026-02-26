import React, { useMemo } from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import moment from "moment";


// rechart warning
// Warning: Text: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.
const error = console.error;
console.error = (...args: any) => {
    if (/defaultProps/.test(args[0])) return;
    error(...args);
};

interface Props {
    data: Array<{ sort: string, sales: number, orders: number }>;
    mode: string;
}

export default function OverallSales({data, mode}: Props) {
    const chartData = useMemo(() => {
        const ret = [];
        let numOfRecords = mode == "day" ? 3 : mode == "week" ? 7 : mode == "month" ? 5 : 12;
        const currentWeek = moment().weeks();
        for (let i = numOfRecords - 1; i > -1; i--) {
            let x: string;
            let sort: string;
            if (mode == "day" || mode == "week") {
                sort = moment().subtract(i, "days").format("YYYY-MM-DD");
                x = moment().subtract(i, "days").format("D MMM");
            } else if (mode == "month") {
                sort = moment().subtract(i, "weeks").format("YYYY WW");
                x = moment().subtract(i, "weeks").format("D MMM");
            } else if (mode == "year") {
                sort = moment().subtract(i, "months").format("YYYY-MM-00");
                x = moment().subtract(i, "months").format("MMM");
            } else {
                continue;
            }
            const record = data.find(item => item.sort == sort);
            ret.push({
                x: x,
                sales: record ? record.sales : 0,
                orders: record ? record.orders : 0,
            });
            // console.log(x, currentWeek - i, record);
        }
        return ret;
    }, [data]);

    // console.log(chartData);

    return (
        <div className="rounded-3xl bg-white py-6 px-4">
            <div className="mb-8">
                <label className="title3">Overall Sales</label>
            </div>
            <div style={{width: "100%", height: "300px"}}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        width={500}
                        height={400}
                        data={chartData}
                        margin={{
                            top: 10,
                            right: 30,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#907DFF" stopOpacity={1}/>
                                <stop offset="95%" stopColor="#907DFF" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="x"/>
                        <YAxis/>
                        <Tooltip wrapperStyle={{color: "black"}}/>
                        <Area
                            type="monotone"
                            dataKey="sales"
                            stroke="#2916FF"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorUv)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}