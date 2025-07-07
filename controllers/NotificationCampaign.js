import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import {NotificationCampaignModel} from '../models/NotificationCampaign.js';
import { isValidObjectId } from 'mongoose';
import {NotificationEvent} from '../models/NotificationEvent.js';
import {UserModel} from '../models/UserModel.js';
import moment from 'moment-timezone';
export const create = async (req, res) => {
    try {
        const {
            notificationTitle,
            notificationMessage,
            campaignName,
            campaignStartDate,
            campaignStartTime,
            eligibleUser = 'all',
            createdBy,
            status="draft", //draft, scheduled,queued, sent, failed
            events = [] // Default to empty array
        } = req.body;

        // Validate required fields
        if (!notificationTitle || !notificationMessage || !campaignName || 
            !campaignStartDate || !campaignStartTime) {
            return apiResponse.ErrorResponse(res, 'Missing required fields');
        }

        // Validate createdBy is a valid ObjectId if provided
        if (createdBy && !isValidObjectId(createdBy)) {
            return apiResponse.ErrorResponse(res, 'Invalid user ID');
        }

        // Early return if no events provided
        if (!events.length) {
            return apiResponse.ErrorResponse(res, 'At least one event is required');
        }

        // Optimized event data retrieval and processing
        const eventsData = await NotificationEvent.find({ _id: { $in: events } })
            .populate({
                path: 'users',
                populate: {
                    path: 'loggedInDevices'
                }
            })
            .lean(); // Use lean() for faster query

        // Validate all events exist
        if (eventsData.length !== events.length) {
            return apiResponse.ErrorResponse(res, 'Invalid event ID(s)');
        }
      // Combine date and time properly (assuming campaignStartTime is in HH:mm format)
        const localDateTimeString = `${campaignStartDate}T${campaignStartTime}:00`;
        const startDateAndTime = moment.tz(localDateTimeString, req?.timeZone || 'UTC');
        const utcDateTime = startDateAndTime.utc().toDate().toISOString();


        // Process targeted users using flatMap for better performance
        const targetedUserIds = eventsData.flatMap(event => 
            event?.users?.flatMap(user => 
                user?.loggedInDevices?.filter(device => device?.fcmToken)
                    .map(device => ({
                        userId: user?._id,
                        fcmToken: device?.fcmToken,
                        deviceName: device?.deviceName,
                        status: status
                    }))
            )
        );

        // Create new campaign
        const newCampaign = new NotificationCampaignModel({
            ...req.body,
            targetedUsers: targetedUserIds,
            events: events,
            timeZone: req?.timeZone,
            campaignStartDateTime: utcDateTime,
            createdBy: createdBy || req.user?.id
        });

        // Save to database
        const savedCampaign = await newCampaign.save();

        return apiResponse.successResponseWithData(
            res,
            'Notification campaign created successfully',
            savedCampaign
        );

    } catch (err) {
        console.error('Error creating notification campaign:', err);
        
        // Handle specific error types
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(el => el.message);
            return apiResponse.validationErrorWithData(res, 'Validation Error', errors);
        }

        return apiResponse.ErrorResponse(res, 'Server error');
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return apiResponse.notFoundResponse(res, 'Invalid campaign ID');
        }

        const campaign = await NotificationCampaignModel.findById(id).populate({
            path: 'events',
            populate: {
                path: 'users',
                select: '-__v -verification -termsAndCondition -address'
            }
        })  ;

        if (!campaign) {
            return apiResponse.notFoundResponse(res, 'Campaign not found');
        }

        return apiResponse.successResponseWithData(res, 'Campaign retrieved successfully', campaign);
    } catch (err) {
        logger.error('Error getting campaign by ID:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};
export const getAll = async (req, res) => {
    try {
        const { 
            status, 
            upcoming,
            search,          // New search parameter
            page = 1,       // default to page 1
            limit = 10,     // default to 10 items per page
            sortBy = 'campaignStartDateTime',
            sortOrder = 'desc'
        } = req.query;
        
        let query = {};
        
       
        
        // Filter by status if provided
        if (status) {
            query.status = status;
        }
        
        // Filter for upcoming campaigns
        if (upcoming === 'true') {
            query.campaignStartDate = { $gte: new Date() };
        }

        // Search functionality
        if (search) {
            const searchRegex = new RegExp(search, 'i'); // Case-insensitive search
            query.$or = [
                { notificationTitle: searchRegex },
                { notificationMessage: searchRegex },
                { campaignName: searchRegex },
                { campaignDescription: searchRegex }
            ];
        }

        // Convert page and limit to numbers and validate
        const pageNumber = parseInt(page);
        const limitNumber = Math.min(parseInt(limit), 100); // Limit max 100 items
        const skip = (pageNumber - 1) * limitNumber;

        // Validate pagination parameters
        if (isNaN(pageNumber) || pageNumber < 1) {
            return apiResponse.validationError(res, 'Page must be a positive number');
        }
        if (isNaN(limitNumber) || limitNumber < 1) {
            return apiResponse.validationError(res, 'Limit must be a positive number');
        }

        // Sort configuration
        const sortOptions = {};
        sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

        // Get total count for pagination info
        const total = await NotificationCampaignModel.countDocuments(query);

        // Get paginated results
        const campaigns = await NotificationCampaignModel.find(query)
            .populate({
                path: 'events',  // Field to populate
                select: '-__v'  // Exclude version key
            })
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNumber)
            .select('-__v'); // Exclude version key

        // Calculate pagination metadata
        const totalPages = Math.ceil(total / limitNumber);
        const hasNextPage = pageNumber < totalPages;
        const hasPreviousPage = pageNumber > 1;

        return apiResponse.successResponseWithData(res, 'Campaigns retrieved successfully', {
            campaigns,
            pagination: {
                totalItems: total,
                totalPages,
                currentPage: pageNumber,
                itemsPerPage: limitNumber,
                hasNextPage,
                hasPreviousPage,
                ...(search && { searchQuery: search }) // Include search query in response if used
            }
        });

    } catch (err) {
        logger.error('Error getting all campaigns:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!isValidObjectId(id)) {
            return apiResponse.notFoundResponse(res, 'Invalid campaign ID');
        }

        // Prevent changing certain fields
        const restrictedFields = ['createdBy', '_id'];
        restrictedFields.forEach(field => {
            if (updates[field]) {
                delete updates[field];
            }
        });

        // If updating date/time, validate they're in the future
        if (updates.campaignStartDate || updates.campaignStartTime) {
            const campaign = await NotificationCampaignModel.findById(id);
            const startDate = updates.campaignStartDate || campaign.campaignStartDate;
            const startTime = updates.campaignStartTime || campaign.campaignStartTime;
            
            const [hours, minutes] = startTime.split(':');
            const startDateTime = new Date(startDate);
            startDateTime.setHours(hours, minutes);
            
            // if (startDateTime < new Date()) {
            //     return apiResponse.validationError(res, 'Cannot set campaign to start in the past');
            // }
        }
        const campaignStartDate = updates.campaignStartDate;
        const campaignStartTime = updates.campaignStartTime;
        const localDateTimeString = `${campaignStartDate}T${campaignStartTime}:00`;
        const startDateAndTime = moment.tz(localDateTimeString, req?.timeZone || 'UTC');
        const utcDateTime = startDateAndTime.utc().toDate().toISOString();
        updates.campaignStartDateTime = utcDateTime;
        const updatedCampaign = await NotificationCampaignModel.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!updatedCampaign) {
            return apiResponse.notFoundResponse(res, 'Campaign not found');
        }

        return apiResponse.successResponseWithData(res, 'Campaign updated successfully', updatedCampaign);
    } catch (err) {
        logger.error('Error updating campaign:', err);
        
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(el => el.message);
            return apiResponse.validationErrorWithData(res, 'Validation Error', errors);
        }

        return apiResponse.ErrorResponse(res, 'Server error');
    }
};

