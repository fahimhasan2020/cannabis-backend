from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Address
from ..serializers import AddressSerializer
from ..utils import success_response_with_data, error_response, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_address(request):
    data = request.data
    google = data.get('google', {})
    name = data.get('name')
    if not name:
        count = Address.objects.filter(user=request.user).count()
        name = f'Address {count + 1}'
    elif Address.objects.filter(user=request.user, name=name).exists():
        return error_response('Address name is already exist!')

    if data.get('defaultAddress'):
        Address.objects.filter(user=request.user).update(default_address=False)

    addr = Address.objects.create(
        user=request.user,
        street_number=data.get('streetNumber', ''),
        state=data.get('state', ''),
        county=data.get('county', ''),
        description=data.get('description', ''),
        apartment=data.get('apartment', ''),
        radius=data.get('radius', ''),
        default_address=data.get('defaultAddress', False),
        latitude=google.get('latitude', ''),
        longitude=google.get('longitude', ''),
        latitude_delta=google.get('latitudeDelta', ''),
        longitude_delta=google.get('longitudeDelta', ''),
        name=name,
        phone=data.get('phone', ''),
    )
    return success_response_with_data('Address Added Successfully', AddressSerializer(addr).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_address(request):
    addrs = Address.objects.filter(user=request.user)
    return success_response_with_data('Get Address Successfully', AddressSerializer(addrs, many=True).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_address(request, id):
    try:
        addr = Address.objects.get(id=id, user=request.user)
    except Address.DoesNotExist:
        return not_found_response('Address is not found!')

    data = request.data
    if data.get('defaultAddress'):
        Address.objects.filter(user=request.user).update(default_address=False)

    google = data.get('google', {})
    addr.street_number = data.get('streetNumber', addr.street_number)
    addr.state = data.get('state', addr.state)
    addr.description = data.get('description', addr.description)
    addr.county = data.get('county', addr.county)
    addr.default_address = data.get('defaultAddress', addr.default_address)
    addr.apartment = data.get('apartment', addr.apartment)
    addr.radius = data.get('radius', addr.radius)
    addr.latitude = google.get('latitude', addr.latitude)
    addr.longitude = google.get('longitude', addr.longitude)
    addr.name = data.get('name', addr.name)
    addr.phone = data.get('phone', addr.phone)
    addr.save()
    return success_response_with_data('Address Update Successfully', AddressSerializer(addr).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_address(request, id):
    try:
        addr = Address.objects.get(id=id, user=request.user)
        addr.delete()
    except Address.DoesNotExist:
        return not_found_response('Address is not found!')
    return success_response_with_data('Address Delete Successfully', None)
