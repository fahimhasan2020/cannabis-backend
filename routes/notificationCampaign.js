import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {create, getAll, getById, update, deleteCampaign, createEvent, getAllEvents, getEventById, updateEvent, deleteEvent} from '../controllers/NotificationCampaign.js'
const notificationCampaign = express.Router();
notificationCampaign.post('/create', authenticate([allowedRoles.Admin]), create)
notificationCampaign.get('/', authenticate([allowedRoles.Admin]), getAll);
notificationCampaign.get('/:id', authenticate([allowedRoles.Admin]), getById);
notificationCampaign.put('/:id', authenticate([allowedRoles.Admin]), update);
notificationCampaign.delete('/:id', authenticate([allowedRoles.Admin]), deleteCampaign);
//event route
notificationCampaign.post('/event/create', authenticate([allowedRoles.Admin]), createEvent);
notificationCampaign.get('/event/all', authenticate([allowedRoles.Admin]), getAllEvents);
notificationCampaign.get('/event/:id', authenticate([allowedRoles.Admin]), getEventById);
notificationCampaign.put('/event/:id', authenticate([allowedRoles.Admin]), updateEvent);
notificationCampaign.delete('/event/:id', authenticate([allowedRoles.Admin]), deleteEvent); 
export { notificationCampaign };
