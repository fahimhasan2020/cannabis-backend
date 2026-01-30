# Health
from .health import health_check

# Auth
from .auth_views import (
    register, vendor_register, login, logout, verify_token, verify_otp,
    forgot_password, reset_password, change_password, update_step,
    update_terms_and_condition, resend_otp, resend_link, CustomTokenObtainPairView
)

# Address
from .address_views import add_address, get_user_address, update_address, delete_address

# Category
from .category_views import (
    add_category, update_category, delete_category, get_all_category,
    get_active_category_by_category_id, get_active_category, category_details,
    get_active_category_by_shop_category_id
)

# Shop Category
from .shop_category_views import (
    add_shop_category, update_shop_category, delete_shop_category,
    get_shop_category, get_active_shop_category, shop_category_details
)

# Shop Sub Category
from .shop_sub_category_views import (
    add_shop_sub_category, update_shop_sub_category, delete_shop_sub_category,
    get_all_shop_sub_category, get_active_shop_sub_category,
    get_active_shop_sub_category_by_label, shop_sub_category_details
)

# User
from .user_views import (
    vendor_me, customer_me, driver_me, admin_me, customer_list, vendor_list,
    driver_list, user_details, store_details, update_customer_status,
    update_vendor_status, update_driver_status, customer_edit_profile,
    vendor_edit_profile, active_cannabis_store_list, active_accessories_store_list,
    active_seed_store_list, change_driver_status, get_all_driver_by_vendor,
    freelancer_driver_list, get_available_driver_by_vendor, driver_details,
    add_vendor_user, add_user, add_driver_from_vendor,
    in_house_driver_profile_update, driver_edit_profile_second_step,
    get_vendor_by_shop_category_label, search_nearby_vendors,
    delete_customer, delete_driver
)

# Product
from .product_views import (
    add_cannabis_product, update_cannabis_product, get_cannabis_products,
    delete_cannabis_product, cannabis_product_details,
    add_accessories_product, update_accessories_product, get_accessories_products,
    delete_accessories_product, add_seed_product, update_seed_product,
    get_seed_products, delete_seed_product, product_details,
    get_temp_metrc_products, cannabis_filter_products, accessories_filter_products,
    seed_filter_products, store_wise_product_list, filter_wise_product_list,
    shop_category_wise_product_list, shop_category_category_wise_product_list,
    get_brand_list
)

# Order
from .order_views import (
    order_placement, order_history, order_details, all_orders,
    vendor_wise_order_list, update_order_status, cancel_order,
    order_details_for_admin, verify_customer_id_by_driver, capture_payment,
    swap_product, remove_order_product, customer_signature_upload
)

# Assign Driver
from .assign_driver_views import (
    assign_driver, get_new_order_by_driver, accept_or_cancel_order_req,
    pickup_or_cancel_order_req, deliver_or_cancel_order,
    delivery_history, delivery_details
)

# Payment
from .payment_views import (
    transaction_history, vendor_transaction_history, transaction_details,
    add_payment_method, get_payment_methods, update_payment_method, delete_payment_method
)

# Withdraw
from .withdraw_views import withdraw_request, withdraw_history, withdraw_request_list, withdraw_details

# Favorite
from .favorite_views import (
    add_favorite_product, add_favorite_store, favorite_product_list,
    favorite_store_list, delete_favorite, subscriber_store_list,
    save_product, save_product_list, delete_save_product
)

# Advertising
from .advertising_views import (
    add_advertising_package, update_advertising_package, get_advertising_packages,
    get_advertising_package_by_id, delete_advertising_package,
    add_advertising_setting, update_advertising_setting, get_advertising_setting,
    create_advertising, update_advertising, get_advertising_by_vendor
)

# Coupon
from .coupon_views import create_coupon, get_coupons, coupon_detail

# Tax and Fees
from .tax_fees_views import (
    add_tax_and_fees, update_tax_and_fees, delete_tax_and_fees,
    get_all_tax_and_fees, get_tax_and_fees_by_id, get_all_states,
    create_fee_tier, get_all_fee_tiers, get_fee_tier_by_id,
    update_fee_tier, delete_fee_tier
)

# Site Setting
from .site_setting_views import update_site_setting, update_store_site_setting, get_site_setting, get_store_site_setting

# Permission
from .permission_views import add_permission, update_permission, get_active_permissions, get_all_permissions, delete_permission

# Role
from .role_views import add_role, update_role, get_roles, get_role_by_id, delete_role

# Notification
from .notification_views import (
    create_campaign, get_all_campaigns, get_campaign_by_id, update_campaign, delete_campaign,
    create_event, get_all_events, get_event_by_id, update_event, delete_event
)

# AeroPay
from .aeropay_views import (
    setup_merchant_account, get_merchant_account, get_user_account,
    create_or_assign_user, bank_aggregator_credential, link_account_from_aggregator,
    confirm_user, unverify_user, is_vendor_aeropay_exist
)

# Shopify
from .shopify_views import setup_shopify_merchant, get_shopify_merchant

# METRC
from .metrc_views import (
    admin_setup_metrc, vendor_setup_metrc, get_all_metrc_merchants,
    get_metrc_merchant, get_registered_states, get_vendor_metrc_account,
    update_metrc_merchant
)

# Upload
from .upload_views import upload_photo, upload_file
