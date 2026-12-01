from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import Statuses


DEFAULT_STATUSES = [
    {"name": "Запланирована"},
    {"name": "В работе"},
    {"name": "Выполнена"},
]


async def seed_styles(session: AsyncSession) -> None:
    stmt = select(Statuses).limit(1)
    result = await session.execute(stmt)

    if result.scalar_one_or_none() is not None:
        return

    for item in DEFAULT_STATUSES:
        session.add(Statuses(name=item["name"]))

    await session.commit()
