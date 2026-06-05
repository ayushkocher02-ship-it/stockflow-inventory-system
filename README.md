# StockFlow Inventory Management System

A full-stack Inventory & Order Management System developed using FastAPI, React, PostgreSQL, and Docker.

## Project Overview

StockFlow is designed to help businesses manage products, customers, orders, and inventory efficiently. The system provides REST APIs for backend operations and a responsive frontend interface for managing inventory workflows.

## Features

- Product Management
  - Create, update, view, and delete products
  - Unique SKU validation

- Customer Management
  - Add and manage customers
  - Store customer contact information

- Order Management
  - Create orders for customers
  - Automatic total calculation
  - Order status tracking

- Inventory Tracking
  - Stock quantity management
  - Inventory updates after order placement

## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Docker

### Frontend
- React
- Vite
- Axios

### Deployment
- Render
- Docker Hub
- GitHub

## Project Structure

backend/
frontend/
docker-compose.yml
render.yaml
README.md

## API Documentation

Swagger UI:

https://inventory-api-cyrz.onrender.com/docs

## Deployment Links

### Backend API

https://inventory-api-cyrz.onrender.com

### GitHub Repository

https://github.com/ayushkocher02-ship-it/stockflow-inventory-system

### Docker Image

https://hub.docker.com/r/gvugkji/inventory-api

## Running Locally

1. Clone repository

git clone https://github.com/ayushkocher02-ship-it/stockflow-inventory-system.git

2. Start services

docker-compose up --build

3. Access application

Frontend: http://localhost:3000

Backend: http://localhost:8000/docs

## Future Enhancements

- User Authentication
- Role-Based Access Control
- Order Reports
- Inventory Analytics Dashboard

## Author

Ayush Kochar