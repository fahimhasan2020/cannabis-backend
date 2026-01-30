from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Role
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_role(request):
    data = request.data
    role = Role.objects.create(
        name=data.get('name', ''),
        vendor=request.user,
        permission=data.get('permission', []),
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Role added', {'id': role.id})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_role(request, id):
    try:
        role = Role.objects.get(id=id)
    except Role.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    role.name = data.get('name', role.name)
    role.permission = data.get('permission', role.permission)
    role.status = data.get('status', role.status)
    role.save()
    return success_response_with_data('Updated', {'id': role.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_roles(request):
    roles = Role.objects.filter(vendor=request.user)
    return success_response_with_data('Roles', [{'id': r.id, 'name': r.name, 'permission': r.permission} for r in roles])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_role_by_id(request, id):
    try:
        role = Role.objects.get(id=id)
    except Role.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Role', {'id': role.id, 'name': role.name, 'permission': role.permission})


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_role(request, id):
    try:
        Role.objects.get(id=id).delete()
    except Role.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)
