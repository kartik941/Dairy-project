from uuid import uuid4

from django.db import transaction

from carts.models import Cart
from products.models import Product
from orders.models import Order, OrderItem
from inventory.models import InventoryTransaction

def generate_order_number():
    return f"ORD-{uuid4().hex[:10].upper()}"

class OrderService:


    @staticmethod
    @transaction.atomic
    def create_order(
        user,
        address,
        payment_method,
        notes=""
    ):
        cart = (
            Cart.objects
            .prefetch_related("items__product")
            .get(user=user)
        )

        cart_items = list(
            cart.items.select_related("product")
        )

        if not cart_items:
            raise ValueError(
                "Cart is empty"
            )

        locked_products = {}

        # Lock product rows and validate stock
        for item in cart_items:

            product = (
                Product.objects
                .select_for_update()
                .get(id=item.product.id)
            )

            if product.stock < item.quantity:
                raise ValueError(
                    f"Insufficient stock for {product.name}"
                )

            locked_products[product.id] = product

        # Calculate totals
        subtotal = sum(
            item.quantity * item.product.price
            for item in cart_items
        )

        tax = 0
        shipping_charge = 0

        total_amount = (
            subtotal
            + tax
            + shipping_charge
        )

        # Create order
        order = Order.objects.create(
            user=user,
            order_number=generate_order_number(),

            payment_method=payment_method,

            subtotal=subtotal,
            tax=tax,
            shipping_charge=shipping_charge,
            total_amount=total_amount,

            shipping_name=address.full_name,
            shipping_phone=address.phone_number,

            shipping_address_1=address.address_line_1,
            shipping_address_2=address.address_line_2,

            shipping_city=address.city,
            shipping_state=address.state,
            shipping_pincode=address.pincode,

            notes=notes
        )

        # Create order items and deduct inventory
        for item in cart_items:

            product = locked_products[item.product.id]

            OrderItem.objects.create(
                order=order,
                product=product,

                product_name=product.name,
                sku=product.sku,

                quantity=item.quantity,

                unit_price=product.price,

                subtotal=(
                    item.quantity
                    * product.price
                )
            )

            before_stock = product.stock

            after_stock = (
                before_stock
                - item.quantity
            )

            product.stock = after_stock

            product.save(
                update_fields=["stock"]
            )

            InventoryTransaction.objects.create(
                product=product,

                transaction_type=
                InventoryTransaction.TransactionType.ORDER_SALE,

                quantity=item.quantity,

                stock_before=before_stock,

                stock_after=after_stock,

                reference_id=order.order_number,

                notes=(
                    f"Order placed: "
                    f"{order.order_number}"
                )
            )

        # Clear cart
        cart.items.all().delete()

        return order
    @staticmethod
    @transaction.atomic
    def cancel_order(order):

        if order.status == Order.OrderStatus.CANCELLED:
            raise ValueError("Order is already cancelled")

        allowed_status = {
            Order.OrderStatus.PENDING,
            Order.OrderStatus.CONFIRMED,
            Order.OrderStatus.PROCESSING,
        }

        if order.status not in allowed_status:
            raise ValueError(
                f"Order cannot be cancelled in {order.status} state"
            )

        order_items = list(
            order.items.select_related("product")
        )

        for item in order_items:

            product = (
                Product.objects
                .select_for_update()
                .get(pk=item.product.pk)
            )

            before_stock = product.stock

            product.stock += item.quantity

            product.save(update_fields=["stock"])

            InventoryTransaction.objects.create(
                product=product,

                transaction_type=
                InventoryTransaction.TransactionType.ORDER_CANCEL,

                quantity=item.quantity,

                stock_before=before_stock,

                stock_after=product.stock,

                reference_id=order.order_number,

                notes=f"Order Cancelled: {order.order_number}"
            )

        order.status = Order.OrderStatus.CANCELLED

        order.save(update_fields=["status"])

        return order