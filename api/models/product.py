from django.db import models
from .user import User
from .shop_category import ShopCategory
from .category import Category


class CannabisProduct(models.Model):
    """Cannabis product with METRC integration"""
    product_id = models.BigIntegerField(unique=True)  # Custom numeric ID like original
    metrc_id = models.BigIntegerField(null=True, blank=True)
    delivery_id = models.BigIntegerField(null=True, blank=True)
    package_id = models.BigIntegerField(null=True, blank=True)
    name = models.CharField(max_length=255)
    description = models.TextField(default='No description provided.')
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    metrc_category = models.CharField(max_length=255, blank=True)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    tags = models.JSONField(default=list)  # Max 10
    variants = models.JSONField(default=list)  # List of variant dicts
    images = models.JSONField(default=list)
    discounts = models.JSONField(default=list)
    total_inventory_count = models.IntegerField(default=0)
    brand_name = models.CharField(max_length=255, default='Brand 1')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'cannabis_product'


class AccessoriesProduct(models.Model):
    product_id = models.BigIntegerField(unique=True)
    name = models.CharField(max_length=255)
    description = models.TextField(default='No description provided.')
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    tags = models.JSONField(default=list)
    variants = models.JSONField(default=list)
    images = models.JSONField(default=list)
    discounts = models.JSONField(default=list)
    total_inventory_count = models.IntegerField(default=0)
    brand_name = models.CharField(max_length=255, default='Brand 1')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'accessories_product'


class SeedProduct(models.Model):
    product_id = models.BigIntegerField(unique=True)
    name = models.CharField(max_length=255)
    description = models.TextField(default='No description provided.')
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    tags = models.JSONField(default=list)
    variants = models.JSONField(default=list)
    images = models.JSONField(default=list)
    discounts = models.JSONField(default=list)
    total_inventory_count = models.IntegerField(default=0)
    brand_name = models.CharField(max_length=255, default='Brand 1')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'seed_product'


class Product(models.Model):
    """Legacy product model"""
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_pick_up_possible = models.BooleanField(default=True)
    is_medical_only = models.BooleanField(default=False)
    quick_delivery_product = models.BooleanField(default=True)
    product_id = models.CharField(max_length=20, unique=True)
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    sku = models.CharField(max_length=100)
    quantity = models.IntegerField(default=0)
    sale = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    stock = models.CharField(max_length=20, choices=[('in_stock', 'In Stock'), ('out_of_stock', 'Out of Stock')], default='in_stock')
    thc = models.CharField(max_length=50, blank=True)
    thumb_image = models.CharField(max_length=500, blank=True)
    images = models.JSONField(default=list)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class TempMetrcProduct(models.Model):
    """Temporary METRC product for bulk upload"""
    metrc_id = models.BigIntegerField(null=True, blank=True)
    delivery_id = models.BigIntegerField(null=True, blank=True)
    package_id = models.BigIntegerField(null=True, blank=True)
    name = models.CharField(max_length=255, blank=True)
    description = models.TextField(blank=True)
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.SET_NULL, null=True, blank=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    metrc_category = models.CharField(max_length=255, blank=True)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    tags = models.JSONField(default=list)
    variants = models.JSONField(default=list)
    images = models.JSONField(default=list)
    discounts = models.JSONField(default=list)
    total_inventory_count = models.IntegerField(default=0)
    brand_name = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
