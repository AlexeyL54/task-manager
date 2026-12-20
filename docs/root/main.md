<!-- markdownlint-disable -->

<a href="../../root/main.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `main`
Модуль инициализации и запуска основного сервиса.

Настраивает жизненный цикл приложения: подключение к базе данных,
создание фабрики асинхронных сессий, заполнение начальными данными,
инициализацию HTTP-клиента сервиса отчётов и запуск фонового процесса
синхронизации. Также регистрирует эндпоинты, обработчики исключений
и middleware для обработки CORS.




---

<a href="../../main/lifespan#L29"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `lifespan`

```python
lifespan(app: FastAPI)
```

Управлять жизненным циклом основного FastAPI-приложения.


**Args:**

- <b>`app`</b> (FastAPI): Экземпляр основного FastAPI-приложения,
    состояние которого используется для хранения общих ресурсов.


**Yields:**

- <b>`None`</b>: Передаёт управление приложению на время его работы.



---

<a href="../../root/main.py#L96"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>function</kbd> `main`

```python
main()
```

Точка входа для запуска основного модуля.





---

_This file was automatically generated via [lazydocs](https://github.com/ml-tooling/lazydocs)._
