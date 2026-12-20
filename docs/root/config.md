<!-- markdownlint-disable -->

<a href="../../root/config.py#L0"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

# <kbd>module</kbd> `config`
Модуль конфигурации основного сервиса.

Содержит класс Settings для загрузки и хранения настроек приложения.
Параметры конфигурации могут задаваться через переменные окружения
или файл .env.



**Global Variables**
---------------
- **settings**


---

<a href="../../root/config.py#L12"><img align="right" style="float:right;" src="https://img.shields.io/badge/-source-cccccc?style=flat-square" /></a>

## <kbd>class</kbd> `Settings`
Настройки конфигурации основного сервиса менеджера задач.


**Attributes:**

- <b>`database_url`</b> (str): URL подключения к базе данных.
    По умолчанию используется SQLite с асинхронным драйвером
    aiosqlite. Значение может быть переопределено переменной
    окружения DATABASE_URL.

- <b>`reply_service_url`</b> (str): URL сервиса отчётов, используемый
    для взаимодействия между микросервисами.
    Значение загружается из переменной окружения
    REPLY_SERVICE_URL.

- <b>`allowed_origins`</b> (list[str]): Список разрешённых источников
    для выполнения междоменных запросов (CORS).
    По умолчанию разрешены локальные адреса frontend-приложения.

- <b>`model_config`</b> (SettingsConfigDict): Конфигурация загрузки настроек.
    Указывает файл .env в качестве источника дополнительных
    параметров и разрешает игнорирование неизвестных настроек.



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
