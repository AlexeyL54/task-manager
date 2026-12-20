<!-- markdownlint-disable -->

<a href="../../root/database.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `database`
Модуль содержит декларативные модели SQLAlchemy для базы данных менеджера задач.

Определяет таблицы категорий, статусов и задач, а также связи между ними.





---

<a href="../../root/database.py#L12"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Base`
Базовый класс для всех моделей базы данных.






---

<a href="../../root/database.py#L18"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Categories`
Модель категорий задач.


**Attributes:**

- <b>`id`</b> (int): Уникальный идентификатор категории. Первичный ключ.
- <b>`name`</b> (str): Название категории. Должно быть уникальным.
- <b>`description`</b> (str | None): Описание категории. Может отсутствовать.






---

<a href="../../root/database.py#L34"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Statuses`
Модель статусов задач.


**Attributes:**

- <b>`name`</b> (str): Название статуса. Первичный ключ таблицы.
    Используется в качестве внешнего ключа в таблице tasks.






---

<a href="../../root/database.py#L47"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Tasks`
Модель задач.


**Attributes:**

- <b>`id`</b> (int): Уникальный идентификатор задачи. Первичный ключ.
- <b>`name`</b> (str): Название задачи.
- <b>`description`</b> (str | None): Подробное описание задачи.
    Может отсутствовать.
- <b>`category_id`</b> (int): Идентификатор категории, к которой относится
    задача. Внешний ключ таблицы categories.
- <b>`status`</b> (str): Статус задачи. Внешний ключ таблицы statuses.
- <b>`created_at`</b> (datetime): Дата и время создания задачи.
- <b>`deadline`</b> (date | None): Срок выполнения задачи.
    Может отсутствовать.








---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
