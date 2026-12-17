import React from 'react'
import '../Styles/IncomeExpensePage.css'
import { useTransaction } from '../context/TransactionContext'
import TransactionSummeryChart from '../components/Transaction_components/TransactionSummaryChart'
import TransactionCategoryChart from '../components/Transaction_components/TransactionCategoryChart'
import TransactionList from '../components/Transaction_components/TransactionList'

const customcolors = {
    chartBarColor: "#FF5C7A",
    chartStrokeColor: "#be0023",
    generalColor: "#FF5C7A",
    transactionContainerColor: "#e8284b1d",
}

const ExpensePage = () => {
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
        <div className='expensePage'>
            <h2>All Expense Transactions</h2>
            <div className='expenseCharts'>
                <TransactionSummeryChart barChartData={filteredData1} customcolors={customcolors} />
                <TransactionCategoryChart radarChartData={filteredData2} customcolors={customcolors} />
            </div>
            <div className='transactions'>
                <TransactionList transactionType="expense" data={filteredData1} addTransaction={addTransaction} deleteTransaction={deleteTransaction} updateTransaction={updateTransaction} customcolors={customcolors} />
            </div>
        </div>
    )
}

function filterIncomeOnly(data) {
    return data.filter(item => item.type == "expense")
}

export default ExpensePage