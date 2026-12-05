# ПРЕМИЯ ГОДА — файлы сайта

В архиве:
- `index.html` — страница сайта.
- `style.css` — оформление.
- `script.js` — список номинаций и логика голосования.

## Как загрузить на GitHub
1. Распакуй ZIP на компьютере.
2. Открой свой репозиторий GitHub.
3. Нажми **Add file → Upload files**.
4. Загрузи все три файла (`index.html`, `style.css`, `script.js`) в корень репозитория.
5. Нажми **Commit changes**.
6. Открой **Settings → Pages**, выбери **Deploy from a branch**, ветку `main` и папку `/ (root)`, затем **Save**.

## Важно для Supabase
Сайт использует проект Supabase, указанный в `script.js`, и анонимную авторизацию.
В Supabase открой **Authentication → Sign In / Providers** и включи **Anonymous Sign-ins**.

Таблица `votes` должна содержать столбцы `voter_id`, `nomination`, `candidate`, а также уникальное ограничение на пару `(voter_id, nomination)`, чтобы `upsert` мог обновлять голос.
Также должны быть настроены Row Level Security (RLS) политики, разрешающие анонимным пользователям нужные операции. Не отключай RLS для публичного сайта.

Если при голосовании появится ошибка Supabase, пришли её текст — по нему можно будет исправить настройки базы.
