from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import PaymentProcessing, PaymentMethod
from ..utils import success_response_with_data


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def transaction_history(request):
    txns = PaymentProcessing.objects.all().order_by('-created_at')
    return success_response_with_data('Transactions', [{'id': t.id, 'amount': t.amount, 'status': t.status} for t in txns])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def vendor_transaction_history(request):
    txns = PaymentProcessing.objects.filter(vendor=request.user).order_by('-created_at')
    return success_response_with_data('Vendor transactions', [{'id': t.id, 'amount': t.amount, 'status': t.status} for t in txns])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def transaction_details(request, id):
    try:
        txn = PaymentProcessing.objects.get(id=id)
    except PaymentProcessing.DoesNotExist:
        return Response({'error': True, 'message': 'Not found'}, status=404)
    return success_response_with_data('Transaction details', {'id': txn.id, 'amount': txn.amount, 'status': txn.status})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_payment_method(request):
    data = request.data
    pm = PaymentMethod.objects.create(
        user=request.user,
        name=data.get('name', ''),
        account_number=data.get('accountNumber', ''),
    )
    return success_response_with_data('Payment method added', {'id': pm.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_payment_methods(request):
    pms = PaymentMethod.objects.filter(user=request.user)
    return success_response_with_data('Payment methods', [{'id': p.id, 'name': p.name} for p in pms])


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_payment_method(request, id):
    try:
        pm = PaymentMethod.objects.get(id=id, user=request.user)
        pm.name = request.data.get('name', pm.name)
        pm.account_number = request.data.get('accountNumber', pm.account_number)
        pm.save()
    except PaymentMethod.DoesNotExist:
        return Response({'error': True, 'message': 'Not found'}, status=404)
    return success_response_with_data('Updated', {'id': pm.id})


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_payment_method(request, id):
    try:
        PaymentMethod.objects.get(id=id, user=request.user).delete()
    except PaymentMethod.DoesNotExist:
        return Response({'error': True, 'message': 'Not found'}, status=404)
    return success_response_with_data('Deleted', None)
