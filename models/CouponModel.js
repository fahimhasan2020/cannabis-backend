
import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
    couponName: {
        type: String,
        required: true
    },
    couponCode: {
        type: String,
        required: true
    },
    discountPercent: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    effectiveDate: {
        type: Date,
        required: true,
        
    },
    expiredDate: {
        type: Date,
        required: true,
        
    }
});

// Add document-level validation for effectiveDate < expiredDate
couponSchema.pre('validate', function(next) {
    if (this.effectiveDate >= this.expiredDate) {
        this.invalidate('effectiveDate', 'Effective date must be before expired date');
    }
    next();
});

export const CouponModel = mongoose.model('Coupon', couponSchema);      