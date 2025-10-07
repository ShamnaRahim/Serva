import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function PiechartComponent({title,color,data}){
    const totalRevenue = data.reduce((acc,item)=>acc+item.value , 0);
    return(
        <div className="bg-white p-4 rounded-2xl shadow-md w-full mt-3 mb-4">
            {title && <h6 className="text-lg font-semibold">{title}</h6>}

            <PieChart width = {300} height = {200} >
                <Pie
                data={data}
                cx = "40%"
                cy = "50%"
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
                >
                    {data.map((entry,index)=>(
                        <Cell
                        key={`cell-${index}`}
                        fill={color? color[index % color.length] : "#1E40AF"}
                        ></Cell>
                    ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}></Legend>
            </PieChart>

            {/*total revenue display */}
            <div className="mt-2 text-center">
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-xl font-bold text-gray-900">
                 ₹{totalRevenue.toLocaleString()}
                </p>
            </div>
        </div>
    )
}