import React from 'react'
import '../Styles/IncomeExpensePage.css'
import { useTransaction } from '../context/TransactionContext'
import TransactionSummeryChart from '../components/Transaction_components/TransactionSummaryChart'
import TransactionCategoryChart from '../components/Transaction_components/TransactionCategoryChart'
import TransactionList from '../components/Transaction_components/TransactionList'

const customcolors = {
    chartBarColor: "#00ffaa",
    chartStrokeColor: "#00b87b",
    generalColor: "#2de6a8",
    transactionContainerColor: "#1fd99b1b",
}

const IncomePage = () => {
    const { allTransactions, categoryWiseTransactions, addTransaction, deleteTransaction, updateTransaction } = useTransaction()
    if (allTransactions == null || categoryWiseTransactions == null) {
        return (<div>Loading...</div>)
    }

    let filteredData1, filteredData2;
    if (allTransactions != null) {
        filteredData1 = filterIncomeOnly(allTransactions)
    }

    if (categoryWiseTransactions != null) {
        filteredData2 = filterIncomeOnly(categoryWiseTransactions)
    }

    return (
        <div className='incomePage'>
            <h2>All Income Transactions</h2>
            <div className='incomeCharts'>
                <TransactionSummeryChart barChartData={filteredData1} customcolors={customcolors} />
                <TransactionCategoryChart radarChartData={filteredData2} customcolors={customcolors} />
            </div>
            <div className='transactions'>
                <TransactionList transactionType="income" data={filteredData1} addTransaction={addTransaction} deleteTransaction={deleteTransaction} updateTransaction={updateTransaction} customcolors={customcolors} />
            </div>
        </div>
    )
}

function filterIncomeOnly(data) {
    return data.filter(item => item.type == "income")
}

export default IncomePage