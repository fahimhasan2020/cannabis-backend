from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models


class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Email is required')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('performing_role', 'admin')
        extra_fields.setdefault('status', 'active')
        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = [
        ('driver', 'Driver'), ('customer', 'Customer'), ('admin', 'Admin'),
        ('cannabis', 'Cannabis'), ('brand', 'Brand'), ('accessories', 'Accessories'),
        ('seeds', 'Seeds'), ('smoke', 'Smoke'),
    ]
    STATUS_CHOICES = [
        ('pending', 'Pending'), ('email_verified', 'Email Verified'),
        ('document_submitted', 'Document Submitted'), ('approved', 'Approved'),
        ('rejected', 'Rejected'), ('active', 'Active'), ('inactive', 'Inactive'),
        ('deleted', 'Deleted'), ('banned', 'Banned'),
    ]
    DRIVER_STATUS_CHOICES = [('active', 'Active'), ('inactive', 'Inactive'), ('busy', 'Busy')]
    STORE_TYPE_CHOICES = [('local', 'Local'), ('hybrid', 'Hybrid'), ('online', 'Online')]

    role = models.JSONField(default=list)  # List of roles
    performing_role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    full_name = models.CharField(max_length=255)
    shop_sub_category = models.ForeignKey('ShopSubCategory', on_delete=models.SET_NULL, null=True, blank=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    phone = models.CharField(max_length=50, blank=True)
    
    # Embedded address for customer/driver
    street_number = models.CharField(max_length=255, blank=True)
    address_state = models.CharField(max_length=100, blank=True)
    county = models.CharField(max_length=100, blank=True)
    apartment = models.CharField(max_length=100, blank=True)
    zip_code = models.CharField(max_length=20, blank=True)
    radius = models.CharField(max_length=50, blank=True)
    city = models.CharField(max_length=100, blank=True)
    latitude = models.CharField(max_length=50, blank=True)
    longitude = models.CharField(max_length=50, blank=True)
    latitude_delta = models.CharField(max_length=50, blank=True)
    longitude_delta = models.CharField(max_length=50, blank=True)
    formatted_address = models.TextField(blank=True)
    
    verification_code = models.CharField(max_length=10, blank=True)
    verification_status = models.CharField(max_length=20, default='active')
    verification_via = models.CharField(max_length=10, default='email')
    verification_expired_at = models.DateTimeField(null=True, blank=True)
    
    today_deliver = models.IntegerField(null=True, blank=True)
    total_deliver = models.IntegerField(null=True, blank=True)
    total_pickup = models.IntegerField(null=True, blank=True)
    vendor = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='vendor_users')
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='pending')
    driver_status = models.CharField(max_length=20, choices=DRIVER_STATUS_CHOICES, blank=True)
    is_change_password_required = models.BooleanField(default=False)
    
    # Terms and conditions
    general_terms = models.BooleanField(default=False)
    marketplace_terms = models.BooleanField(default=False)
    order_via_droppz = models.BooleanField(default=False)
    via_delivery_own_platform = models.BooleanField(default=False)
    via_delivery_droppz_platform = models.BooleanField(default=False)
    
    step = models.IntegerField(default=0)
    is_aeropay_setup = models.BooleanField(default=False)
    access_token = models.TextField(blank=True)
    
    business_name = models.CharField(max_length=255, blank=True)
    store_type = models.CharField(max_length=20, choices=STORE_TYPE_CHOICES, blank=True)
    
    # Business address
    biz_street_number = models.CharField(max_length=255, blank=True)
    biz_state = models.CharField(max_length=100, blank=True)
    biz_county = models.CharField(max_length=100, blank=True)
    biz_apartment = models.CharField(max_length=100, blank=True)
    biz_zip = models.CharField(max_length=20, blank=True)
    biz_city = models.CharField(max_length=100, blank=True)
    biz_latitude = models.CharField(max_length=50, blank=True)
    biz_longitude = models.CharField(max_length=50, blank=True)
    biz_formatted_address = models.TextField(blank=True)
    
    logged_in_devices = models.JSONField(default=list)  # List of {fcmToken, refreshToken, status}
    last_login_time = models.DateTimeField(null=True, blank=True)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    is_superuser = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['full_name', 'performing_role']

    class Meta:
        db_table = 'api_user'

    def __str__(self):
        return self.email
