from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import User, Address
from ..serializers import UserSerializer
from ..utils import success_response_with_data, error_response, not_found_response


def _user_to_dict(user):
    return {
        'id': user.id,
        'email': user.email,
        'fullName': user.full_name,
        'phone': user.phone,
        'performingRole': user.performing_role,
        'status': user.status,
        'businessName': user.business_name,
        'storeType': user.store_type,
        'address': {'streetNumber': user.street_number, 'state': user.address_state} if user.street_number else None,
    }


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def vendor_me(request):
    return success_response_with_data('Vendor profile', _user_to_dict(request.user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def customer_me(request):
    return success_response_with_data('Customer profile', _user_to_dict(request.user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def driver_me(request):
    return success_response_with_data('Driver profile', _user_to_dict(request.user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_me(request):
    return success_response_with_data('Admin profile', _user_to_dict(request.user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def customer_list(request):
    users = User.objects.filter(performing_role='customer')
    return success_response_with_data('Customer list', [_user_to_dict(u) for u in users])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def vendor_list(request):
    users = User.objects.filter(performing_role__in=['cannabis', 'accessories', 'seeds', 'brand', 'smoke'])
    return success_response_with_data('Vendor list', [_user_to_dict(u) for u in users])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def driver_list(request):
    users = User.objects.filter(performing_role='driver')
    return success_response_with_data('Driver list', [_user_to_dict(u) for u in users])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_details(request, id):
    try:
        user = User.objects.get(id=id)
    except User.DoesNotExist:
        return not_found_response('User not found')
    return success_response_with_data('User details', _user_to_dict(user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def store_details(request, id):
    try:
        user = User.objects.get(id=id, performing_role__in=['cannabis', 'accessories', 'seeds'])
    except User.DoesNotExist:
        return not_found_response('Store not found')
    return success_response_with_data('Store details', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_customer_status(request, id):
    status = request.data.get('status')
    if not status:
        return error_response('Status required')
    try:
        user = User.objects.get(id=id, performing_role='customer')
        user.status = status
        user.save()
    except User.DoesNotExist:
        return not_found_response('Customer not found')
    return success_response_with_data('Status updated', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_vendor_status(request, id):
    status = request.data.get('status')
    if not status:
        return error_response('Status required')
    try:
        user = User.objects.get(id=id, performing_role__in=['cannabis', 'accessories', 'seeds'])
        user.status = status
        user.save()
    except User.DoesNotExist:
        return not_found_response('Vendor not found')
    return success_response_with_data('Status updated', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_driver_status(request, id):
    status = request.data.get('status')
    if not status:
        return error_response('Status required')
    try:
        user = User.objects.get(id=id, performing_role='driver')
        user.status = status
        user.save()
    except User.DoesNotExist:
        return not_found_response('Driver not found')
    return success_response_with_data('Status updated', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def customer_edit_profile(request, id):
    if request.user.id != id and request.user.performing_role != 'admin':
        return error_response('Unauthorized', 401)
    try:
        user = User.objects.get(id=id)
    except User.DoesNotExist:
        return not_found_response('User not found')
    data = request.data
    user.full_name = data.get('fullName', user.full_name)
    user.phone = data.get('phone', user.phone)
    if data.get('address'):
        addr = data['address']
        user.street_number = addr.get('streetNumber', '')
        user.address_state = addr.get('state', '')
        user.latitude = addr.get('google', {}).get('latitude', '')
        user.longitude = addr.get('google', {}).get('longitude', '')
    user.save()
    return success_response_with_data('Profile updated', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def vendor_edit_profile(request, id):
    try:
        user = User.objects.get(id=id)
    except User.DoesNotExist:
        return not_found_response('User not found')
    data = request.data
    user.full_name = data.get('fullName', user.full_name)
    user.business_name = data.get('businessName', user.business_name)
    user.phone = data.get('phone', user.phone)
    user.save()
    return success_response_with_data('Profile updated', _user_to_dict(user))


def brand_edit_profile(request, id):
    return vendor_edit_profile(request, id)


def accessories_edit_profile(request, id):
    return vendor_edit_profile(request, id)


def smoke_edit_profile(request, id):
    return vendor_edit_profile(request, id)


def seed_edit_profile(request, id):
    return vendor_edit_profile(request, id)


def cannabis_edit_profile(request, id):
    return vendor_edit_profile(request, id)


def driver_edit_profile(request, id):
    return vendor_edit_profile(request, id)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def active_cannabis_store_list(request):
    stores = User.objects.filter(performing_role='cannabis', status__in=['active', 'approved'])
    return success_response_with_data('Stores', [_user_to_dict(u) for u in stores])


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def active_accessories_store_list(request):
    stores = User.objects.filter(performing_role='accessories', status__in=['active', 'approved'])
    return success_response_with_data('Stores', [_user_to_dict(u) for u in stores])


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def active_seed_store_list(request):
    stores = User.objects.filter(performing_role='seeds', status__in=['active', 'approved'])
    return success_response_with_data('Stores', [_user_to_dict(u) for u in stores])


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def change_driver_status(request):
    status = request.data.get('driverStatus')
    if status:
        request.user.driver_status = status
        request.user.save()
    return success_response_with_data('Driver status updated', _user_to_dict(request.user))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_driver_by_vendor(request):
    drivers = User.objects.filter(performing_role='driver', vendor=request.user)
    return success_response_with_data('Drivers', [_user_to_dict(u) for u in drivers])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def freelancer_driver_list(request):
    drivers = User.objects.filter(performing_role='driver', vendor__isnull=True)
    return success_response_with_data('Freelance drivers', [_user_to_dict(u) for u in drivers])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_available_driver_by_vendor(request):
    drivers = User.objects.filter(performing_role='driver', vendor=request.user, driver_status='active')
    return success_response_with_data('Available drivers', [_user_to_dict(u) for u in drivers])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def driver_details(request, id):
    try:
        user = User.objects.get(id=id, performing_role='driver')
    except User.DoesNotExist:
        return not_found_response('Driver not found')
    return success_response_with_data('Driver details', _user_to_dict(user))


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_vendor_user(request):
    from ..models import VendorUser, Role
    data = request.data
    vendor_id = data.get('vendorId', request.user.id)
    vendor = User.objects.get(id=vendor_id)
    role = Role.objects.filter(vendor=vendor).first()
    if not role:
        role = Role.objects.create(name='Staff', vendor=vendor, permission=[])
    vu = VendorUser.objects.create(
        vendor=vendor,
        sub_role=role,
        first_name=data.get('firstName', ''),
        last_name=data.get('lastName', ''),
        email=data.get('email', ''),
    )
    vu.set_password(data.get('password', 'password123'))
    vu.save()
    return success_response_with_data('Vendor user added', {'id': vu.id})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_user(request):
    data = request.data
    user = User.objects.create(
        full_name=data.get('fullName', ''),
        email=data.get('email', ''),
        performing_role=data.get('performingRole', 'customer'),
        role=[data.get('performingRole', 'customer')],
        status='active',
    )
    user.set_password(data.get('password', 'password123'))
    user.save()
    return success_response_with_data('User added', _user_to_dict(user))


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_driver_from_vendor(request):
    data = request.data
    user = User.objects.create(
        full_name=data.get('fullName', ''),
        email=data.get('email', ''),
        phone=data.get('phone', ''),
        performing_role='driver',
        role=['driver'],
        status='active',
        vendor=request.user,
    )
    user.set_password(data.get('password', 'password123'))
    user.save()
    return success_response_with_data('Driver added', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def in_house_driver_profile_update(request, id):
    try:
        user = User.objects.get(id=id, vendor=request.user, performing_role='driver')
    except User.DoesNotExist:
        return not_found_response('Driver not found')
    data = request.data
    user.full_name = data.get('fullName', user.full_name)
    user.phone = data.get('phone', user.phone)
    user.save()
    return success_response_with_data('Driver updated', _user_to_dict(user))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def driver_edit_profile_second_step(request, id):
    return in_house_driver_profile_update(request, id)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_vendor_by_shop_category_label(request):
    label = request.query_params.get('label')
    users = User.objects.filter(performing_role__in=['cannabis', 'accessories', 'seeds']).filter(status__in=['active', 'approved'])
    return success_response_with_data('Vendors', [_user_to_dict(u) for u in users[:50]])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def search_nearby_vendors(request):
    return active_cannabis_store_list(request)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_customer(request):
    request.user.status = 'deleted'
    request.user.save()
    return success_response_with_data('Account deleted', None)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_driver(request):
    request.user.status = 'inactive'
    request.user.save()
    return success_response_with_data('Account deleted', None)
