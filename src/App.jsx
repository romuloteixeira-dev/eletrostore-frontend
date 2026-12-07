
import LoginPage from "./Pages/LoginPage"
import RegisterPage from "./Pages/RegisterPage"
import RecoveryPage from "./Pages/RecoveryPage"

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom"

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/cadastro"
                    element={<RegisterPage />}
                />

                <Route
                    path="/recuperar-senha"
                    element={<RecoveryPage />}
                />

            </Routes>

        </BrowserRouter>

    )
}

export default App
