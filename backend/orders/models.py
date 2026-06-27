from django.db import models
from django.conf import settings

from common.models import BaseModel
from products.models import Product

class Order(BaseModel):

    class OrderStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        CONFIRMED = "CONFIRMED", "Confirmed"
        PROCESSING = "PROCESSING", "Processing"
        PACKED = "PACKED", "Packed"
        SHIPPED = "SHIPPED", "Shipped"
        DELIVERED = "DELIVERED", "Delivered"
        CANCELLED = "CANCELLED", "Cancelled"

    class PaymentStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        PAID = "PAID", "Paid"
        FAILED = "FAILED", "Failed"
        REFUNDED = "REFUNDED", "Refunded"

    class PaymentMethod(models.TextChoices):
        COD = "COD", "Cash On Delivery"
        UPI = "UPI", "UPI"
        CARD = "CARD", "Card"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="orders"
    )

    order_number = models.CharField(
        max_length=30,
        unique=True
    )

    status = models.CharField(
        max_length=20,
        choices=OrderStatus.choices,
        default=OrderStatus.PENDING
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PaymentStatus.choices,
        default=PaymentStatus.PENDING
    )

    payment_method = models.CharField(
        max_length=20,
        choices=PaymentMethod.choices
    )

    subtotal = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    tax = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    shipping_charge = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    total_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    shipping_name = models.CharField(max_length=255)

    shipping_phone = models.CharField(max_length=15)

    shipping_address_1 = models.CharField(max_length=255)

    shipping_address_2 = models.CharField(
        max_length=255,
        blank=True
    )

    shipping_city = models.CharField(max_length=100)

    shipping_state = models.CharField(max_length=100)

    shipping_pincode = models.CharField(max_length=10)

    notes = models.TextField(blank=True)
    cancelled_at = models.DateTimeField(
        null=True,
        blank=True
    )
    cancel_reason = models.TextField(
        blank=True
    )

    def __str__(self):
        return self.order_number
    
class OrderItem(BaseModel):

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items"
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT
    )

    product_name = models.CharField(
        max_length=255
    )

    sku = models.CharField(
        max_length=100
    )

    quantity = models.PositiveIntegerField()

    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    subtotal = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    def __str__(self):
        return self.product_name