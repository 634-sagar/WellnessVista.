import { BrowserRouter, Route, Routes } from "react-router-dom"
import UserLayout from "./component/Layout/UserLayout"
import Home from "./pages/Home";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<UserLayout />}>
                    {/* User Layout */}
                    {/* Home */}
                    {/* About Us */}
                    {/* Services */}
                    {/* Doctors */}
                    {/* Blogs */}
                    <Route index element={<Home />}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
