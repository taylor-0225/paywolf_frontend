"use client";
import React, { useEffect, useMemo, useState } from "react";
import ProgressBar from "@/components/Settings/ProgressBar";
import { getCountryLabel } from "@/utils/common";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { scaleLinear } from "d3-scale";
import { COUNTRIES } from "@/utils/constants";

interface TopCountryProps {
    country: string;
    code: string;
    users: number;
    percent: number;
    color: string;
}

function TopCountry({code, country, users, percent, color}: TopCountryProps) {
    return (
        <div className="py-6 flex items-center md:min-w-[280px] gap-4">
            <img
                loading="lazy"
                className="object-cover rounded-full w-10 h-10 border-[0.5px]"
                src={`https://flagcdn.com/w20/${code.toLowerCase()}.png`}
                srcSet={`https://flagcdn.com/w40/${code.toLowerCase()}.png 2x`}
                alt=""
            />
            <div className="flex-grow">
                <div className="flex items-center justify-between mb-1">
                    <label className="text-lg font-bold">{country}</label>
                    <label className="font-inter font-bold text-lg">{users}/{percent}%</label>
                </div>
                <ProgressBar color={color} value={percent}/>
            </div>
        </div>
    )
}

export default function TopLocations({ data }: { data: Array<{country: string, users: number, percent: number}>}) {
    const topCountries = data.map((item) => {
        const country = COUNTRIES.find(c => c.country == item.country);
        if (country) {
            return {
                ...item,
                lat: country.lat,
                lng: country.lng,
                countryCode: country.code,
            }
        }
        return {
            ...item,
            lat: 0,
            lng: 0,
            countryCode: "",
        }
    })

    const colors = ["#86E3D8", "#86B1E3", "#FAE31B", "#FFAC5F", "#FF7575"];
    const [maxValue, setMaxValue] = useState(100);

    const popScale = useMemo(
        () => scaleLinear().domain([0, maxValue]).range([20, 90]),
        [maxValue]
    );

    return (
        <div className="rounded-3xl bg-white py-5 md:px-10 px-4">
            <div className="mb-4">
                <label className="title3">Top location for User</label>
            </div>
            <div className="flex md:flex-nowrap flex-wrap justify-center">
                <div className="w-full">
                    {
                        topCountries.map((c, index) => <TopCountry key={index} code={c.countryCode}
country={c.country} users={c.users}
                                                                   percent={c.percent}
                                                                   color={colors[index % colors.length]}/>)
                    }
                </div>
                <ComposableMap projectionConfig={{rotate: [-10, 0, 0]}}>
                    <Geographies geography="/static/map/geo.json">
                        {({geographies}) =>
                            geographies.map((geo) => (
                                <Geography key={geo.rsmKey} geography={geo} fill="#DDD"/>
                            ))
                        }
                    </Geographies>
                    {topCountries.map(({countryCode, lng, lat, percent}, index) => {
                        const color = colors[index % colors.length];
                        return (
                            <Marker key={countryCode} coordinates={[lng, lat]}>
                                <circle fill={color + "47"} r={popScale(percent)}/>
                                <circle fill={color + "61"} r={popScale(percent) * 3 / 4}/>
                                <circle fill="#FFF" r={popScale(percent) / 6}/>
                                <circle fill={color} r={popScale(percent) / 12}/>
                            </Marker>
                        );
                    })}
                </ComposableMap>
            </div>
        </div>
    );
}