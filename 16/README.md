# Краткий ответ на задания

---

## 1️⃣ КАСКАДНОСТЬ И СПЕЦИФИЧНОСТЬ СЕЛЕКТОРОВ

### 📌 **Принцип каскадности**

CSS применяет стили в следующем порядке (от сильного к слабому):

```
1. !important (самый сильный)
2. Специфичность (вес селектора)
3. Порядок (позднее переопределяет раннее)
```

---

### 📌 **Вес селекторов (специфичность)**

| Тип селектора | Вес | Пример |
|---------------|-----|--------|
| **ID** | 100 | `#header` |
| **Класс, атрибут, псевдокласс** | 10 | `.btn`, `[type="text"]`, `:hover` |
| **Тег, псевдоэлемент** | 1 | `div`, `::before` |
| **Универсальный** | 0 | `*` |

---

### 📌 **Примеры подсчёта веса**

```css
/* Вес: 1 (тег) */
div { color: red; }

/* Вес: 10 (класс) */
.card { color: blue; }

/* Вес: 100 (ID) */
#header { color: green; }

/* Вес: 11 (тег + класс) */
div.card { color: yellow; }

/* Вес: 110 (ID + класс) */
#header .title { color: purple; }

/* Вес: 21 (класс + псевдокласс + тег) */
div .item:hover { color: orange; }

/* Вес: 101 (ID + тег) */
#header div { color: pink; }
```

---

### 📌 **Что побеждает?**

```css
/* Пример 1: Класс переопределяет тег */
button { background: red; }     /* вес: 1 */
.btn { background: blue; }      /* вес: 10 → ПОБЕДА */

/* Пример 2: ID переопределяет класс */
.btn-primary { background: blue; }   /* вес: 10 */
#saveBtn { background: green; }      /* вес: 100 → ПОБЕДА */

/* Пример 3: Позднее переопределяет раннее */
.card { color: red; }    /* раннее */
.card { color: blue; }   /* позднее → ПОБЕДА */

/* Пример 4: !important переопределяет всё */
.btn { color: red !important; }  /* ПОБЕДА над всем */
#saveBtn { color: blue; }        /* будет переопределено */
```

---

### 📌 **Правило жизни**

```css
/* ✅ ХОРОШО: используйте классы */
.btn { background: blue; }

/* ✅ ХОРОШО: используйте ID для уникальных элементов */
#header { height: 60px; }

/* ❌ НЕ РЕКОМЕНДУЕТСЯ: используйте !important */
.btn { background: blue !important; }

/* ❌ ПЛОХО: слишком много вложенности */
.header .nav .menu .item a { color: red; }

/* ✅ ЛУЧШЕ: более простой селектор */
.nav-link { color: red; }
```

---

### 📌 **Пример в проекте**

```css
/* Вес: 1 (тег) */
body { font-family: Arial; }

/* Вес: 10 (класс) */
.option-btn { padding: 14px; }

/* Вес: 20 (класс + псевдокласс) */
.option-btn:hover:not(:disabled) {
    border-color: #6c5ce7;
}

/* Вес: 100 (ID) */
#feedback { text-align: center; }

/* Вес: 20 (класс + класс) */
.option-btn.correct {
    background: #e8f5e9;
}
```

---

## 2️⃣ LOCALSTORAGE И SESSIONSTORAGE

### 📌 **localStorage**

Данные **сохраняются навсегда** (до очистки вручную).

```javascript
// Сохранение
localStorage.setItem('key', 'value');
localStorage.setItem('user', JSON.stringify({ name: 'Иван' }));

// Получение
const value = localStorage.getItem('key');
const user = JSON.parse(localStorage.getItem('user'));

// Удаление
localStorage.removeItem('key');     // Удалить один ключ
localStorage.clear();               // Очистить всё

// Проверка существования
if (localStorage.getItem('key') !== null) {
    console.log('Ключ существует');
}
```

**Особенности:**
- ✅ Сохраняется после закрытия браузера
- ✅ Доступен во всех вкладках/окнах
- ✅ До 5-10 МБ данных
- ❗ Только строки (используйте JSON)

---

### 📌 **sessionStorage**

Данные **живут только в текущей сессии** (закрытие вкладки = удаление).

```javascript
// Сохранение
sessionStorage.setItem('temp', 'данные');

// Получение
const temp = sessionStorage.getItem('temp');

// Удаление
sessionStorage.removeItem('temp');
sessionStorage.clear();
```

**Особенности:**
- ✅ Быстрое временное хранение
- ✅ Изолирован по вкладкам
- ✅ Автоматически очищается при закрытии
- ✅ До 5-10 МБ данных

---

### 📌 **Сравнение**

| Характеристика | **localStorage** | **sessionStorage** |
|----------------|------------------|-------------------|
| **Срок хранения** | Навсегда | До закрытия вкладки |
| **Доступ** | Во всех вкладках | Только в текущей |
| **Очистка** | Вручную или кодом | Автоматически |
| **Ёмкость** | ~5-10 МБ | ~5-10 МБ |
| **Использование** | Настройки, данные пользователя | Временные данные, состояние формы |

---

### 📌 **Примеры использования**

```javascript
// === localStorage ===

// 1. Сохранение настроек
const settings = {
    theme: 'dark',
    fontSize: 16
};
localStorage.setItem('settings', JSON.stringify(settings));

// 2. Сохранение состояния игры
localStorage.setItem('gameState', JSON.stringify({
    level: 5,
    score: 1500
}));

// 3. Сохранение списка
const todos = ['Купить хлеб', 'Позвонить маме'];
localStorage.setItem('todos', JSON.stringify(todos));

// === sessionStorage ===

// 1. Временное состояние формы
sessionStorage.setItem('formData', JSON.stringify({
    name: 'Иван',
    email: 'ivan@mail.ru'
}));

// 2. Временная корзина
sessionStorage.setItem('cart', JSON.stringify([
    { id: 1, count: 2 }
]));
```

---

### 📌 **В проекте (викторина)**

```javascript
// Сохранение состояния
function saveGame() {
    localStorage.setItem('quizGame', JSON.stringify(gameState));
}

// Загрузка состояния
function loadGame() {
    const saved = localStorage.getItem('quizGame');
    if (saved) {
        gameState = JSON.parse(saved);
        return true;
    }
    return false;
}

// Сохраняемые данные
const gameState = {
    currentQuestion: 3,
    score: 5,
    correctCount: 5,
    wrongCount: 2,
    answered: true,
    questions: [...],
    finished: false
};
```

---

## 🎯 Шпаргалка

### Специфичность селекторов

| Селектор | Вес | Пример |
|----------|-----|--------|
| ID | 100 | `#header` |
| Класс | 10 | `.btn` |
| Тег | 1 | `div` |

### localStorage vs sessionStorage

| | **localStorage** | **sessionStorage** |
|---|---|---|
| **Срок** | Навсегда | До закрытия |
| **Доступ** | Все вкладки | Одна вкладка |
| **Очистка** | Вручную | Автоматически |

### Основные методы

```javascript
// Сохранить
localStorage.setItem('key', 'value');

// Получить
const data = localStorage.getItem('key');

// Удалить
localStorage.removeItem('key');

// Очистить всё
localStorage.clear();
```