from django.db import models

from common.models import BaseModel
from django.conf import settings
from products.models import Product


class Review(BaseModel):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="reviews"
    )

    rating = models.PositiveSmallIntegerField()

    comment = models.TextField()

    class Meta:
        unique_together = (
            "user",
            "product"
        )

    def __str__(self):
        return f"{self.user.email} - {self.product.name}"