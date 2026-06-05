from decimal import Decimal

from sqlalchemy.orm import Session

from app.models import Order, OrderItem, Product
from app.schemas import OrderCreate


class InsufficientStockError(Exception):
    def __init__(self, product_name: str, requested: int, available: int):
        self.product_name = product_name
        self.requested = requested
        self.available = available
        super().__init__(
            f"Insufficient stock for '{product_name}': requested {requested}, available {available}"
        )


class ProductNotFoundError(Exception):
    def __init__(self, product_id: int):
        self.product_id = product_id
        super().__init__(f"Product with id {product_id} not found")


def create_order(db: Session, order_data: OrderCreate) -> Order:
    """Create an order with inventory validation and automatic stock reduction."""
    products_by_id: dict[int, Product] = {}
    total_amount = Decimal("0.00")

    for item in order_data.items:
        product = db.query(Product).filter(Product.id == item.product_id).with_for_update().first()
        if not product:
            raise ProductNotFoundError(item.product_id)

        if product.stock_quantity < item.quantity:
            raise InsufficientStockError(product.name, item.quantity, product.stock_quantity)

        products_by_id[item.product_id] = product
        total_amount += product.price * item.quantity

    order = Order(
        customer_id=order_data.customer_id,
        status="confirmed",
        total_amount=total_amount,
    )
    db.add(order)
    db.flush()

    for item in order_data.items:
        product = products_by_id[item.product_id]
        subtotal = product.price * item.quantity

        order_item = OrderItem(
            order_id=order.id,
            product_id=product.id,
            quantity=item.quantity,
            unit_price=product.price,
            subtotal=subtotal,
        )
        db.add(order_item)

        product.stock_quantity -= item.quantity

    db.commit()
    db.refresh(order)
    return order
