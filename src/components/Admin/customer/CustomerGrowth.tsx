import React from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer, BarChart, CartesianGrid, Legend, Bar,
} from "recharts";
import { CustomerGrowthDataType } from "@/types";


// rechart warning
// Warning: Text: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.
const error = console.error;
console.error = (...args: any) => {
    if (/defaultProps/.test(args[0])) return;
    error(...args);
};

interface Props {
    data: Array<CustomerGrowthDataType>;
}

export default function CustomerGrowth({data}: Props) {

    return (
        <div className="rounded-3xl bg-white py-6 md:px-8 px-4">
            <div className="flex justify-between">
                <label className="title2">Customer Growth</label>
            </div>
            <div style={{width: "100%", height: "360px"}}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        width={500}
                        height={300}
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <Legend verticalAlign="top" align="right" wrapperStyle={{ top: -8 }} />
                        <CartesianGrid strokeDasharray="3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="LastYear" fill="#9DB3FF" barSize={12} radius={[10, 10, 0, 0]}/>
                        <Bar dataKey="ThisYear" fill="#3FB8A9" barSize={12} radius={[10, 10, 0, 0]}/>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}