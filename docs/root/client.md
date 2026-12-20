<!-- markdownlint-disable -->

<a href="../../root/client.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `client`
Модуль HTTP-клиента для взаимодействия с сервисом отчётов.

Содержит клиент ReplyClient, который обеспечивает получение отчётов
и передачу данных о задачах между основным сервисом и сервисом отчётов
посредством HTTP-запросов.





---

<a href="../../root/client.py#L14"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `ReplyClient`
Клиент для взаимодействия с сервисом отчётов.


**Attributes:**

- <b>`client`</b> (httpx.AsyncClient): Асинхронный HTTP-клиент,
    используемый для отправки запросов сервису отчётов.


<a href="../../root/client.py#L22"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>constructor</kbd> `__init__`

```python
ReplyClient(client: AsyncClient) → None
```

Инициализировать HTTP-клиент сервиса отчётов.


**Args:**

- <b>`client`</b> (httpx.AsyncClient): Экземпляр асинхронного HTTP-клиента
    для выполнения HTTP-запросов.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.





---

<a href="../../root/client.py#L34"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `get_reply`

```python
get_reply() → list[ReplyGet]
```

Получить отчёт от сервиса reply.


**Returns:**

- <b>`list[ReplyGet]`</b>: Список объектов отчёта, содержащих
    количество задач по соответствующим статусам.


**Raises:**

- <b>`ReplyReadError`</b>: Если при выполнении запроса произошло
    превышение времени ожидания ответа.
- <b>`ReplyError`</b>: Если произошла HTTP-ошибка или получен ответ
    с некорректным форматом данных.


---

<a href="../../root/client.py#L60"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `sync_tasks`

```python
sync_tasks(data: list[TaskGet]) → None
```

Передать снимок задач сервису reply.


**Args:**

- <b>`data`</b> (list[TaskGet]): Список задач для синхронизации,
    содержащий актуальные данные основного сервиса.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.


**Raises:**

- <b>`ReplyWriteError`</b>: Если при отправке запроса произошло
    превышение времени ожидания ответа.
- <b>`ReplyError`</b>: Если при отправке данных произошла HTTP-ошибка.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
