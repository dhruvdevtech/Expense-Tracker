import React from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip } from 'recharts'


function SimpleRadarChart({ RadarData, customcolors }) {
    return (
        <RadarChart
            responsive
            style={{ width: '100%', height: '400px' }}
            data={RadarData}
        >
            <PolarGrid stroke={customcolors.chartStrokeColor} strokeWidth={1.5} opacity={0.2} />
            <PolarAngleAxis dataKey="category" stroke='black' strokeWidth={1.5} />
            {/* <PolarRadiusAxis stroke='gray' angle={90} /> */}
            <Tooltip />
            <Radar dataKey="total" stroke={customcolors.chartStrokeColor} strokeWidth={1.5} fill={customcolors.chartBarColor} fillOpacity={0.5} />
        </RadarChart>
    )
}


const TransactionCategoryChart = ({ radarChartData, customcolors }) => {
    if (radarChartData == null) {
        return (<div>Loading...</div>)
    }
    if (radarChartData.length != 0) {
        return (
            <div className='radarChartContainer'>
                <SimpleRadarChart RadarData={radarChartData} customcolors={customcolors} />
            </div>
        )
    }
}

export default TransactionCategoryChart