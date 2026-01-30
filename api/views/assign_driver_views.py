from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import AssignDriver, Order
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def assign_driver(request):
    data = request.data
    assign = AssignDriver.objects.create(
        vendor=request.user,
        order_id=data.get('orderId', ''),
        driver_id=data.get('driverId'),
        status='pending',
    )
    return success_response_with_data('Driver assigned', {'id': assign.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_new_order_by_driver(request):
    assigns = AssignDriver.objects.filter(driver=request.user, status='pending')
    return success_response_with_data('New orders', [{'id': a.id, 'orderId': a.order_id} for a in assigns])


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def accept_or_cancel_order_req(request, assignId):
    try:
        assign = AssignDriver.objects.get(id=assignId, driver=request.user)
        action = request.data.get('action', 'accept')
        assign.status = 'accept' if action == 'accept' else 'cancelled'
        assign.save()
    except AssignDriver.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Updated', {'status': assign.status})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def pickup_or_cancel_order_req(request, assignId):
    try:
        assign = AssignDriver.objects.get(id=assignId, driver=request.user)
        action = request.data.get('action', 'pickup')
        assign.status = 'pickup' if action == 'pickup' else 'cancelled'
        assign.save()
    except AssignDriver.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Updated', {'status': assign.status})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def deliver_or_cancel_order(request, assignId):
    try:
        assign = AssignDriver.objects.get(id=assignId, driver=request.user)
        action = request.data.get('action', 'delivered')
        assign.status = 'delivered' if action == 'delivered' else 'cancelled'
        assign.save()
    except AssignDriver.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Updated', {'status': assign.status})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def delivery_history(request):
    assigns = AssignDriver.objects.filter(driver=request.user)
    return success_response_with_data('Delivery history', [{'id': a.id, 'orderId': a.order_id, 'status': a.status} for a in assigns])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def delivery_details(request, assignId):
    try:
        assign = AssignDriver.objects.get(id=assignId, driver=request.user)
    except AssignDriver.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Details', {'id': assign.id, 'orderId': assign.order_id, 'status': assign.status})
