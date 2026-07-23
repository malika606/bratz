# Supabase

Эта папка хранит версионируемую основу базы данных BRATZ. Сейчас здесь
подготовлена только структура: схема базы и seed data будут добавляться
отдельными задачами и pull requests.

## Структура

```text
supabase/
  migrations/  # SQL-миграции схемы в порядке применения
  seed/         # SQL-файлы с локальными тестовыми данными
  README.md
```

- `migrations/` — единственный версионируемый путь изменения схемы. Новые
  файлы должны иметь имя `<UTC timestamp>_<short_description>.sql`.
- `seed/` — только воспроизводимые данные для локальной разработки и тестов.
  Здесь нельзя хранить реальные пользовательские данные.
- Применённые или объединённые миграции нельзя переписывать. Исправления
  добавляются новой миграцией.

## Локальное применение миграций

Предварительно установите Supabase CLI и Docker-compatible runtime по
[официальной инструкции](https://supabase.com/docs/guides/local-development/cli/getting-started).
Все команды выполняются из корня репозитория.

1. Один раз инициализируйте локальную конфигурацию командой
   `supabase init`. Перед commit проверьте созданный `supabase/config.toml`:
   секреты должны ссылаться на локальные переменные окружения, а не храниться
   в файле.
2. Запустите локальный стек командой `supabase start`.
3. Примените все миграции к локальной базе командой
   `supabase db reset --local`.
4. Проверьте локальную историю командой `supabase migration list --local`.

Локальный reset пересоздаёт локальную базу, применяет файлы из
`supabase/migrations/` по порядку и затем выполняет настроенные seed-файлы.
Когда seed data будет добавлена отдельной задачей, `supabase/config.toml`
должен явно указывать `./seed/*.sql` в `db.seed.sql_paths`.

## Применение к связанному dev-проекту

Связывать CLI можно только с личным dev/staging-проектом, одобренным для
задачи. Project ref, access token и пароль базы нельзя коммитить.

```powershell
supabase login
supabase link --project-ref <your-project-ref>
supabase db push --dry-run
supabase db push
```

Сначала всегда просматривайте `--dry-run`. Не выполняйте `db reset --linked`
и не добавляйте `--include-seed` для production: эти действия могут удалить
данные или загрузить тестовые записи.

## Правила безопасности

- Не коммитьте access tokens, пароли, service-role keys, connection strings,
  project refs, `.env` или вывод CLI с credentials.
- Не используйте production data в seed-файлах и локальных дампах.
- Данные пользователя должны иметь ownership через `user_id`; фото прогресса
  должны оставаться приватными согласно `docs/DATABASE_SCHEMA.md`.
- Перед PR проверяйте `git status`, полный diff и отсутствие секретов.
