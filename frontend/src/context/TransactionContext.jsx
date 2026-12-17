import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react"
import api from "../api/axios"
import { useAuth } from "./AuthContext"

const TransactionContext = createContext()
export const TransactionProvider = ({ children }) => {

    const { user } = useAuth();

    const [totalAmounts, setTotalAmounts] = useState(null)
    const [monthlyBalance, setMonthlyBalance] = useState(null)
    const [recentTransactions, setRecentTransactions] = useState(null)
    const [allTransactions, setAllTransactions] = useState(null)
    const [categoryWiseTransactions, setCategoryWiseTransactions] = useState(null)

    const [loading, setLoading] = useState(false)

    // ----------------------
    // Get Transactions

    async function getAmounts () {
        try {
            setLoading(true)
            const res = await api.get("/transaction/getTotals")
            setTotalAmounts(res.data.data)            
        }
        catch (e) {
            console.error(e)
        }
        finally {
            setLoading(false)
        }
    }

    async function getMonthlyBalance () {
        try {
            setLoading(true)
            const res = await api.get("/transaction/getMonthlyBalance")
            setMonthlyBalance(res.data.data)
        }
        catch (e) {
            console.error(e)
        }
        finally {
            setLoading(false)
        }
    }

    async function getRecentTransactions() {
        try {
            setLoading(true)
            const res = await api.get("/transaction/getRecentTransactions")
            setRecentTransactions(res.data.transactions)
        }
        catch(e) {
            console.error(e)
        }
        finally {
            setLoading(false)
        }
    }

    async function getAllTransactions () {
        try {
            setLoading(true)
            const res = await api.get("/transaction/getAll")
            setAllTransactions(res.data.transactions)
        }
        catch (e) {
            console.error(e)
        }
        finally {
            setLoading(false)
        }
    }
    

    async function getCategoryWiseTransactions () {
        try {
            setLoading(true)
            const res = await api.get("/transaction/getCategoryWiseTransactions")
            setCategoryWiseTransactions(res.data.transactions)
        }
        catch (e) {
            console.error(e)
        }
        finally {
            setLoading(false)
        }
    }

    // ----------------------
    // Add Transaction

    async function addTransaction (transactionData) {
        try {
            const res = await api.post(
                "/transaction/addNew",
                transactionData
            )
            refreshData()
        }
        catch (err) {
            console.log(err.response)
        }
    };

    // ----------------------
    // Delete Transaction

    async function deleteTransaction (id) {
        try {
            await api.delete(`/transaction/deleteById/${id}`)
            refreshData()
        }
        catch (err) {
            console.log(err)
        }
    }
    
    // ----------------------
    // Update Transaction

    async function updateTransaction (updatedData) {
        try {
            const res = await api.patch(`/transaction/updateById/${updatedData._id}`, updatedData)
            refreshData()            
        }
        catch (err) {
            console.log(err)
        }
    }

    async function refreshData () {
        await Promise.all([
            getAmounts(),
            getMonthlyBalance(),
            getRecentTransactions(),
            getAllTransactions(),
            getCategoryWiseTransactions(),
        ])
    }

    // ----------------------
    // Fetch when user logs in

    useEffect(() => {
        if (user) {
            refreshData()
        }
        else {
            setTotalAmounts(null)
            setRecentTransactions(null)
            setMonthlyBalance(null)
            setAllTransactions(null)
            setCategoryWiseTransactions(null)
        }
    }, [user]);

    return (
        <TransactionContext.Provider
            value={{
                loading,
                monthlyBalance,
                totalAmounts,
                recentTransactions,
                allTransactions,
                categoryWiseTransactions,
                addTransaction,
                deleteTransaction,
                updateTransaction
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransaction = () => useContext(TransactionContext)