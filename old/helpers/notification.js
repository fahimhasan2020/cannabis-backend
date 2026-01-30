import { sendSystemGeneratedPushNotification } from './pushNotification.js';
import { UserModel } from '../models/UserModel.js';
import { OrderModel } from '../models/OrderModel.js';
export const sendOrderNotification = async (order, type) => {
	const data = {
		orderId: order?._id,
		totalPrice: order?.totalAmount,
		status: order?.status,
		type: 'order'
	};

	if (type === 'order_placed') {
		// Send push notification to vendor
		const vendorUser = await UserModel.findOne({ _id: order?.vendor?.vendorId });

		if (vendorUser?.loggedInDevices?.length) {
			const customerName = order?.customer?.fullName || 'a customer';
			const orderTotal = order?.totalAmount ? `${order.totalAmount} USD` : 'a new order';
			const orderNumber = order?._id ? `#${order._id}` : 'your store';

			const notificationTitle = `🛍 New Order Received!`;
			const notificationBody = `${customerName} placed ${orderTotal} order ${orderNumber}. Tap to process.`;

			for (const device of vendorUser.loggedInDevices) {
				if (device?.fcmToken) {
					await sendSystemGeneratedPushNotification(device.fcmToken, notificationTitle, notificationBody, data);
				}
			}
		}
	}
	if (type === 'assign_driver') {
		const orderInfo = await OrderModel.findOne({ _id: order });
		data.orderId = orderInfo?._id;
		data.totalPrice = orderInfo?.totalAmount;
		data.status = orderInfo?.status;
		// Send push notification to driver
		const driverUser = await UserModel.findOne({ _id: orderInfo?.driver?.driverId });

		if (driverUser?.loggedInDevices?.length) {
			const vendorName = orderInfo?.vendor?.businessName || 'a vendor';
			const orderNumber = orderInfo?._id || '';

			const notificationTitle = `📦 New Delivery Assignment`;
			const notificationBody = `You've been assigned order #${orderNumber} from ${vendorName}. Tap to view details.`;

			for (const device of driverUser?.loggedInDevices) {
				if (device?.fcmToken) {
					await sendSystemGeneratedPushNotification(device?.fcmToken, notificationTitle, notificationBody, data);
				}
			}
		}
		// Send push notification to customer
		// const customerUser = await UserModel.findOne({ _id: orderInfo?.customer?.customerId });

		// if (customerUser?.loggedInDevices?.length) {
		// 	const vendorName = orderInfo?.vendor?.businessName || 'our partner';
		// 	const orderNumber = orderInfo?._id ? `#${orderInfo._id}` : 'your order';
		// 	const deliveryType = orderInfo?.orderType === 'delivery' ? 'delivery' : 'pickup';

		// 	const notificationTitle = `✨ Your Order Is On The Way!`;
		// 	const notificationBody =
		// 		deliveryType === 'delivery'
		// 			? `🚀 Get ready! ${vendorName} is preparing ${orderNumber} for fast ${deliveryType}.`
		// 			: `🛍️ ${orderNumber} is ready for ${deliveryType} at ${vendorName}. See you soon!`;
		// 	for (const device of customerUser?.loggedInDevices) {
		// 		if (device?.fcmToken) {
		// 			await sendSystemGeneratedPushNotification(device.fcmToken, notificationTitle, notificationBody, data);
		// 		}
		// 	}
		// }
	}
	if (type === 'ready_for_pickup') {
		const orderInfo = await OrderModel.findOne({ _id: order });
		data.orderId = orderInfo?._id;
		data.totalPrice = orderInfo?.totalAmount;
		data.status = orderInfo?.status;
		// Send push notification to driver
		const driverUser = await UserModel.findOne({ _id: orderInfo?.driver?.driverId });

		if (driverUser?.loggedInDevices?.length) {
			const vendorName = orderInfo?.vendor?.businessName || 'a vendor';
			const orderNumber = orderInfo?._id || '';

			const notificationTitle = `📦 New Delivery Assignment`;
			const notificationBody = `You've been assigned order #${orderNumber} from ${vendorName}. Tap to view details.`;

			for (const device of driverUser?.loggedInDevices) {
				if (device?.fcmToken) {
					await sendSystemGeneratedPushNotification(device?.fcmToken, notificationTitle, notificationBody, data);
				}
			}
		}
	}
	if (type === 'confirmed') {
		const orderInfo = await OrderModel.findOne({ _id: order });
		data.orderId = orderInfo?._id;
		data.totalPrice = orderInfo?.totalAmount;
		data.status = orderInfo?.status;
		// Send push notification to customer
		const customerUser = await UserModel.findOne({ _id: orderInfo?.customer?.customerId });
		if (customerUser?.loggedInDevices?.length) {
			const notificationTitle = `🎉 Order Confirmed!`;
			const notificationBody = `Your order ${orderInfo?._id ? `#${orderInfo._id}` : 'your order'} has been confirmed.`;

			for (let device of customerUser?.loggedInDevices) {
				if (device?.fcmToken) {
					await sendSystemGeneratedPushNotification(device?.fcmToken, notificationTitle, notificationBody, data);
				}
			}
		}
	}
	if (type === 'processing') {
		const orderInfo = await OrderModel.findOne({ _id: order });
		data.orderId = orderInfo?._id;
		data.totalPrice = orderInfo?.totalAmount;
		data.status = orderInfo?.status;
		// Send push notification to customer
		const customerUser = await UserModel.findOne({ _id: orderInfo?.customer?.customerId });
		if (customerUser?.loggedInDevices?.length) {
			const notificationTitle = `🎉 Order Processing!`;
			const notificationBody = `Your order ${orderInfo?._id ? `#${orderInfo._id}` : 'your order'} is being processed.`;
			console.log({ notificationTitle, notificationBody });
			for (let device of customerUser?.loggedInDevices) {
				if (device?.fcmToken) {
					await sendSystemGeneratedPushNotification(device?.fcmToken, notificationTitle, notificationBody, data);
				}
			}
		}
	}
	if (type === 'accept') {
		//Send push notification to customer
		const customerUser = await UserModel.findOne({ _id: order?.customer?.customerId });
		for (let device of customerUser?.loggedInDevices) {
			if (device?.fcmToken) {
				sendSystemGeneratedPushNotification(
					device?.fcmToken,
					'Order Accepted',
					`Your order has been accepted by ${order?.vendor?.businessName}`,
					data
				);
			}
		}
	}
	if (type === 'pickup') {
		//Send push notification to vendor
		const customerUser = await UserModel.findOne({ _id: order?.customer?.customerId });
		for (let device of customerUser?.loggedInDevices) {
			if (device?.fcmToken) {
				sendSystemGeneratedPushNotification(device?.fcmToken, 'Order En Route', `Your order is on the way, Get ready!`, data);
			}
		}
	}
	if (type === 'delivered') {
		//Send push notification to vendor
		const customerUser = await UserModel.findOne({ _id: order?.customer?.customerId });
		for (let device of customerUser?.loggedInDevices) {
			if (device?.fcmToken) {
				sendSystemGeneratedPushNotification(
					device?.fcmToken,
					'Order is delivered',
					'Your order has been delivered! We hope you enjoy your purchase.',
					data
				);
			}
		}
	}
	if (type === 'completed') {
		//Send push notification to vendor
		const customerUser = await UserModel.findOne({ _id: order?.customer?.customerId });
		for (let device of customerUser?.loggedInDevices) {
			if (device?.fcmToken) {
				sendSystemGeneratedPushNotification(
					device?.fcmToken,
					'Order is Completed',
					'Your order is now complete. Thank you for shopping with us!',
					data
				);
			}
		}
	}
};
