
import { createBrowserRouter } from "react-router";
import BookingPage from "./pages/BookingPage";
import DashboardPage from "./pages/DashboardPage";


export const router = createBrowserRouter([
    { path: '/', 
      element: <BookingPage/> },
    { path: '/dashboard', 
      element: <DashboardPage/> },
])