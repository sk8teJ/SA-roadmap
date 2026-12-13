# SA Roadmap

Платформа для изучения системного анализа: интерактивная карта навыков, учебный материал и домашние задания.

Прочитанные темы заполняют карту. Практика учитывается отдельно. Прогресс, закладки и личная ссылка на шаблон сохраняются в localStorage текущего браузера. Для переноса на другое устройство используйте экспорт и импорт в меню справа.

## Запуск

```sh
npm ci
npm run dev
```

Сборка: `npm run build`. Просмотр сборки: `npm run preview`.

## Cloudflare Workers из GitHub

| Настройка | Значение |
| --- | --- |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |

Это статический Worker Assets. База D1, таблицы, миграции и ключ синхронизации не требуются. Удалите старые `SA_D1_DATABASE_ID` и `SA_SYNC_KEY` из переменных сборки. Облачная синхронизация и QR-подключение отключены; ранее сохранённый локальный прогресс продолжает читаться. Если важные данные были только в облаке, заранее экспортируйте их из старой версии.

Существующую D1 удалять не нужно. После публикации приложение её не использует.

## Архитектура

```mermaid
flowchart TD
  material["public/materials/content.html"] --> parser["material.ts / curriculum.ts"]
  parser --> reader["Чтение"]
  catalog["catalog.ts / topicLinks.json"] --> map["Карта навыков"]
  homework["homework.ts / public/homework"] --> practice["Практика"]
  reader --> state["useStudyStore.ts / studyState.ts"]
  practice --> state
  state --> storage["localStorage"]
  state --> map
```

`main.tsx` управляет навигацией, `HomePage.tsx` отображает главную, `MindMap.tsx` — карту, `HomeworkPage.tsx` — практику. Материал хранится локально в репозитории вместе с изображениями. Стабильные ID разделов связывают чтение с картой и сохранённым прогрессом; при редактировании материала их следует сохранять.

`wrangler.jsonc` публикует каталог `dist` без серверного обработчика. `scripts/deploy.mjs` вызывает Wrangler без настройки базы. Старые серверные файлы и SQL-миграции сохранены как история реализации и в деплое не участвуют.
