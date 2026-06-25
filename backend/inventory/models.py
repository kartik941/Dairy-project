from django.db import models

from common.models import BaseModel
from orders.models import Order
from products.models import Product


class InventoryTransaction(BaseModel):

    class TransactionType(models.TextChoices):
        STOCK_IN = "STOCK_IN", "Stock In"

        STOCK_OUT = "STOCK_OUT", "Stock Out"

        ORDER_SALE = "ORDER_SALE", "Order Sale"

        ORDER_CANCEL = "ORDER_CANCEL", "Order Cancel"

        ADJUSTMENT = "ADJUSTMENT", "Adjustment"

    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name="inventory_transactions"
    )

    transaction_type = models.CharField(
        max_length=30,
        choices=TransactionType.choices
    )
    order = models.ForeignKey(
        Order,
        null=True,
        blank=True,
        on_delete=models.SET_NULL
    )

    quantity = models.PositiveIntegerField()

    stock_before = models.PositiveIntegerField()

    stock_after = models.PositiveIntegerField()

    reference_id = models.CharField(
        max_length=100,
        blank=True,
        db_index=True
    )

    notes = models.TextField(
        blank=True
    )

    def __str__(self):
        return f"{self.product.name} - {self.transaction_type}"