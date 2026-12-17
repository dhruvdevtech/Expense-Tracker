import React from 'react'

const RecentTransactions = ({ loading, data }) => {
    if (data == null || loading) {
        return (<div>Loading...</div>)
    }
    if (data.length != 0) {
        return (
            <div>
                <h2>Recent Transactions</h2>
                <div>
                    <div className='recentDivs'>
                        <div>
                            <h2><b>Title</b></h2>
                        </div>
                        <div><h2>Type</h2></div>
                        <div><h2>Category</h2></div>
                        <div><h3>Amount & Date</h3></div>
                    </div>
                    {data.map((item, key) => (
                        <div className='recentDivs' key={key}>
                            <div>
                                <p><b>{item.title}</b></p>
                            </div>
                            <div className={item.type == "expense" ? "expense" : "income"}>
                                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                            </div>
                            <div>
                                {item.category}
                            </div>
                            <div>
                                <h5 className={item.type == "expense" ? "expenseAmt" : "incomeAmt"}>
                                    {item.type == "expense" ? "-" : "+"}₹{(item.amount).toLocaleString("en-US")}
                                </h5>
                                <h4>{new Date(item.transactionDate).toLocaleDateString("en-GB")}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }
}

export default RecentTransactions