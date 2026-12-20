<!-- markdownlint-disable -->

<a href="../../root/deps.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `deps`
Модуль зависимостей FastAPI для основного сервиса.

Содержит функции-зависимости для получения HTTP-клиента сервиса отчётов
и создания асинхронных сессий базы данных. Зависимости используют
объекты, сохранённые в состоянии приложения FastAPI.




---

<a href="../../root/deps.py#L15"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_reply_client`

```python
get_reply_client(request: Request) → ReplyClient
```

Получить HTTP-клиент сервиса отчётов.


**Args:**

- <b>`request`</b> (Request): Объект текущего HTTP-запроса,
    содержащий доступ к приложению FastAPI.


**Returns:**

- <b>`ReplyClient`</b>: Экземпляр HTTP-клиента для взаимодействия
    с сервисом отчётов.



---

<a href="../../root/deps.py#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_session`

```python
get_session(request: Request) → AsyncGenerator[AsyncSession, NoneType]
```

Получить асинхронную сессию базы данных.


**Args:**

- <b>`request`</b> (Request): Объект текущего HTTP-запроса,
    содержащий доступ к приложению FastAPI и фабрике сессий.


**Returns:**

- <b>`AsyncGenerator[AsyncSession, None]`</b>: Асинхронный генератор,
    предоставляющий сессию SQLAlchemy для взаимодействия
    с базой данных.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
