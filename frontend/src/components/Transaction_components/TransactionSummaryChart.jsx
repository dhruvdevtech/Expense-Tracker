import React from 'react'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'


function BarChart1({ BarData, customcolors }) {
    return (
        <BarChart
            style={{ width: '100%', height: '400px' }}
            responsive
            data={BarData}
        >
            <CartesianGrid strokeDasharray="0" opacity={0.2} stroke={customcolors.chartStrokeColor} strokeWidth={1.5} />
            <XAxis dataKey="label" stroke='black' fontSize={14} />
            <YAxis width="auto" tickFormatter={value => value} stroke='black' />
            <Tooltip />
            <Bar dataKey="amount" stroke={customcolors.chartStrokeColor} strokeWidth={1.5}
                barSize={BarData.length >= 12 ? 30 : BarData.length >= 6 ? 60 : 90}
                fill={customcolors.chartBarColor} fillOpacity={0.8}
                activeBar={{ fill: 'white', stroke: 'black' }}
                radius={[20, 20, 0, 0]}
            />
        </BarChart>
    )
}


function modifyDate(oldData) {

    return oldData.map(item => ({
        ...item,
        label: new Date(item.transactionDate)
            .toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
                day: "2-digit",
                month: "short",
                year: "2-digit",
            })
    }))
}


const TransactionSummaryChart = ({ barChartData, customcolors }) => {

    if (barChartData == null) {
        return (<h1 className='barChartContainer'>Loading...</h1>)
    }

    if (barChartData.length != 0) {
        const modifiedBarChartData = modifyDate(barChartData)
        return (
            <div className='barChartContainer'>
                <BarChart1 BarData={modifiedBarChartData} customcolors={customcolors} />
            </div>
        )
    }
}

export default TransactionSummaryChart