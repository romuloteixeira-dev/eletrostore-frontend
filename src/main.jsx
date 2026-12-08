
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Analytics } from "@vercel/analytics/react"

import App from "./App.jsx"
import { AuthProvider } from "./contexts/AuthProvider.jsx"

import "./styles/global.css"

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <AuthProvider>
            <App />
        </AuthProvider>

        <Analytics />
    </StrictMode>
)
