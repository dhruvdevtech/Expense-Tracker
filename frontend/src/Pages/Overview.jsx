import React from 'react'
import { useTransaction } from '../context/TransactionContext';

import SummaryCards from '../components/Overview_components/SummaryCards'
import AnalysisChart from '../components/Overview_components/AnalysisChart';
import '../Styles/Overview.css'
import RecentTransactions from '../components/Overview_components/RecentTransactions';

import wallet_icon from '../Assets/images/wallet-icon.svg'
import income_icon from '../Assets/images/income-icon.svg'
import expense_icon from '../Assets/images/expense-icon.svg'

const Overview = () => {
    const { loading, totalAmounts, monthlyBalance, recentTransactions} = useTransaction()
    return (
        <div className='overview-container'>
            <div className='overview-top'>
                <SummaryCards loading={loading} image={wallet_icon} title={"Balance"} netAmount={totalAmounts?.totalBalance ?? 'N/A'}  />
                <SummaryCards loading={loading} image={income_icon} title={"Income"} netAmount={totalAmounts?.totalIncome ?? 'N/A'}  />
                <SummaryCards loading={loading} image={expense_icon} title={"Expense"} netAmount={totalAmounts?.totalExpense ?? 'N/A'}  />
            </div>
            <div className='overview-mid'>
                <AnalysisChart loading={loading} data={monthlyBalance} />
            </div>
            <div className='overview-bottom'>
                <RecentTransactions loading={loading} data={recentTransactions} />
            </div>
        </div>
    )
}

export default Overview