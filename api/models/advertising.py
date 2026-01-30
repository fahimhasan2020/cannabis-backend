from django.db import models
from .user import User


class AdvertisingPackage(models.Model):
    name = models.CharField(max_length=255, unique=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    descriptions = models.JSONField()  # List of strings
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class AdvertisingSetting(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    notification_image = models.CharField(max_length=500)
    manage_notification = models.JSONField(default=list)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    shop_category_label = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class Advertising(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    shop_category_label = models.CharField(max_length=50)
    clicks = models.IntegerField(default=0)
    impressions = models.IntegerField(default=0)
    engagements = models.IntegerField(default=0)
    engagement_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    ad_id = models.CharField(max_length=20, unique=True)
    ad_title = models.CharField(max_length=255)
    ad_banner = models.CharField(max_length=500)
    description = models.TextField()
    ad_category = models.CharField(max_length=255)
    ad_format = models.CharField(max_length=255)
    target_audience = models.CharField(max_length=255)
    start_at = models.DateTimeField()
    end_at = models.DateTimeField()
    daily_budget = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    geo_location = models.CharField(max_length=255)
    subscribe_package = models.JSONField(default=dict)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
