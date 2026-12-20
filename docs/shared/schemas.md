<!-- markdownlint-disable -->

<a href="../../shared/src/shared/schemas.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `schemas`
Модуль общих Pydantic-схем для обоих сервисов.

Содержит модели данных для передачи информации о задачах
и формирования отчётов о количестве задач по статусам.





---

<a href="../../shared/src/shared/schemas.py#L11"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `TaskGet`
Схема получения и передачи данных задачи.


**Attributes:**

- <b>`model_config`</b> (ConfigDict): Конфигурация Pydantic,
    разрешающая получение данных из атрибутов объектов.
- <b>`id`</b> (int): Уникальный идентификатор задачи.
- <b>`name`</b> (str): Название задачи.
- <b>`description`</b> (str | None): Описание задачи, если оно задано.
- <b>`category_id`</b> (int): Идентификатор категории, к которой относится задача.
- <b>`status`</b> (str): Название текущего статуса задачи.
- <b>`created_at`</b> (datetime): Дата и время создания задачи.
- <b>`deadline`</b> (date | None): Дата выполнения задачи, если она указана.



---

#### <kbd>property</kbd> model_extra

Get extra fields set during validation.


**Returns:**

    A dictionary of extra fields, or `None` if `config.extra` is not set to `"allow"`.


---

#### <kbd>property</kbd> model_fields_set

Returns the set of fields that have been explicitly set on this model instance.


**Returns:**

    A set of strings representing the fields that have been set,
        i.e. that were not filled from defaults.





---

<a href="../../shared/src/shared/schemas.py#L37"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `ReplyGet`
Схема отчёта о количестве задач по статусам.


**Attributes:**

- <b>`model_config`</b> (ConfigDict): Конфигурация Pydantic,
    разрешающая получение данных из атрибутов объектов.
- <b>`status_name`</b> (str): Название статуса, по которому сформирован отчёт.
- <b>`amount`</b> (int): Количество задач с указанным статусом.



---

#### <kbd>property</kbd> model_extra

Get extra fields set during validation.


**Returns:**

    A dictionary of extra fields, or `None` if `config.extra` is not set to `"allow"`.


---

#### <kbd>property</kbd> model_fields_set

Returns the set of fields that have been explicitly set on this model instance.


**Returns:**

    A set of strings representing the fields that have been set,
        i.e. that were not filled from defaults.







---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
