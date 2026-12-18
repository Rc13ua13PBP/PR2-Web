# Практична робота 2. Керування станом застосунку за допомогою хуків

Бровинський Максим, 23ПР2 · Web-програмування

Менеджер завдань на React 19 + TypeScript (Vite): від лічильника з `useState`
до списку з піднесеним станом, збереженням у `localStorage` і власним хуком `useTasks`.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # 10 тестів (Vitest + React Testing Library)
npm run lint     # ESLint з eslint-plugin-react-hooks
npm run build
```

Сторінка `http://localhost:5173/?demo` показує експерименти: два незалежні виклики
`useTasks()` і компонент `NetworkProbe` для перевірки очищення слухачів `online/offline`.

## Структура

```
src/
├── App.tsx                  власник стану: один виклик useTasks()
├── types.ts                 Task, TaskStats
├── components/
│   ├── Counter.tsx          етап 1: знімок стану, функційна форма
│   ├── TasksNaive.tsx       етап 2: список в одному компоненті (не використовується в App)
│   ├── TaskForm.tsx         локальний стан поля, кнопка вимкнена для порожнього вводу
│   ├── TaskTable.tsx        таблиця, role="status" для порожнього списку
│   ├── Stats.tsx            похідні дані (total / done / left)
│   ├── Timer.tsx            setInterval з функцією очищення
│   └── TwoListsDemo.tsx     експерименти (/?demo)
└── hooks/
    ├── useTasks.ts          tasks, add, toggle, remove, clearDone, stats + localStorage
    ├── useOnlineStatus.ts   підписка на online/offline з очищенням
    ├── tasksReducer.ts      редуктор: added / toggled / removed / cleared
    └── useTasksReducer.ts   useTasks на useReducer (той самий інтерфейс)
```

Ключ сховища: `practice02.tasks`.

Примітка: шаблон Vite встановлює TypeScript 7, але `typescript-eslint` поки підтримує
версії до 6.0, тому в проєкті використано TypeScript 5.9.
