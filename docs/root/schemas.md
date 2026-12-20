<!-- markdownlint-disable -->

<a href="../../root/schemas.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `schemas`
Модуль Pydantic-схем для задач, категорий и статусов.

Содержит модели данных для создания, частичного обновления и получения
задач и категорий, а также для получения статусов. Схемы определяют
типы полей и ограничения входных данных, используемые при обработке
запросов и формировании ответов API.





---

<a href="../../root/schemas.py#L13"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `TaskCreate`
Схема входных данных для создания задачи.


**Attributes:**

- <b>`name`</b> (str): Название задачи. Длина — от 1 до 64 символов.
- <b>`description`</b> (str | None): Необязательное описание задачи.
- <b>`category_id`</b> (int): Идентификатор категории. Должен быть больше нуля.
- <b>`deadline`</b> (date | None): Необязательная дата выполнения задачи.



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

<a href="../../root/schemas.py#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `TaskUpdate`
Схема входных данных для частичного обновления задачи.


**Attributes:**

- <b>`name`</b> (str | None): Новое название задачи. При указании длина
    должна составлять от 1 до 64 символов.
- <b>`description`</b> (str | None): Новое описание задачи.
- <b>`category_id`</b> (int | None): Новый идентификатор категории.
    При указании должен быть больше нуля.
- <b>`status`</b> (str | None): Новое название статуса. При указании длина
    должна составлять от 1 до 32 символов.
- <b>`deadline`</b> (date | None): Новая дата выполнения задачи.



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

<a href="../../root/schemas.py#L50"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `CategoryCreate`
Схема входных данных для создания категории.


**Attributes:**

- <b>`name`</b> (str): Название категории. Длина — от 1 до 64 символов.
- <b>`description`</b> (str | None): Необязательное описание категории.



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

<a href="../../root/schemas.py#L62"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `CategoryUpdate`
Схема входных данных для частичного обновления категории.


**Attributes:**

- <b>`name`</b> (str | None): Новое название категории. При указании длина
    должна составлять от 1 до 64 символов.
- <b>`description`</b> (str | None): Новое описание категории.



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

<a href="../../root/schemas.py#L75"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `CategoryGet`
Схема представления категории в ответе API.


**Attributes:**

- <b>`model_config`</b> (ConfigDict): Конфигурация Pydantic,
    разрешающая получение данных из атрибутов объектов.
- <b>`id`</b> (int): Уникальный идентификатор категории.
- <b>`name`</b> (str): Название категории.
- <b>`description`</b> (str | None): Описание категории, если оно задано.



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

<a href="../../root/schemas.py#L93"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `StatusGet`
Схема представления статуса в ответе API.


**Attributes:**

- <b>`model_config`</b> (ConfigDict): Конфигурация Pydantic,
    разрешающая получение данных из атрибутов объектов.
- <b>`name`</b> (str): Название статуса.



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
