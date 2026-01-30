from django.db import models
from .user import User
from .category import Category


class Order(models.Model):
    ORDER_STATUS = [
        ('order_placed', 'Order Placed'), ('confirmed', 'Confirmed'), ('processing', 'Processing'),
        ('cancelled', 'Cancelled'), ('assign_driver', 'Assign Driver'), ('enroute', 'Enroute'),
        ('ready_for_pickup', 'Ready for Pickup'), ('completed', 'Completed'), ('delivered', 'Delivered'),
    ]
    PAYMENT_METHODS = [('cod', 'COD'), ('aeropay', 'Aeropay'), ('debit_card', 'Debit Card'), ('dutchie_pay', 'Dutchie Pay')]
    ORDER_TYPES = [('delivery', 'Delivery'), ('pickup', 'Pickup')]

    order_id = models.CharField(max_length=20, unique=True)
    
    # Customer info (embedded)
    customer = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='orders_as_customer')
    customer_full_name = models.CharField(max_length=255)
    customer_email = models.EmailField()
    customer_phone = models.CharField(max_length=50)
    customer_verified_document = models.CharField(max_length=100, blank=True)
    customer_document_type = models.CharField(max_length=50, blank=True)
    customer_shipping_address = models.JSONField(default=dict)
    
    # Vendor info
    vendor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='orders_as_vendor')
    vendor_business_name = models.CharField(max_length=255)
    vendor_full_name = models.CharField(max_length=255, blank=True)
    vendor_business_address = models.JSONField(default=dict)
    vendor_phone = models.CharField(max_length=50, blank=True)
    vendor_metrc_license = models.CharField(max_length=100, blank=True)
    vendor_email = models.EmailField(blank=True)
    
    # Driver info
    driver = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='orders_as_driver')
    assign_driver_id = models.IntegerField(null=True, blank=True)
    driver_full_name = models.CharField(max_length=255, blank=True)
    driver_email = models.EmailField(blank=True)
    driver_license_number = models.CharField(max_length=100, blank=True)
    driver_license_plate = models.CharField(max_length=50, blank=True)
    
    delivery_start_time = models.CharField(max_length=50, blank=True)
    delivery_end_time = models.CharField(max_length=50, blank=True)
    delivery_date = models.DateTimeField(null=True, blank=True)
    
    vehicle_model = models.CharField(max_length=100, blank=True)
    vehicle_color = models.CharField(max_length=50, blank=True)
    vehicle_vin = models.CharField(max_length=100, blank=True)
    vehicle_registration = models.CharField(max_length=100, blank=True)
    
    shop_category_label = models.CharField(max_length=50)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    taxes = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    sub_total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    service_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    tip_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    coupon = models.CharField(max_length=100, blank=True)
    
    payment_method = models.CharField(max_length=50, choices=PAYMENT_METHODS)
    payment_transaction = models.ForeignKey('PaymentProcessing', on_delete=models.SET_NULL, null=True, blank=True)
    
    order_type = models.CharField(max_length=20, choices=ORDER_TYPES)
    address_data = models.JSONField(default=dict)  # shipping/billing
    tracking_log = models.JSONField(default=list)
    status = models.CharField(max_length=30, choices=ORDER_STATUS)
    scanned_id_card = models.CharField(max_length=500, blank=True)
    signature = models.CharField(max_length=500, blank=True)
    is_id_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class OrderProduct(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='order_products')
    product_id = models.CharField(max_length=50)
    product_type = models.CharField(max_length=20, blank=True)  # cannabis, accessories, seeds
    name = models.CharField(max_length=255)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    category_name = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.IntegerField()
    variant_id = models.CharField(max_length=50)
    variant_title = models.CharField(max_length=255)
    variant_sku = models.CharField(max_length=100, blank=True)
    variant_price = models.CharField(max_length=50, blank=True)
    variant_weight_value = models.DecimalField(max_digits=10, decimal_places=4, null=True, blank=True)
    variant_weight_unit = models.CharField(max_length=20, blank=True)
    variant_barcode = models.CharField(max_length=100, blank=True)
    variant_tax_code = models.CharField(max_length=100, blank=True)
