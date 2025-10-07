import React from "react";
import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid, Cell } from "recharts";

export default function BarChartComponent({data,title,color }){
    //sort data to get the biggest demand category at top
const sortedData = [...data].sort((a, b)=>b.value - a.value)
    return(
        <div className="bg-white p-4 rounded-2xl shadow-md w-full mt-3">
            {title && <h6 className="text-lg font-semibold mb-3">{title}</h6>}

            <ResponsiveContainer width='100%' height={300}>
                <BarChart
                layout="vertical"
                data={sortedData}
                margin={{top:20, right:20, left:10,bottom:20}}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number"></XAxis>
                    <YAxis type="category" dataKey="category"></YAxis>
                    <Tooltip />
                    <Bar dataKey="value"  radius={[4,4,4,4]}>
                        {data.map((entry, index)=>(
                            <Cell
                            key = {`cell-${index}`}
                            fill = {color ? color[index % color.length] : "#2563EB"}
                            ></Cell>
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}