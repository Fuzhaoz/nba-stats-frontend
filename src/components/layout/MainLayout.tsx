import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <Navbar />

            <main className="mx-auto min-w-0 max-w-7xl
                             px-4 py-5 md:px-6 md:py-10">
                <Outlet />
            </main>
        </div>
    );
}