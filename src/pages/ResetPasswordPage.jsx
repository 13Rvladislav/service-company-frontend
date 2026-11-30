
import { useState } from "react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    IconButton,
    InputAdornment,
    Link,
    TextField,
    Typography
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

import { resetPassword } from "../api/authApi";

function ResetPasswordPage() {
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        if (!token) {
            setError("Ссылка для восстановления пароля недействительна.");
            return;
        }

        if (newPassword.length < 8) {
            setError("Пароль должен содержать минимум 8 символов.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Пароли не совпадают.");
            return;
        }

        try {
            setLoading(true);

            await resetPassword({
                token,
                newPassword
            });

            setSuccess(true);
            setNewPassword("");
            setConfirmPassword("");
        } catch (err) {
            const message = err.response?.data?.message;

            setError(
                message || "Не удалось изменить пароль. Попробуйте запросить новую ссылку."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #EEF4FF 0%, #F8FAFC 100%)",
                display: "flex",
                alignItems: "center",
                py: 4
            }}
        >
            <Container maxWidth="sm">
                <Card
                    elevation={8}
                    sx={{
                        borderRadius: 5
                    }}
                >
                    <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
                        <Typography
                            variant="h4"
                            align="center"
                            fontWeight="bold"
                            color="primary"
                            gutterBottom
                        >
                            Новый пароль
                        </Typography>

                        <Typography
                            align="center"
                            color="text.secondary"
                            sx={{ mb: 3 }}
                        >
                            Введите новый пароль для своей учётной записи.
                        </Typography>

                        {!token && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                В ссылке отсутствует токен восстановления пароля.
                                Запросите новое письмо.
                            </Alert>
                        )}

                        {success ? (
                            <>
                                <Alert severity="success" sx={{ mb: 3 }}>
                                    Пароль успешно изменён. Теперь вы можете войти
                                    в систему с новым паролем.
                                </Alert>

                                <Button
                                    component={RouterLink}
                                    to="/"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    sx={{
                                        py: 1.5,
                                        borderRadius: 3,
                                        fontWeight: "bold"
                                    }}
                                >
                                    Перейти ко входу
                                </Button>
                            </>
                        ) : (
                            <>
                                {error && (
                                    <Alert severity="error" sx={{ mb: 3 }}>
                                        {error}
                                    </Alert>
                                )}

                                <Box
                                    component="form"
                                    onSubmit={handleSubmit}
                                >
                                    <TextField
                                        fullWidth
                                        label="Новый пароль"
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(event) =>
                                            setNewPassword(event.target.value)
                                        }
                                        autoComplete="new-password"
                                        disabled={!token || loading}
                                        required
                                        helperText="Минимум 8 символов"
                                        sx={{ mb: 3 }}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() =>
                                                            setShowPassword((prev) => !prev)
                                                        }
                                                        edge="end"
                                                        aria-label="Показать пароль"
                                                    >
                                                        {showPassword ? (
                                                            <VisibilityOffOutlinedIcon />
                                                        ) : (
                                                            <VisibilityOutlinedIcon />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            )
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        label="Подтверждение пароля"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={confirmPassword}
                                        onChange={(event) =>
                                            setConfirmPassword(event.target.value)
                                        }
                                        autoComplete="new-password"
                                        disabled={!token || loading}
                                        required
                                        error={
                                            confirmPassword.length > 0 &&
                                            newPassword !== confirmPassword
                                        }
                                        helperText={
                                            confirmPassword.length > 0 &&
                                            newPassword !== confirmPassword
                                                ? "Пароли не совпадают"
                                                : "Повторите новый пароль"
                                        }
                                        sx={{ mb: 3 }}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() =>
                                                            setShowConfirmPassword(
                                                                (prev) => !prev
                                                            )
                                                        }
                                                        edge="end"
                                                        aria-label="Показать подтверждение пароля"
                                                    >
                                                        {showConfirmPassword ? (
                                                            <VisibilityOffOutlinedIcon />
                                                        ) : (
                                                            <VisibilityOutlinedIcon />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            )
                                        }}
                                    />

                                    <Button
                                        fullWidth
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        disabled={
                                            !token ||
                                            loading ||
                                            !newPassword ||
                                            !confirmPassword
                                        }
                                        sx={{
                                            py: 1.6,
                                            borderRadius: 3,
                                            fontWeight: "bold"
                                        }}
                                    >
                                        {loading
                                            ? "Изменение пароля..."
                                            : "Изменить пароль"}
                                    </Button>
                                </Box>
                            </>
                        )}

                        <Box sx={{ textAlign: "center", mt: 3 }}>
                            <Link
                                component={RouterLink}
                                to="/"
                                underline="hover"
                            >
                                Вернуться ко входу
                            </Link>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
}

export default ResetPasswordPage;
