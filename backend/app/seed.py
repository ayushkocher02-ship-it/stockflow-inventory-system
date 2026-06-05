"""Seed demo data. Run: python -m app.seed (from backend dir with DATABASE_URL set)."""

from decimal import Decimal

from app.database import SessionLocal, engine, Base
from app.models import Customer, Product

DEMO_PRODUCTS = [
    {"name": "Wireless Mouse", "sku": "WM-001", "description": "Ergonomic wireless mouse", "price": Decimal("29.99"), "stock_quantity": 50},
    {"name": "USB-C Hub", "sku": "HUB-002", "description": "7-in-1 USB-C adapter", "price": Decimal("45.00"), "stock_quantity": 30},
    {"name": "Mechanical Keyboard", "sku": "KB-003", "description": "RGB mechanical keyboard", "price": Decimal("89.99"), "stock_quantity": 20},
    {"name": "Monitor Stand", "sku": "MS-004", "description": "Adjustable monitor stand", "price": Decimal("35.50"), "stock_quantity": 15},
]

DEMO_CUSTOMERS = [
    {"name": "Alice Johnson", "email": "alice@example.com", "phone": "+1-555-0101", "address": "123 Main St, Springfield"},
    {"name": "Bob Smith", "email": "bob@example.com", "phone": "+1-555-0102", "address": "456 Oak Ave, Riverside"},
]


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(Product).count() == 0:
            for data in DEMO_PRODUCTS:
                db.add(Product(**data))
            print(f"Seeded {len(DEMO_PRODUCTS)} products")

        if db.query(Customer).count() == 0:
            for data in DEMO_CUSTOMERS:
                db.add(Customer(**data))
            print(f"Seeded {len(DEMO_CUSTOMERS)} customers")

        db.commit()
        print("Seed complete.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
