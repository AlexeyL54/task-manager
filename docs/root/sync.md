<!-- markdownlint-disable -->

<a href="../../root/sync.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `sync`
Модуль фоновой синхронизации задач с сервисом отчётов.

Содержит механизм отправки актуального состояния задач во внешний сервис,
событие для запроса синхронизации и фоновый обработчик, который выполняет
синхронизацию по запросу или через заданные интервалы времени.




---

<a href="../../root/sync.py#L20"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `request_sync`

```python
request_sync() → None
```

Запросить выполнение синхронизации задач.


**Returns:**

- <b>`None`</b>: Функция не возвращает значения.



---

<a href="../../root/sync.py#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `sync_tasks`

```python
sync_tasks(
    session_factory: async_sessionmaker[AsyncSession],
    reply_client: ReplyClient
) → None
```

Отправить актуальный снимок задач в сервис отчётов.


**Args:**

- <b>`session_factory`</b> (async_sessionmaker[AsyncSession]): Фабрика
    асинхронных сессий SQLAlchemy для доступа к базе данных.
- <b>`reply_client`</b> (ReplyClient): HTTP-клиент для взаимодействия
    с сервисом отчётов.


**Returns:**

- <b>`None`</b>: Функция не возвращает значения.


**Raises:**

Исключения, возникшие при получении задач из базы данных
или отправке данных в сервис отчётов.



---

<a href="../../root/sync.py#L55"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `sync_worker`

```python
sync_worker(
    session_factory: async_sessionmaker[AsyncSession],
    reply_client: ReplyClient
) → None
```

Выполнять фоновую синхронизацию задач с сервисом отчётов.


**Args:**

- <b>`session_factory`</b> (async_sessionmaker[AsyncSession]): Фабрика
    асинхронных сессий SQLAlchemy для доступа к базе данных.
- <b>`reply_client`</b> (ReplyClient): HTTP-клиент для взаимодействия
    с сервисом отчётов.


**Returns:**

- <b>`None`</b>: Функция работает в бесконечном цикле и не возвращает значения.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
