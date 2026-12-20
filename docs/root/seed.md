<!-- markdownlint-disable -->

<a href="../../root/seed.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `seed`
Модуль заполнения базы данных записями по умолчанию.

Содержит константы с доступными статусами задач и асинхронную функцию
для первоначального добавления этих статусов в базу данных.



**Global Variables**
---------------
- **DEFAULT_STATUS**
- **STATUSES**

---

<a href="../../root/seed.py#L33"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `seed_styles`

```python
seed_styles(session: AsyncSession) → None
```

Заполнить таблицу статусов данными по умолчанию.


**Args:**

- <b>`session`</b> (AsyncSession): Асинхронная сессия SQLAlchemy,
    используемая для проверки и добавления записей в базу данных.


**Returns:**

- <b>`None`</b>: Функция ничего не возвращает.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
