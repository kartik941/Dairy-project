from products.models import Product
from django.db import models

from common.models import BaseModel
from django.conf import settings


class Cart(BaseModel):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="cart"
    )

    def __str__(self):
        return self.user.email
    




class CartItem(BaseModel):

    cart = models.ForeignKey(
        Cart,
        on_delete=models.CASCADE,
        related_name="items"
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField(
        default=1
    )

    class Meta:
        unique_together = (
            "cart",
            "product"
        )

    @property
    def subtotal(self):
        return self.quantity * self.product.price

    def __str__(self):
        return self.product.name