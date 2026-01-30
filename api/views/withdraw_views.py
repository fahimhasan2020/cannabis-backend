from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Withdraw
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def withdraw_request(request):
    data = request.data
    w = Withdraw.objects.create(
        user=request.user,
        withdraw_amount=data.get('withdrawAmount', 0),
        payment_method=data.get('paymentMethod', {}),
    )
    return success_response_with_data('Withdraw request submitted', {'id': w.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def withdraw_history(request):
    withdraws = Withdraw.objects.filter(user=request.user)
    return success_response_with_data('Withdraw history', [{'id': w.id, 'amount': float(w.withdraw_amount), 'status': w.status} for w in withdraws])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def withdraw_request_list(request):
    withdraws = Withdraw.objects.all()
    return success_response_with_data('Withdraw requests', [{'id': w.id, 'amount': float(w.withdraw_amount), 'status': w.status} for w in withdraws])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def withdraw_details(request, id):
    try:
        w = Withdraw.objects.get(id=id)
    except Withdraw.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Details', {'id': w.id, 'amount': float(w.withdraw_amount), 'status': w.status})
