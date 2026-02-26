"use client";
import React, { useState } from "react";
import { PieChart, Pie, Sector, ResponsiveContainer } from "recharts";

// rechart warning
// Warning: Text: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.
const error = console.error;
console.error = (...args: any) => {
    if (/defaultProps/.test(args[0])) return;
    error(...args);
};

const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const {
        cx,
        cy,
        midAngle,
        innerRadius,
        outerRadius,
        startAngle,
        endAngle,
        fill,
        payload,
        percent,
        value,
    } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? "start" : "end";
    const percentLabel = Math.floor(percent * 100);

    return (
        <g>
            <text
                x={cx}
                y={cy}
                dy={20}
                textAnchor="middle"
                fill="white"
                fontSize={54}
                fontWeight="bold"
                fontFamily="Inter"
            >
                {percentLabel}% <br />
            </text>
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={startAngle}
                endAngle={endAngle}
                edgeMode={0.0}
                fill={payload.color}
            />
        </g>
    );
};

interface Props {
    data: Array<{ name: string; value: number }>;
}

const UsedPie = ({ data }: Props) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const onPieEnter = (data: any, index: number) => {
        if (data.name == "Used") {
            setActiveIndex(index);
        }
    };

    return (
        <div style={{ width: "100%", height: "260px" }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart width={300} height={260}>
                    <Pie
                        activeIndex={activeIndex}
                        activeShape={renderActiveShape}
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={115}
                        fill="#4F4F4F"
                        dataKey="value"
                        onMouseEnter={onPieEnter}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default UsedPie;
