from contextlib import asynccontextmanager
from fastapi import FastAPI
from sqlalchemy import MetaData
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy.ext.asyncio.session import async_sessionmaker

from errors import register_exception_handler
from router import router as app_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    engine = create_async_engine("sqlite+aiosqlite://tasks.db", echo=False)
    app.state.engine = engine

    async with engine.begin() as conn:
        await conn.run_sync(MetaData().create_all)

    app.state.session_factory = async_sessionmaker(engine, expire_on_commit=False)

    
    
    yield
    await engine.dispose()


app = FastAPI(lifespan=lifespan)
app.include_router(app_router)
register_exception_handler(app)


def main():
    pass


if __name__ == "__main__":
    main()
