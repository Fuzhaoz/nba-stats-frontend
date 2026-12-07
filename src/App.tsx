
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import GamesPage from "./pages/GamesPage";
import StandingsPage from "./pages/StandingsPage";
import TeamsPage from "./pages/TeamsPage";
import PlayersPage from "./pages/PlayersPage";
import TeamDetailPage from "./pages/TeamDetailPage";
import GameDetailPage from "./pages/GameDetailPage";
import PlayerDetailPage from "./pages/PlayerDetailPage";
import RegisterPage from "./pages/RegisterPage";
import MyPredictionsPage from "./pages/MyPredictionsPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import MyProfilePage from "./pages/MyProfilePage";
import LeaderboardPage from "./pages/LeaderboardPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/games" element={<GamesPage />} />
                    <Route path="/games/:gameId" element={<GameDetailPage />} />
                    <Route path="/standings" element={<StandingsPage />} />
                    <Route path="/teams" element={<TeamsPage />} />
                    <Route path="/players" element={<PlayersPage />} />
                    <Route path="/teams/:teamId" element={<TeamDetailPage />} />
                    <Route
                        path="/players/:playerId" element={<PlayerDetailPage />}
                    />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    {/* Routes that require authentication */}
                    <Route element={<ProtectedRoute />}>

                        <Route
                            path="/my-predictions"
                            element={<MyPredictionsPage />}
                        />

                        <Route
                            path="/profile"
                            element={<MyProfilePage />}
                        />

                    </Route>
                    <Route path="/leaderboard" element={<LeaderboardPage />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
