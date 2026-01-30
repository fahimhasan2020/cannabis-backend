import random
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Advertising, AdvertisingPackage, AdvertisingSetting
from ..serializers import AdvertisingSerializer, AdvertisingPackageSerializer, AdvertisingSettingSerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_advertising_package(request):
    data = request.data
    pkg = AdvertisingPackage.objects.create(
        name=data['name'],
        price=data['price'],
        descriptions=data.get('descriptions', []),
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Package added', AdvertisingPackageSerializer(pkg).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_advertising_package(request, id):
    try:
        pkg = AdvertisingPackage.objects.get(id=id)
    except AdvertisingPackage.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    pkg.name = data.get('name', pkg.name)
    pkg.price = data.get('price', pkg.price)
    pkg.descriptions = data.get('descriptions', pkg.descriptions)
    pkg.save()
    return success_response_with_data('Updated', AdvertisingPackageSerializer(pkg).data)


@api_view(['GET'])
def get_advertising_packages(request):
    pkgs = AdvertisingPackage.objects.filter(status='active')
    return success_response_with_data('Packages', AdvertisingPackageSerializer(pkgs, many=True).data)


@api_view(['GET'])
def get_advertising_package_by_id(request, id):
    try:
        pkg = AdvertisingPackage.objects.get(id=id)
    except AdvertisingPackage.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Package', AdvertisingPackageSerializer(pkg).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_advertising_package(request, id):
    try:
        AdvertisingPackage.objects.get(id=id).delete()
    except AdvertisingPackage.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_advertising_setting(request):
    data = request.data
    setting = AdvertisingSetting.objects.create(
        vendor=request.user,
        notification_image=data.get('notificationImage', ''),
        manage_notification=data.get('manageNotification', []),
        shop_category_label=data.get('shopCategoryLabel', ''),
    )
    return success_response_with_data('Setting added', AdvertisingSettingSerializer(setting).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_advertising_setting(request, id):
    try:
        setting = AdvertisingSetting.objects.get(id=id, vendor=request.user)
    except AdvertisingSetting.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    setting.notification_image = data.get('notificationImage', setting.notification_image)
    setting.manage_notification = data.get('manageNotification', setting.manage_notification)
    setting.save()
    return success_response_with_data('Updated', AdvertisingSettingSerializer(setting).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_advertising_setting(request):
    settings = AdvertisingSetting.objects.filter(vendor=request.user)
    return success_response_with_data('Settings', AdvertisingSettingSerializer(settings, many=True).data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_advertising(request):
    data = request.data
    ad_id = str(random.randint(1000000, 9999999))
    ad = Advertising.objects.create(
        vendor=request.user,
        shop_category_label=data.get('shopCategoryLabel', ''),
        ad_id=ad_id,
        ad_title=data.get('adTitle', ''),
        ad_banner=data.get('adBanner', ''),
        description=data.get('description', ''),
        ad_category=data.get('adCategory', ''),
        ad_format=data.get('adFormat', ''),
        target_audience=data.get('targetAudience', ''),
        start_at=data.get('startAt'),
        end_at=data.get('endAt'),
        daily_budget=data.get('dailyBudget', 0),
        geo_location=data.get('geoLocation', ''),
        subscribe_package=data.get('subscribePackage', {}),
    )
    return success_response_with_data('Ad created', AdvertisingSerializer(ad).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_advertising(request, id):
    try:
        ad = Advertising.objects.get(id=id, vendor=request.user)
    except Advertising.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    ad.ad_title = data.get('adTitle', ad.ad_title)
    ad.ad_banner = data.get('adBanner', ad.ad_banner)
    ad.description = data.get('description', ad.description)
    ad.status = data.get('status', ad.status)
    ad.save()
    return success_response_with_data('Updated', AdvertisingSerializer(ad).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_advertising_by_vendor(request):
    ads = Advertising.objects.filter(vendor=request.user)
    return success_response_with_data('Advertisements', AdvertisingSerializer(ads, many=True).data)
