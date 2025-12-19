# Задача: Добавить формы аутентификации на фронтенд

## Описание
Необходимо добавить формы регистрации и входа на фронтенд AI Code Reviewer. Backend API уже готов и работает.

## Backend API (уже готово)
- `POST /api/auth/register` - регистрация (email, password, name)
- `POST /api/auth/login` - вход (email, password)
- `GET /api/auth/me` - получить текущего пользователя (требует JWT токен)

Ответ от API:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "test@example.com",
      "name": "Test User",
      "created_at": "2025-12-18 11:15:42"
    },
    "token": "eyJhbGci..."
  }
}
```

## Требования к фронтенду

### 1. HTML (frontend/index.html)
Добавить модальные окна для входа и регистрации:
- Кнопка "Sign In" в header рядом с кнопкой History
- Модальное окно для входа с полями email и password
- Модальное окно для регистрации с полями email, password и name
- Ссылка для переключения между формами входа и регистрации
- После входа показывать имя пользователя и кнопку "Logout"

### 2. JavaScript (frontend/app.js)
Реализовать:
- Функции `login(email, password)` и `register(email, password, name)`
- Сохранение JWT токена в localStorage
- Добавление токена в Authorization header для защищенных запросов
- Функцию `logout()` для очистки токена
- Проверку токена при загрузке страницы (`loadUser()`)
- Обновление UI в зависимости от состояния аутентификации

### 3. CSS (frontend/styles.css)
Добавить стили для:
- Модальных окон (overlay + modal card)
- Форм с полями ввода и кнопками
- Состояния "залогинен" (показ имени пользователя)
- Ошибок валидации

## Детали реализации

### Хранение токена
```javascript
// Сохранить токен
localStorage.setItem('auth_token', token);
localStorage.setItem('user', JSON.stringify(user));

// Получить токен
const token = localStorage.getItem('auth_token');

// Удалить токен
localStorage.removeItem('auth_token');
localStorage.removeItem('user');
```

### Использование токена в запросах
```javascript
fetch('/api/review', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(data)
});
```

### UX флоу
1. При загрузке страницы проверить наличие токена
2. Если токен есть - показать имя пользователя и кнопку Logout
3. Если токена нет - показать кнопку Sign In
4. После успешного входа/регистрации:
   - Сохранить токен и данные пользователя
   - Закрыть модальное окно
   - Обновить UI (показать имя пользователя)
5. При logout - удалить токен и обновить UI

## Примеры кода

### Функция login
```javascript
async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('auth_token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    updateAuthUI();
    closeLoginModal();
  } else {
    showError(data.error);
  }
}
```

### Функция register
```javascript
async function register(email, password, name) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('auth_token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    updateAuthUI();
    closeRegisterModal();
  } else {
    showError(data.error);
  }
}
```

### Обновление UI
```javascript
function updateAuthUI() {
  const user = JSON.parse(localStorage.getItem('user'));
  const signInBtn = document.getElementById('sign-in-btn');
  const userInfo = document.getElementById('user-info');
  
  if (user) {
    signInBtn.classList.add('hidden');
    userInfo.classList.remove('hidden');
    document.getElementById('user-name').textContent = user.name;
  } else {
    signInBtn.classList.remove('hidden');
    userInfo.classList.add('hidden');
  }
}
```

## Важные моменты
- Валидация: минимум 6 символов для password
- Email должен быть валидным форматом
- Показывать ошибки пользователю (неверный пароль, email уже существует, и т.д.)
- При ошибке сети показывать понятное сообщение
- Кнопки должны быть disabled во время отправки запроса
- Escape закрывает модальное окно
- Клик вне модального окна тоже закрывает его

## Дизайн
Следовать существующему дизайну приложения:
- Использовать те же цвета и шрифты
- Модальное окно с затемнением фона
- Кнопки в стиле существующих (`btn-primary`, `btn-secondary`)
- Responsive дизайн для мобильных устройств