export const deleteCampaign = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return apiResponse.notFoundResponse(res, 'Invalid campaign ID');
        }

        // Soft delete by changing status
        const deletedCampaign = await NotificationCampaignModel.findByIdAndUpdate(
            id,
            { status: 'cancelled' },
            { new: true }
        );

        if (!deletedCampaign) {
            return apiResponse.notFoundResponse(res, 'Campaign not found');
        }

        return apiResponse.successResponse(res, 'Campaign cancelled successfully');
    } catch (err) {
        logger.error('Error deleting campaign:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};


export const createEvent = async (req, res) => {
    try {
        // {
        //     "eventName":"Spacial offer",
        //     "description":"Spacial offer for next Holiday",
        //     "users":["68184ce80e2e8983ac1b396e", "68184ce80e2e8983ac1b3983"]
        // }
        const { eventName, description, users } = req.body;

        // Validate required fields

        if (!eventName || !description || !users) {
            return apiResponse.validationError(res, 'Missing required fields');
        }

        // Create new event
        const newEvent = new NotificationEvent({
            ...req.body,
            createdBy: req.user?.id
        });

        // Save to database
        const savedEvent = await newEvent.save();

        return apiResponse.successResponseWithData(res, 'Event created successfully', savedEvent);
    } catch (err) {
        logger.error('Error creating event:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};  

export const getAllEvents = async (req, res) => {   
    try {
        const {
            status,
            upcoming,
            search,
            page = 1,
            limit = 10, 
            sortBy = 'createdAt',
            sortOrder = 'asc'
        } = req.query;

        let query = {}; 
        
        if (status) {
            query.status = status;
        }

        if (upcoming === 'true') {
            query.eventDate = { $gte: new Date() };
        } 
        if (search) {
            const searchRegex = new RegExp(search, 'i');
            query.$or = [
                { eventName: searchRegex },
                { description: searchRegex }
            ];
        }   

        // Sort configuration
        const sortOptions = {};
        sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1; 
        const pageNumber = parseInt(page);
        const limitNumber = Math.min(parseInt(limit), 100);
        const skip = (pageNumber - 1) * limitNumber;

        // const events = await NotificationEvent.find(query).populate('user')
        // .sort(sortOptions)
        // .skip(skip)
        // .limit(limitNumber)
        // .select('-__v');
        const events = await NotificationEvent.find(query)
            .populate({
                path: 'users',  // Field to populate
                select: '-__v -verification -termsAndCondition -address -loggedInDevices'  // Exclude version key
            })
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNumber)
            .select('-__v');

        const total = await NotificationEvent.countDocuments(query);

        const totalPages = Math.ceil(total / limitNumber);
        const hasNextPage = pageNumber < totalPages;
        const hasPreviousPage = pageNumber > 1;

        return apiResponse.successResponseWithData(res, 'Events retrieved successfully', {
            events,
            pagination: {
                totalItems: total,
                totalPages,
                currentPage: pageNumber,
                itemsPerPage: limitNumber,
                hasNextPage,
                hasPreviousPage,
                ...(search && { searchQuery: search })
            }
        });
    } catch (err) {
        logger.error('Error getting all events:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};


export const getEventById = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await NotificationEvent.findById(id).populate({
            path: 'users',
            select: '-__v -verification -termsAndCondition -address -role'
        });
        return apiResponse.successResponseWithData(res, 'Event retrieved successfully', event);
    } catch (err) {
        logger.error('Error getting event by ID:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};          

export const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!isValidObjectId(id)) {
            return apiResponse.notFoundResponse(res, 'Invalid event ID');
        }

        const updatedEvent = await NotificationEvent.findByIdAndUpdate(id, updates, { new: true });
        return apiResponse.successResponseWithData(res, 'Event updated successfully', updatedEvent);
    } catch (err) {
        logger.error('Error updating event:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};  

export const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return apiResponse.notFoundResponse(res, 'Invalid event ID');
        }

        const deletedEvent = await NotificationEvent.findByIdAndDelete(id);
        return apiResponse.successResponse(res, 'Event deleted successfully');
    } catch (err) {
        logger.error('Error deleting event:', err);
        return apiResponse.ErrorResponse(res, 'Server error');
    }
};      