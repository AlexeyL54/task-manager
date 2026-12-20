"""Модуль фоновой синхронизации задач с сервисом отчётов.

Содержит механизм отправки актуального состояния задач во внешний сервис,
событие для запроса синхронизации и фоновый обработчик, который выполняет
синхронизацию по запросу или через заданные интервалы времени.
"""

import asyncio

import httpx
from sqlalchemy.ext.asyncio import async_sessionmaker, AsyncSession

from client import ReplyClient
from repository import Repository

# Событие для передачи запроса на выполнение синхронизации.
sync_event = asyncio.Event()


def request_sync() -> None:
    """Запросить выполнение синхронизации задач.

    Returns:
        None: Функция не возвращает значения.
    """
    sync_event.set()


async def sync_tasks(
    session_factory: async_sessionmaker[AsyncSession],
    reply_client: ReplyClient,
) -> None:
    """Отправить актуальный снимок задач в сервис отчётов.

    Args:
        session_factory (async_sessionmaker[AsyncSession]): Фабрика
            асинхронных сессий SQLAlchemy для доступа к базе данных.
        reply_client (ReplyClient): HTTP-клиент для взаимодействия
            с сервисом отчётов.

    Returns:
        None: Функция не возвращает значения.

    Raises:
        Исключения, возникшие при получении задач из базы данных
        или отправке данных в сервис отчётов.
    """
    async with session_factory() as session:
        repo = Repository(session)
        tasks = await repo.get_tasks()

    await reply_client.sync_tasks(tasks)


async def sync_worker(
    session_factory: async_sessionmaker[AsyncSession],
    reply_client: ReplyClient,
) -> None:
    """Выполнять фоновую синхронизацию задач с сервисом отчётов.

    Args:
        session_factory (async_sessionmaker[AsyncSession]): Фабрика
            асинхронных сессий SQLAlchemy для доступа к базе данных.
        reply_client (ReplyClient): HTTP-клиент для взаимодействия
            с сервисом отчётов.

    Returns:
        None: Функция работает в бесконечном цикле и не возвращает значения.
    """
    while True:
        try:
            await asyncio.wait_for(sync_event.wait(), timeout=5)
        except asyncio.TimeoutError:
            pass

        sync_event.clear()

        try:
            await sync_tasks(session_factory, reply_client)
        except (httpx.HTTPError, Exception):
            pass
