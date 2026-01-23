# Base image: slim Python runtime for smaller image size
FROM python:3.12-slim

# Keep Python from writing .pyc files and enable unbuffered logs
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Set working directory inside the container
WORKDIR /app

# Install system deps required by pandas/openpyxl
# Avoid recommended packages to keep the image lean
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy dependency files first to leverage Docker layer cache
COPY requirements.txt /app/requirements.txt

# Install Python dependencies
RUN pip install --no-cache-dir -r /app/requirements.txt

# Copy application code
COPY app /app/app
RUN mkdir -p /app/storage/datasets
COPY storage /app/storage

# Expose the API port
EXPOSE 8000

# Default command to run the API
CMD ["sh", "-c", "fastapi run --host 0.0.0.0 --port ${PORT:-8000} app/main.py"]
