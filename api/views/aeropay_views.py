from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import AeroPayMerchantAccountSetting, AeroPayUserAccount
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def setup_merchant_account(request):
    data = request.data
    setting, _ = AeroPayMerchantAccountSetting.objects.update_or_create(
        user=request.user,
        defaults={
            'api_key': data.get('apiKey', ''),
            'api_secret': data.get('apiSecret', ''),
            'merchant_id': data.get('merchantId', ''),
        }
    )
    return success_response_with_data('Merchant account setup', {'id': setting.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_merchant_account(request):
    try:
        setting = AeroPayMerchantAccountSetting.objects.get(user=request.user)
    except AeroPayMerchantAccountSetting.DoesNotExist:
        return success_response_with_data('Merchant account', {})
    return success_response_with_data('Merchant account', {'id': setting.id, 'merchantId': setting.merchant_id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_account(request):
    try:
        acc = AeroPayUserAccount.objects.get(user=request.user)
    except AeroPayUserAccount.DoesNotExist:
        return success_response_with_data('User account', {})
    return success_response_with_data('User account', {'id': acc.id})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_or_assign_user(request):
    data = request.data
    acc, _ = AeroPayUserAccount.objects.update_or_create(
        user=request.user,
        defaults={'aeropay_user_id': data.get('userId', '')}
    )
    return success_response_with_data('User account', {'id': acc.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def bank_aggregator_credential(request):
    return success_response_with_data('Credentials', {})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def link_account_from_aggregator(request):
    return success_response_with_data('Account linked', {})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def confirm_user(request):
    return success_response_with_data('User confirmed', {})


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def unverify_user(request):
    try:
        AeroPayUserAccount.objects.get(user=request.user).delete()
    except AeroPayUserAccount.DoesNotExist:
        pass
    return success_response_with_data('User unverified', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def is_vendor_aeropay_exist(request, id):
    exists = AeroPayMerchantAccountSetting.objects.filter(user_id=id).exists()
    return success_response_with_data('Check', {'exists': exists})
