"""Serializers for API."""
from rest_framework import serializers
from .models import (
    User, Address, ShopCategory, ShopSubCategory, Category, SubCategory,
    State, Role, Permission, SiteSetting, CannabisProduct, AccessoriesProduct,
    SeedProduct, Product, Order, OrderProduct, AssignDriver, PaymentMethod,
    PaymentProcessing, Withdraw, Favorite, SaveProduct, Advertising,
    AdvertisingPackage, AdvertisingSetting, Coupon, TaxAndFees, Fees,
    NotificationCampaign, NotificationEvent, VendorUser
)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'full_name', 'phone', 'performing_role', 'status', 'business_name', 'store_type']
        read_only_fields = ['id']


class UserRegisterSerializer(serializers.Serializer):
    full_name = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(required=False)
    shop_sub_category = serializers.IntegerField(required=False, allow_null=True)
    role = serializers.CharField()
    address = serializers.JSONField(required=False)
    verification_type = serializers.ChoiceField(choices=['otp', 'link'])
    send_via = serializers.ChoiceField(choices=['email', 'sms'], required=False)
    device_token = serializers.CharField(required=False)


class VendorRegisterSerializer(serializers.Serializer):
    full_name = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(required=False)
    business_name = serializers.CharField()
    store_type = serializers.ChoiceField(choices=['local', 'hybrid', 'online'], required=False)
    business_address = serializers.JSONField(required=False)
    shop_sub_category = serializers.IntegerField()
    role = serializers.CharField()
    verification_type = serializers.ChoiceField(choices=['otp', 'link'])
    send_via = serializers.ChoiceField(choices=['email', 'sms'], required=False)


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)


class VerifyOTPSerializer(serializers.Serializer):
    code = serializers.CharField()


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = '__all__'
        read_only_fields = ['user']


class ShopCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ShopCategory
        fields = '__all__'


class ShopSubCategorySerializer(serializers.ModelSerializer):
    shop_category = ShopCategorySerializer(read_only=True)

    class Meta:
        model = ShopSubCategory
        fields = '__all__'


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class CannabisProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = CannabisProduct
        fields = '__all__'


class AccessoriesProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccessoriesProduct
        fields = '__all__'


class SeedProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeedProduct
        fields = '__all__'


class OrderProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderProduct
        fields = '__all__'


class OrderSerializer(serializers.ModelSerializer):
    order_products = OrderProductSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = '__all__'


class AssignDriverSerializer(serializers.ModelSerializer):
    class Meta:
        model = AssignDriver
        fields = '__all__'


class PaymentMethodSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentMethod
        fields = '__all__'


class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = '__all__'


class AdvertisingPackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdvertisingPackage
        fields = '__all__'


class AdvertisingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Advertising
        fields = '__all__'


class AdvertisingSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdvertisingSetting
        fields = '__all__'


class FavoriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = '__all__'


class NotificationCampaignSerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationCampaign
        fields = '__all__'


class NotificationEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationEvent
        fields = '__all__'


class TaxAndFeesSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaxAndFees
        fields = '__all__'


class FeesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fees
        fields = '__all__'
