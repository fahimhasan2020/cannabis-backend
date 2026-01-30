from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import MetrcAdminMerchantAccount, MetrcVendorMerchantAccount, State
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_setup_metrc(request):
    data = request.data
    acc = MetrcAdminMerchantAccount.objects.create(
        metrc_vendor_api_key=data.get('metrcVendorApiKey', ''),
        state=data.get('state', ''),
        sandbox_url=data.get('sandboxUrl', ''),
    )
    return success_response_with_data('Admin METRC setup', {'id': acc.id})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def vendor_setup_metrc(request):
    data = request.data
    metrc_vendor_id = data.get('metrcVendorId')
    defaults = {
        'metrc_user_api_key': data.get('metrcUserApiKey', ''),
        'license_number': data.get('licenseNumber', ''),
    }
    if metrc_vendor_id:
        defaults['metrc_vendor_id'] = metrc_vendor_id
    acc, _ = MetrcVendorMerchantAccount.objects.update_or_create(user=request.user, defaults=defaults)
    return success_response_with_data('Vendor METRC setup', {'id': acc.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_metrc_merchants(request):
    accs = MetrcAdminMerchantAccount.objects.all()
    return success_response_with_data('METRC merchants', [{'id': a.id, 'state': a.state} for a in accs])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_metrc_merchant(request, id):
    try:
        acc = MetrcAdminMerchantAccount.objects.get(id=id)
    except MetrcAdminMerchantAccount.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('METRC merchant', {'id': acc.id, 'state': acc.state})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_registered_states(request):
    states = MetrcAdminMerchantAccount.objects.values_list('state', flat=True)
    return success_response_with_data('States', list(states))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_vendor_metrc_account(request):
    try:
        acc = MetrcVendorMerchantAccount.objects.get(user=request.user)
    except MetrcVendorMerchantAccount.DoesNotExist:
        return success_response_with_data('METRC account', {})
    return success_response_with_data('METRC account', {'id': acc.id})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_metrc_merchant(request, id):
    try:
        acc = MetrcAdminMerchantAccount.objects.get(id=id)
    except MetrcAdminMerchantAccount.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    acc.metrc_vendor_api_key = data.get('metrcVendorApiKey', acc.metrc_vendor_api_key)
    acc.state = data.get('state', acc.state)
    acc.save()
    return success_response_with_data('Updated', {'id': acc.id})
