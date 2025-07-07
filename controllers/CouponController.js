import { CouponModel } from '../models/CouponModel.js';
import * as apiResponse from '../helpers/apiResponse.js';

export const createCoupon = async (req, res) => {
    try {
        const { couponName, couponCode, discountPercent, effectiveDate, expiredDate } = req.body;
        const coupon = await CouponModel.create({ couponName, couponCode, discountPercent, effectiveDate, expiredDate });
        return apiResponse.successResponseWithData(res, 'Coupon created successfully', coupon);
    } catch (error) {
        return apiResponse.ErrorResponse(res, error);
    }
}

export const getCoupons = async (req, res) => {
    try {
        
        const { pageSize, pageNumber, keyword } = req.query;
        const filter = {};
        if(keyword){
            filter.$or = [
                { couponName: { $regex: keyword, $options: 'i' } },
                { couponCode: { $regex: keyword, $options: 'i' } }
            ]
        }
        const coupons = await CouponModel.find(filter)
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize)
        .sort({ createdAt: -1 });
        return apiResponse.successResponseWithData(res, 'Coupons fetched successfully', coupons);
    } catch (error) {
        return apiResponse.ErrorResponse(res, error);
    }
}   

export const getCouponById = async (req, res) => {
    try {
        const { id } = req.params;
        const coupon = await CouponModel.findById(id);
        if(!coupon){
            return apiResponse.ErrorResponse(res, 'Coupon not found');
        }
        return apiResponse.successResponseWithData(res, 'Coupon fetched successfully', coupon);
    } catch (error) {
        return apiResponse.ErrorResponse(res, error);
    }
}

export const updateCoupon = async (req, res) => {
    try {
        const { id } = req.params;
        const { couponName, couponCode, discountPercent, effectiveDate, expiredDate } = req.body;
        const coupon = await CouponModel.findByIdAndUpdate(id, { couponName, couponCode, discountPercent, effectiveDate, expiredDate }, { new: true });
        if(!coupon){
            return apiResponse.ErrorResponse(res, 'Coupon not found');
        }
        return apiResponse.successResponseWithData(res, 'Coupon updated successfully', coupon);
    } catch (error) {
        return apiResponse.ErrorResponse(res, error);
    }
}   

export const deleteCoupon = async (req, res) => {
    try {
        const { id } = req.params;
        const coupon = await CouponModel.findByIdAndDelete(id);
        if(!coupon){
            return apiResponse.ErrorResponse(res, 'Coupon not found');
        }
        return apiResponse.successResponse(res, 'Coupon deleted successfully');
    } catch (error) {
        return apiResponse.ErrorResponse(res, error);
    }
}       