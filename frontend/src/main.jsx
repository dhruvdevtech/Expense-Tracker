import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { AuthProvider } from './context/AuthContext.jsx'
import { TransactionProvider } from './context/TransactionContext.jsx'

import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'

createRoot(document.getElementById('root')).render(
    <AuthProvider>
        <TransactionProvider>
            <MantineProvider>
                <App />
            </MantineProvider>
        </TransactionProvider>
    </AuthProvider>
)
