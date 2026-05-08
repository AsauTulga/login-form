import { useState } from "react";
import "./App.css";

type LoginForm = {
  email: string;
  password: string;
};

type FormErrors = {
  email?: string;
  password?: string;
};

function App() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string>("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const upperCaseRegex = /[A-Z]/;
  const symbolRegex = /[^A-Za-z0-9]/;

  const getPasswordStrength = (password: string): number => {
    let strength = 0;

    if (password.length > 0) strength += 25;
    if (password.length > 8) strength += 25;
    if (upperCaseRegex.test(password)) strength += 25;
    if (symbolRegex.test(password)) strength += 25;

    return strength;
  };

  const passwordStrength = getPasswordStrength(form.password);

  const getStrengthText = (): string => {
    if (passwordStrength === 0) return "";
    if (passwordStrength <= 25) return "Слабый пароль";
    if (passwordStrength <= 50) return "Средний пароль";
    if (passwordStrength <= 75) return "Хороший пароль";
    return "Сильный пароль";
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Введите корректный Email";
    }

    if (!form.password.trim()) {
      newErrors.password = "Пароль обязателен";
    } else if (form.password.length <= 8) {
      newErrors.password = "Пароль должен быть более 8 символов";
    } else if (!upperCaseRegex.test(form.password)) {
      newErrors.password = "Пароль должен содержать хотя бы одну большую букву";
    } else if (!symbolRegex.test(form.password)) {
      newErrors.password = "Пароль должен содержать хотя бы один символ";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccessMessage("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    setSuccessMessage("Форма успешно отправлена!");

    console.log("Login form:", form);
  };

  return (
    <div className="page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Форма логина</h1>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="example@mail.com"
          />

          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Пароль</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Введите пароль"
          />

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: `${passwordStrength}%` }}
            />
          </div>

          <p className="strength-text">{getStrengthText()}</p>

          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        <button type="submit">Войти</button>

        {successMessage && <p className="success">{successMessage}</p>}
      </form>
    </div>
  );
}

export default App;
