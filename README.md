# @theyahia/calltouch-mcp

MCP-сервер для API Calltouch — коллтрекинг, список звонков, статистика. Требуется токен.

[![npm](https://img.shields.io/npm/v/@theyahia/calltouch-mcp)](https://www.npmjs.com/package/@theyahia/calltouch-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Установка

### Claude Desktop

```json
{
  "mcpServers": {
    "calltouch": {
      "command": "npx",
      "args": ["-y", "@theyahia/calltouch-mcp"],
      "env": {
        "CALLTOUCH_TOKEN": "ваш_токен",
        "CALLTOUCH_SITE_ID": "ваш_site_id"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add calltouch -e CALLTOUCH_TOKEN=ваш_токен -e CALLTOUCH_SITE_ID=ваш_site_id -- npx -y @theyahia/calltouch-mcp
```

## Авторизация

`CALLTOUCH_TOKEN` — токен доступа из личного кабинета Calltouch.
`CALLTOUCH_SITE_ID` — ID сайта в Calltouch.

## Инструменты (2)

| Инструмент | Описание |
|------------|----------|
| `get_calls` | Список звонков с детализацией |
| `get_statistics` | Агрегированная статистика звонков |

## Примеры запросов

```
Покажи все звонки за сегодня
Какая статистика звонков за последнюю неделю?
```

## Лицензия

MIT
