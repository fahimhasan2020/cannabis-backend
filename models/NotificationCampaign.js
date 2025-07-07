import { Schema, model } from 'mongoose';

const NotificationCampaignSchema = new Schema({
  notificationImage: {
    type: String,
    default: ""
  },
  notificationTitle: {
    type: String,
    required: [true, 'Notification title is required'],
    trim: true
  },
  notificationMessage: {
    type: String,
    required: [true, 'Notification message is required'],
    trim: true
  },
  backgroundColor: {
    type: String,
    default: "#FFFFFF", // Default white background
    validate: {
      validator: function(v) {
        return /^#([0-9a-f]{3}){1,2}$/i.test(v);
      },
      message: props => `${props.value} is not a valid hex color code!`
    }
  },
  textColor: {
    type: String,
    default: "#000000", // Default black text
    validate: {
      validator: function(v) {
        return /^#([0-9a-f]{3}){1,2}$/i.test(v);
      },
      message: props => `${props.value} is not a valid hex color code!`
    }
  },
  actionUrl: {
    type: String,
    // default: "",
    // validate: {
    //   validator: function(v) {
    //     return v;
    //   },
    //   message: props => `${props.value} is not a valid URL!`
    // }
  },
  campaignName: {
    type: String,
    required: [true, 'Campaign name is required'],
    trim: true,
    index: true
  },
  campaignDescription: {
    type: String,
    default: "",
    trim: true
  },
  eligibleUser: {
    type: String,
    enum: ['all', 'specific', 'segment'],
    default: 'all',
    required: true
  },
  campaignStartDate: {
    type: Date,
    required: [true, 'Campaign start date is required'],
    // validate: {
    //   validator: function(v) {
    //     return v >= new Date();
    //   },
    //   message: props => `Start date ${props.value} must be in the future!`
    // }
  },
  timeZone: {
    type: String,
    default: 'UTC'
  },
  campaignStartTime: {
    type: String,
    required: [true, 'Campaign start time is required'],
    validate: {
      validator: function(v) {
        return /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: props => `${props.value} is not a valid time format (HH:MM)!`
    }
  },
  campaignStartDateTime:{
    type:String
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'active', 'completed', 'cancelled', 'failed','queued'],
    default: 'draft',
    index: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  events: {
    type: [Schema.Types.ObjectId],
    ref: 'NotificationEvent',
    required: true
  },
  targetedUsers: {
    type: [Object],
    schema: {
      userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
      fcmToken: {
        type: String,
      },
      deviceName: {
        type: String,
      },
      status: {
        type: String,
      },
      deliveredTime: {
        type: Date,
      },
      error: {
        type: String,
      } 
    },

  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound index for campaign scheduling
NotificationCampaignSchema.index({ 
  campaignStartDate: 1, 
  campaignStartTime: 1 
});

// Virtual for combined start datetime
NotificationCampaignSchema.virtual('startDateTime').get(function() {
  const [hours, minutes] = this.campaignStartTime.split(':');
  const date = new Date(this.campaignStartDate);
  date.setHours(hours, minutes);
  return date;
});

// NotificationCampaignSchema.pre('save', function(next) {
//   if (this.campaignStartDate && this.campaignStartTime) {
//     const [hours, minutes] = this.campaignStartTime.split(':').map(Number);
//     this.campaignStartDateTime = new Date(this.campaignStartDate);
//     this.campaignStartDateTime.setHours(hours, minutes, 0, 0);
//   }
//   next();
// });

const NotificationCampaignModel = model('NotificationCampaign', NotificationCampaignSchema);

export {NotificationCampaignModel};