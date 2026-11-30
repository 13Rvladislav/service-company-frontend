
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import ResetPasswordPage from "../pages/ResetPasswordPage";

import DashboardPage from "../pages/DashboardPage";
import ProfilePage from "../pages/ProfilePage";
import AddressesPage from "../pages/AddressesPage";
import ZonesPage from "../pages/ZonesPage";
import UsersPage from "../pages/UsersPage";

import EquipmentTypesPage from "../pages/EquipmentTypesPage";
import EquipmentPage from "../pages/EquipmentPage";
import MyEquipmentPage from "../pages/MyEquipmentPage";

import RequestManagementPage from "../pages/RequestManagementPage";
import SpecializationsPage from "../pages/SpecializationsPage";
import SpecializationAssignmentPage from "../pages/SpecializationAssignmentPage";
import AssignMasterZonesPage from "../pages/AssignMasterZonesPage";

import ProtectedRoute from "./ProtectedRoute";
import MyRequestsPage from "../pages/MyRequestsPage";
import MasterRequestPage from "../pages/MasterRequestPage";
import AnalyticsPage from "../pages/AnalyticsPage";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Публичные страницы */}
                <Route path="/" element={<LoginPage />} />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPasswordPage />}
                />

                {/* Восстановление пароля по токену из email */}
                <Route
                    path="/reset.html"
                    element={<ResetPasswordPage />}
                />

                {/* Статистика: только ADMIN и DISPATCHER */}
                <Route
                    element={
                        <ProtectedRoute
                            allowedRoles={["ADMIN", "DISPATCHER"]}
                        />
                    }
                >
                    <Route
                        path="/analytics"
                        element={<AnalyticsPage />}
                    />
                </Route>

                {/* Остальные защищённые страницы */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={<DashboardPage />}
                    />

                    <Route
                        path="/profile"
                        element={<ProfilePage />}
                    />

                    {/* Заявки клиента */}
                    <Route
                        path="/my-requests"
                        element={<MyRequestsPage />}
                    />

                    {/* Управление заявками */}
                    <Route
                        path="/requests"
                        element={<RequestManagementPage />}
                    />

                    {/* Локации */}
                    <Route
                        path="/addresses"
                        element={<AddressesPage />}
                    />

                    <Route
                        path="/zones"
                        element={<ZonesPage />}
                    />

                    {/* Пользователи */}
                    <Route
                        path="/users"
                        element={<UsersPage />}
                    />

                    {/* Оборудование */}
                    <Route
                        path="/equipment/types"
                        element={<EquipmentTypesPage />}
                    />

                    <Route
                        path="/equipment"
                        element={<EquipmentPage />}
                    />

                    <Route
                        path="/my-equipment"
                        element={<MyEquipmentPage />}
                    />

                    {/* Специализации */}
                    <Route
                        path="/specializations"
                        element={<SpecializationsPage />}
                    />

                    <Route
                        path="/specializations/assign"
                        element={<SpecializationAssignmentPage />}
                    />

                    {/* Заявки мастера */}
                    <Route
                        path="/master-requests"
                        element={<MasterRequestPage />}
                    />

                    {/* Назначение зон */}
                    <Route
                        path="/zones/assign"
                        element={<AssignMasterZonesPage />}
                    />
                </Route>

                {/* Неизвестный маршрут */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}
