"use client";

import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Label} from "recharts";

export default function GraphCard({Data, Title, Units}) {
    //console.log(data);
    return (
        
        <div className="w-full h-[400px] mt-5  rounded-xl border border-[#1F2A3A] bg-[#111827]">

            <ResponsiveContainer width="100%" height="100%">
            
                <LineChart data={Data} margin={{top: 30, right: 25, left: 0, bottom: 0,}}>
                    <Label position="top">{Title} {Units}</Label>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="time"/>

                    <YAxis />

                    <Tooltip />

                    <Line type="monotone" dataKey="temp" stroke="#3B82F6" strokeWidth={2}/>

                </LineChart>

            </ResponsiveContainer>

        </div>
    );
}