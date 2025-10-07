import React from "react"

export default function Table({columns, EmptyMessage= "No data Found", data}){

    return(
        <div>
            <table className="min-w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr className="border">
                        {columns.map((col,index)=>(
                            <th key={index} className="border px-2 py-1">{col.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {
                        Array.isArray(data) && data.length > 0 ? (
                            data.map((row,index) => (
                                <tr key={index} className="border">
                                    {columns.map((col,colIndex) => (
                                        <td key={colIndex} className="border px-2 py-1">
                                            {col.render ? col.render (data) : row[col.accessor]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ):(
                            <tr>
                                <td colSpan={columns.length}>{EmptyMessage}</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )

}