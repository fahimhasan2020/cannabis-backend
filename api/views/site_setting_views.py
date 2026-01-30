from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import SiteSetting
from ..utils import success_response_with_data, not_found_response


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_site_setting(request):
    setting = SiteSetting.objects.first()
    if not setting:
        setting = SiteSetting.objects.create(email='admin@example.com', phone='')
    data = request.data
    setting.email = data.get('email', setting.email)
    setting.phone = data.get('phone', setting.phone)
    setting.delivery_charge_amount = data.get('deliveryCharge', {}).get('amount', setting.delivery_charge_amount)
    setting.service_fee_amount = data.get('serviceFee', {}).get('amount', setting.service_fee_amount)
    setting.save()
    return success_response_with_data('Site setting updated', {'id': setting.id})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_store_site_setting(request):
    return update_site_setting(request)


@api_view(['GET'])
def get_site_setting(request):
    setting = SiteSetting.objects.first()
    if not setting:
        return success_response_with_data('Site setting', {})
    return success_response_with_data('Site setting', {
        'email': setting.email,
        'phone': setting.phone,
        'deliveryCharge': {'amount': float(setting.delivery_charge_amount)},
        'serviceFee': {'amount': float(setting.service_fee_amount)},
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_store_site_setting(request):
    return get_site_setting(request)
