import React, { useState } from 'react';
import { Area, AreaChart, Tooltip, XAxis, YAxis } from 'recharts';


const AnalysisChart = ({ loading, data }) => {
    if (data == null) {
        return (
            <div>
                <h1>Loading...</h1>
            </div>
        )
    }
    if (data.length == 0) {
        return (
            <div>
                <h1>No transaction yet.</h1><br />
                <h4>Start adding your expenses and income to see where your money goes.</h4>
            </div>
        )
    }
    else {

        const [selectedOption, setSelectedOption] = useState("savings")

        const monthNames = [
            "",
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ]

        let prevMonth = data[0].month - 1
        let prevYear = data[0].year
        if (prevMonth == 0) {
            prevMonth = 12
            prevYear--
        }
        const initialData = {
            income: 0,
            expense: 0,
            year: prevYear,
            month: prevMonth,
            savings: 0,
            label: `${monthNames[prevMonth]} '${String(prevYear).slice(-2)}`
        }
        const typeColors = {
            savings: "#008cff",
            income: "#00ffaa",
            expense: "#FF5C7A"
        }
        const AreaChart1 = ({ data }) => (
            <AreaChart
                style={{ width: '100%', aspectRatio: 3 }}
                responsive
                data={[initialData, ...data]}
                margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="20%" stopColor={typeColors[selectedOption]} stopOpacity={1} />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity={0.1} />
                    </linearGradient>
                </defs>
                <XAxis dataKey="label" interval={0} fontSize={12} />
                <YAxis width="auto" tickFormatter={(value) => `₹${value.toLocaleString("en-US")}`} fontSize={12} />
                <Tooltip
                    formatter={(value) => [
                        `₹${Number(value).toLocaleString("en-US")}`,
                        "Savings"
                    ]}
                />

                <Area
                    type="monotone"
                    dataKey={selectedOption}
                    stroke={typeColors[selectedOption]}
                    fillOpacity={1}
                    fill="url(#colorUv)"
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                />
            </AreaChart>
        )

        function handleChange(e) {
            setSelectedOption(e.target.value)
        }

        const chartData = data.map(item => ({
            ...item,
            label: `${monthNames[item.month]} '${String(item.year).slice(-2)}`
        }))

        return (
            <div>
                <h3 style={{ display: "inline", marginRight: "10px" }}>Monthly analysis</h3>
                <select id='select' value={selectedOption} onChange={handleChange} autoFocus>
                    <option value="savings">Savings</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <br />
                <br />
                <AreaChart1 data={chartData} />
            </div>
        )
    }
}

export default AnalysisChart;