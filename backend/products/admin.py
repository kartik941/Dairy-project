from django.contrib import admin
from .models import (
    Category,
    Product,
    ProductImage
)


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "price",
        "stock",
        "product_type",
        "is_active"
    )

    list_filter = (
        "product_type",
        "is_active"
    )

    search_fields = (
        "name",
        "sku"
    )

    inlines = [ProductImageInline]


admin.site.register(Category)