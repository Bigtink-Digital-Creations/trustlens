FROM python:3.12-slim

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

COPY pyproject.toml ./
COPY trustlens_api ./trustlens_api
RUN pip install --no-cache-dir .

RUN groupadd --system app \
  && useradd --system --gid app --create-home app
USER app

EXPOSE 8000
CMD ["uvicorn", "trustlens_api.api:app", "--host", "0.0.0.0", "--port", "8000"]
