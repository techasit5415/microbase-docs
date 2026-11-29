---
title: File-Based Migrations
description: Version-control your PostgreSQL schema with SQL and JSON snapshot
  migrations in mb_migrations.
slug: 0.12/dev/migrations
---

Microbase tracks applied migrations in the `_migrations` table and reads `.sql` / `.json` files from `./mb_migrations`.

```bash
# Create a new timestamped SQL migration
./microbase migrate create add_posts_index

# Apply pending migrations
./microbase migrate up

# Inspect status
./microbase migrate status

# Roll back the last migration
./microbase migrate down

# Export current schema as a JSON snapshot migration
./microbase migrate snapshot
```

## SQL Migration Format

```sql
-- +migrate Up
CREATE INDEX IF NOT EXISTS idx_posts_published ON posts (published);

-- +migrate Down
DROP INDEX IF EXISTS idx_posts_published;
```
