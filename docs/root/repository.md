<!-- markdownlint-disable -->

<a href="../../root/repository.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `repository`
Модуль репозитория для работы с данными менеджера задач.

Содержит класс Repository, реализующий асинхронные операции получения,
создания, обновления и удаления задач, категорий и статусов
с использованием SQLAlchemy и асинхронной сессии базы данных.



**Global Variables**
---------------
- **DEFAULT_STATUS**


---

<a href="../../root/repository.py#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Repository`
Репозиторий для выполнения операций с данными базы данных.


**Attributes:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия SQLAlchemy,
    используемая для выполнения запросов и управления
    транзакциями базы данных.


<a href="../../root/repository.py#L38"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>constructor</kbd> `__init__`

```python
Repository(session: AsyncSession) → None
```

Инициализировать репозиторий.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия SQLAlchemy
    для взаимодействия с базой данных.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.





---

<a href="../../root/repository.py#L105"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `category_has_tasks`

```python
category_has_tasks(category_id: int) → bool
```

Проверить, есть ли задачи, которые ссылаются на категорию.


**Args:**

- <b>`category_id`</b> (int): Идентификатор категории.


**Returns:**

- <b>`bool`</b>: True, если существует хотя бы одна задача,
    связанная с категорией, иначе False.


---

<a href="../../root/repository.py#L150"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `create_category`

```python
create_category(data: CategoryCreate) → int
```

Создать новую категорию.


**Args:**

- <b>`data`</b> (CategoryCreate): Данные для создания категории,
    включая название и описание.


**Returns:**

- <b>`int`</b>: Идентификатор созданной категории.


**Raises:**

- <b>`CategoryAlreadyExists`</b>: Если категория с таким названием
    уже существует в базе данных.


---

<a href="../../root/repository.py#L123"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `create_task`

```python
create_task(data: TaskCreate) → int
```

Создать новую задачу.


**Args:**

- <b>`data`</b> (TaskCreate): Данные для создания новой задачи,
    включая название, описание, идентификатор категории
    и необязательный срок выполнения.


**Returns:**

- <b>`int`</b>: Идентификатор созданной задачи.


---

<a href="../../root/repository.py#L258"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `delete_all_tasks`

```python
delete_all_tasks() → int
```

Удалить все задачи.


**Returns:**

- <b>`int`</b>: Количество удалённых задач.


---

<a href="../../root/repository.py#L270"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `delete_category`

```python
delete_category(category_id: int) → None
```

Удалить категорию по ID.


**Args:**

- <b>`category_id`</b> (int): Идентификатор категории,
    которую необходимо удалить.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.


**Raises:**

- <b>`CategoryNotFound`</b>: Если категория с указанным идентификатором
    не найдена в базе данных.
- <b>`CategoryInUse`</b>: Если с категорией связана хотя бы одна задача.


---

<a href="../../root/repository.py#L237"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `delete_task`

```python
delete_task(task_id: int) → None
```

Удалить задачу по ID.


**Args:**

- <b>`task_id`</b> (int): Идентификатор задачи, которую необходимо удалить.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.


**Raises:**

- <b>`TaskNotFound`</b>: Если задача с указанным идентификатором
    не найдена в базе данных.


---

<a href="../../root/repository.py#L68"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `get_categories`

```python
get_categories() → list[CategoryGet]
```

Получить все категории, отсортированные по ID.


**Returns:**

- <b>`list[CategoryGet]`</b>: Список категорий, отсортированных
    по идентификатору.


**Raises:**

- <b>`FetchFromDatabaseFailed`</b>: Если получение данных из базы
    данных завершилось неудачно.


---

<a href="../../root/repository.py#L87"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `get_statuses`

```python
get_statuses() → list[StatusGet]
```

Получить все доступные статусы.


**Returns:**

- <b>`list[StatusGet]`</b>: Список доступных статусов.


**Raises:**

- <b>`FetchFromDatabaseFailed`</b>: Если получение данных из базы
    данных завершилось неудачно.


---

<a href="../../root/repository.py#L50"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `get_tasks`

```python
get_tasks() → list[TaskGet]
```

Получить все задачи, отсортированные по дате создания.


**Returns:**

- <b>`list[TaskGet]`</b>: Список задач, отсортированных по дате создания.


**Raises:**

- <b>`FetchFromDatabaseFailed`</b>: Если получение данных из базы
    данных завершилось неудачно.


---

<a href="../../root/repository.py#L207"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `update_category`

```python
update_category(data: CategoryUpdate, category_id: int) → None
```

Обновить категорию по ID.


**Args:**

- <b>`data`</b> (CategoryUpdate): Данные для обновления категории.
    Изменяются только поля, переданные в объекте схемы.
- <b>`category_id`</b> (int): Идентификатор категории,
    которую необходимо обновить.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.


**Raises:**

- <b>`CategoryNotFound`</b>: Если категория с указанным идентификатором
    не найдена в базе данных.


---

<a href="../../root/repository.py#L178"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

### <kbd>method</kbd> `update_task`

```python
update_task(data: TaskUpdate, task_id: int) → None
```

Обновить задачу по ID.


**Args:**

- <b>`data`</b> (TaskUpdate): Данные для обновления задачи.
    Изменяются только поля, переданные в объекте схемы.
- <b>`task_id`</b> (int): Идентификатор задачи, которую необходимо обновить.


**Returns:**

- <b>`None`</b>: Метод ничего не возвращает.


**Raises:**

- <b>`TaskNotFound`</b>: Если задача с указанным идентификатором
    не найдена в базе данных.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
