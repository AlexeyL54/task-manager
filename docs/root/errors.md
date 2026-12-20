<!-- markdownlint-disable -->

<a href="../../root/errors.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `errors`
Модуль обработки ошибок приложения.

Содержит пользовательские классы исключений для обработки ошибок
основного сервиса и взаимодействия с сервисом отчётов, а также функции
для преобразования исключений в HTTP-ответы и регистрации обработчика
исключений в приложении FastAPI.




---

<a href="../../root/errors.py#L68"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `exception_handler`

```python
exception_handler(request: Request, exc: Exception) → JSONResponse
```

Обработать исключение и сформировать HTTP-ответ.


**Args:**

- <b>`request`</b> (Request): Объект HTTP-запроса, вызвавшего исключение.
- <b>`exc`</b> (Exception): Перехваченное исключение, которое необходимо
    обработать.


**Returns:**

- <b>`JSONResponse`</b>: HTTP-ответ в формате JSON, содержащий описание
    ошибки и соответствующий HTTP-статус.



---

<a href="../../root/errors.py#L89"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `register_exception_handler`

```python
register_exception_handler(app: FastAPI) → None
```

Зарегистрировать обработчик пользовательских исключений FastAPI.


**Args:**

- <b>`app`</b> (FastAPI): Экземпляр приложения FastAPI,
    в котором необходимо зарегистрировать обработчик.


**Returns:**

- <b>`None`</b>: Функция ничего не возвращает.



---

<a href="../../root/errors.py#L13"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `AppError`







---

<a href="../../root/errors.py#L18"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `FetchFromDatabaseFailed`







---

<a href="../../root/errors.py#L23"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `TaskNotFound`







---

<a href="../../root/errors.py#L28"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `CategoryNotFound`







---

<a href="../../root/errors.py#L33"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `UnknownStatus`







---

<a href="../../root/errors.py#L38"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `CategoryAlreadyExists`







---

<a href="../../root/errors.py#L43"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `CategoryInUse`







---

<a href="../../root/errors.py#L48"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `ReplyConnectionTimeout`







---

<a href="../../root/errors.py#L53"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `ReplyReadError`







---

<a href="../../root/errors.py#L58"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `ReplyWriteError`







---

<a href="../../root/errors.py#L63"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>exception</kbd> `ReplyError`









---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
