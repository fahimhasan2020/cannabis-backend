from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Permission
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_permission(request):
    data = request.data
    perm = Permission.objects.create(
        name=data.get('name', ''),
        feature=data.get('feature', []),
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Permission added', {'id': perm.id})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_permission(request, id):
    try:
        perm = Permission.objects.get(id=id)
    except Permission.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    perm.name = data.get('name', perm.name)
    perm.feature = data.get('feature', perm.feature)
    perm.status = data.get('status', perm.status)
    perm.save()
    return success_response_with_data('Updated', {'id': perm.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_active_permissions(request):
    perms = Permission.objects.filter(status='active')
    return success_response_with_data('Active permissions', [{'id': p.id, 'name': p.name, 'feature': p.feature} for p in perms])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_permissions(request):
    perms = Permission.objects.all()
    return success_response_with_data('Permissions', [{'id': p.id, 'name': p.name, 'feature': p.feature} for p in perms])


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_permission(request, id):
    try:
        Permission.objects.get(id=id).delete()
    except Permission.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)
