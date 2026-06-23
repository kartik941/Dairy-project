from django.db import models
from common.models import BaseModel

class ProductType(models.TextChoices):
    DAIRY = "DAIRY", "Dairy"
    CREAMDRIPS = "CREAMDRIPS", "CreamDrips"

    
class Category(BaseModel):

    name = models.CharField(
        max_length=100,
        unique=True
    )

    description = models.TextField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    def __str__(self):
        return self.name
    
class Product(BaseModel):

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="products"
    )

    name = models.CharField(
        max_length=255
    )

    description = models.TextField()

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    stock = models.PositiveIntegerField(
        default=0
    )

    sku = models.CharField(
        max_length=100,
        unique=True
    )

    is_active = models.BooleanField(
        default=True
    )

    average_rating = models.FloatField(
        default=0
    )
    product_type = models.CharField(
    max_length=20,
    choices=ProductType.choices
)

    def __str__(self):
        return self.name
    

class ProductImage(BaseModel):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.ImageField(
        upload_to="products/"
    )

    is_primary = models.BooleanField(
        default=False
    )

    def __str__(self):
        return self.product.name
    


