<!-- markdownlint-disable -->

<a href="../../reply/router.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `router`




**Global Variables**
---------------
- **tasks**

---

<a href="../../reply/router.py#L12"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `get_reply`

```python
get_reply() → list[ReplyGet]
```

Сформировать отчёт о количестве задач по статусам.


**Returns:**

- <b>`list[ReplyGet]`</b>: Количество задач в каждом статусе.



---

<a href="../../reply/router.py#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `sync_tasks`

```python
sync_tasks(data: list[TaskGet]) → None
```

Обновить снимок задач данными основного сервиса.


**Args:**

- <b>`data`</b> (list[TaskGet]): Список задач для синхронизации.


**Returns:**

None





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
