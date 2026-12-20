<!-- markdownlint-disable -->

<a href="../../root/router.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `router`
Модуль маршрутизации API основного сервиса менеджера задач.

Содержит HTTP-эндпоинты для получения, создания, обновления и удаления
задач и категорий, получения списка статусов, а также взаимодействия
с отдельным сервисом отчётов.




---

<a href="../../root/router.py#L34"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_tasks`

```python
get_tasks(
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → list[TaskGet]
```

Получить список всех задач.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`list[TaskGet]`</b>: Список всех задач в формате схемы TaskGet.



---

<a href="../../root/router.py#L49"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_reply`

```python
get_reply(
    reply_client: Annotated[ReplyClient, Depends(dependency=<function get_reply_client at 0x7efcf36d11c0>, use_cache=True, scope=None, max_concurrency=None)]
) → list[ReplyGet]
```

Получить отчёт с количеством задач по статусам.


**Args:**

- <b>`reply_client`</b> (ReplyClient): HTTP-клиент для взаимодействия
    с сервисом отчётов.


**Returns:**

- <b>`list[ReplyGet]`</b>: Список объектов отчёта, содержащих количество
    задач для каждого статуса.



---

<a href="../../root/router.py#L64"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_categories`

```python
get_categories(
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → list[CategoryGet]
```

Получить список всех категорий.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`list[CategoryGet]`</b>: Список категорий в формате схемы CategoryGet.



---

<a href="../../root/router.py#L79"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_statuses`

```python
get_statuses(
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → list[StatusGet]
```

Получить список доступных статусов.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`list[StatusGet]`</b>: Список доступных статусов в формате схемы StatusGet.



---

<a href="../../root/router.py#L94"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `create_task`

```python
create_task(
    task: TaskCreate,
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → int
```

Создать задачу и запросить обновление отчёта.


**Args:**

- <b>`task`</b> (TaskCreate): Данные для создания задачи, включая её название,
    описание, категорию и необязательный срок выполнения.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`int`</b>: Идентификатор созданной задачи.



---

<a href="../../root/router.py#L113"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `create_category`

```python
create_category(
    category: CategoryCreate,
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → int
```

Создать новую категорию.


**Args:**

- <b>`category`</b> (CategoryCreate): Данные для создания категории,
    включая название и описание.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`int`</b>: Идентификатор созданной категории.



---

<a href="../../root/router.py#L130"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `update_task`

```python
update_task(
    task_id: Annotated[int, Path(PydanticUndefined)],
    data: TaskUpdate,
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → None
```

Обновить задачу и запросить обновление отчёта.


**Args:**

- <b>`task_id`</b> (int): Положительный идентификатор задачи,
    которую необходимо обновить.
- <b>`data`</b> (TaskUpdate): Новые данные задачи. Содержит поля,
    предназначенные для изменения.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.



---

<a href="../../root/router.py#L154"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `update_category`

```python
update_category(
    category_id: Annotated[int, Path(PydanticUndefined)],
    data: CategoryUpdate,
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → None
```

Обновить данные категории.


**Args:**

- <b>`category_id`</b> (int): Положительный идентификатор категории,
    которую необходимо обновить.
- <b>`data`</b> (CategoryUpdate): Новые данные категории,
    содержащие изменяемые поля.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.



---

<a href="../../root/router.py#L180"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `delete_task`

```python
delete_task(
    task_id: Annotated[int, Path(PydanticUndefined)],
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → None
```

Удалить задачу и запросить обновление отчёта.


**Args:**

- <b>`task_id`</b> (int): Положительный идентификатор задачи,
    которую необходимо удалить.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.



---

<a href="../../root/router.py#L201"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `delete_all_tasks`

```python
delete_all_tasks(
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → int
```

Удалить все задачи и запросить обновление отчёта.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`int`</b>: Количество удалённых задач.



---

<a href="../../root/router.py#L218"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `delete_category`

```python
delete_category(
    category_id: Annotated[int, Path(PydanticUndefined)],
    session: Annotated[AsyncSession, Depends(dependency=<function get_session at 0x7efcf36d1580>, use_cache=True, scope=None, max_concurrency=None)]
) → None
```

Удалить категорию вместе со связанными задачами.


**Args:**

- <b>`category_id`</b> (int): Положительный идентификатор категории,
    которую необходимо удалить.
- <b>`session`</b> (AsyncSession): Асинхронная сессия базы данных,
    предоставляемая через зависимость FastAPI.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
