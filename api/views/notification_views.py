from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import NotificationCampaign, NotificationEvent
from ..serializers import NotificationCampaignSerializer, NotificationEventSerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_campaign(request):
    data = request.data
    from django.utils import timezone
    campaign = NotificationCampaign.objects.create(
        notification_title=data.get('notificationTitle', ''),
        notification_message=data.get('notificationMessage', ''),
        campaign_name=data.get('campaignName', ''),
        campaign_start_date=data.get('campaignStartDate', timezone.now().date()),
        campaign_start_time=data.get('campaignStartTime', '12:00'),
        created_by=request.user,
    )
    return success_response_with_data('Campaign created', NotificationCampaignSerializer(campaign).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_campaigns(request):
    campaigns = NotificationCampaign.objects.all()
    return success_response_with_data('Campaigns', NotificationCampaignSerializer(campaigns, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_campaign_by_id(request, id):
    try:
        campaign = NotificationCampaign.objects.get(id=id)
    except NotificationCampaign.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Campaign', NotificationCampaignSerializer(campaign).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_campaign(request, id):
    try:
        campaign = NotificationCampaign.objects.get(id=id)
    except NotificationCampaign.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    campaign.notification_title = data.get('notificationTitle', campaign.notification_title)
    campaign.notification_message = data.get('notificationMessage', campaign.notification_message)
    campaign.campaign_name = data.get('campaignName', campaign.campaign_name)
    campaign.status = data.get('status', campaign.status)
    campaign.save()
    return success_response_with_data('Updated', NotificationCampaignSerializer(campaign).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_campaign(request, id):
    try:
        NotificationCampaign.objects.get(id=id).delete()
    except NotificationCampaign.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_event(request):
    data = request.data
    event = NotificationEvent.objects.create(
        event_name=data.get('eventName', ''),
        description=data.get('description', ''),
        users=data.get('users', []),
        created_by=request.user,
    )
    return success_response_with_data('Event created', NotificationEventSerializer(event).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_events(request):
    events = NotificationEvent.objects.all()
    return success_response_with_data('Events', NotificationEventSerializer(events, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_event_by_id(request, id):
    try:
        event = NotificationEvent.objects.get(id=id)
    except NotificationEvent.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Event', NotificationEventSerializer(event).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_event(request, id):
    try:
        event = NotificationEvent.objects.get(id=id)
    except NotificationEvent.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    event.event_name = data.get('eventName', event.event_name)
    event.description = data.get('description', event.description)
    event.users = data.get('users', event.users)
    event.save()
    return success_response_with_data('Updated', NotificationEventSerializer(event).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_event(request, id):
    try:
        NotificationEvent.objects.get(id=id).delete()
    except NotificationEvent.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)
