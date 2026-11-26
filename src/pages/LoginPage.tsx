import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { HttpError } from '../api/httpClient';
import { useAuth } from '../hooks/useAuth';
import { useTaskContext } from '../hooks/useTaskContext';
import { loginSchema } from '../schemas/authSchema';
import type { LoginFormData } from '../schemas/authSchema';
import { useLocation, useNavigate } from 'react-router';
import './LoginPage.scss';

function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useTaskContext();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/tasks';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema), // RHF бере правила валідації зі Zod-схеми
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      showToast('Ви увійшли в акаунт');
      navigate(from, { replace: true });
    } catch (error) {
      // помилка сервера (не поля): показуємо над кнопкою
      setError('root', {
        message:
          error instanceof HttpError
            ? error.message
            : 'Не вдалося увійти. Перевірте інтернет-з’єднання.',
      });
    }
  };

  return (
    <section className="login" aria-labelledby="login-title">
      <h2 className="login__title" id="login-title">
        Вхід
      </h2>

      <form className="login__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="login__field">
          <label className="login__label" htmlFor="username">
            Логін
          </label>
          <input
            id="username"
            className={
              errors.username ? 'login__input login__input--invalid' : 'login__input'
            }
            type="text"
            autoComplete="username"
            aria-invalid={errors.username ? 'true' : 'false'}
            aria-describedby={errors.username ? 'username-error' : undefined}
            {...register('username')}
          />
          {errors.username && (
            <p className="login__error" id="username-error" role="alert">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="login__field">
          <label className="login__label" htmlFor="password">
            Пароль
          </label>
          <input
            id="password"
            className={
              errors.password ? 'login__input login__input--invalid' : 'login__input'
            }
            type="password"
            autoComplete="current-password"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password')}
          />
          {errors.password && (
            <p className="login__error" id="password-error" role="alert">
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p className="login__error" role="alert">
            {errors.root.message}
          </p>
        )}

        <button className="login__submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Вхід...' : 'Увійти'}
        </button>
      </form>

      <p className="login__hint">Тестовий акаунт DummyJSON: emilys / emilyspass</p>
    </section>
  );
}

export default LoginPage;