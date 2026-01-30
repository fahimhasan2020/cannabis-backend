# Cannabis Multivendor Ecommerce - Django API

Django port of the multivendor ecommerce backend. Same database schema and API structure as the original Node.js/MongoDB version.

## Architecture: Modular Monolith

```
new/
├── config/              # Django project settings
├── core/                # Shared: response utils, permissions
├── api/
│   ├── domains/         # Domain modules (modular monolith)
│   │   ├── auth/        # Registration, login, OTP
│   │   ├── catalog/     # Categories, shop categories
│   │   ├── users/       # User profiles, addresses
│   │   ├── products/    # Cannabis, accessories, seeds
│   │   ├── orders/      # Order management
│   │   ├── payments/    # Payment, withdraw
│   │   ├── delivery/    # Driver assignment
│   │   ├── marketing/   # Advertising, coupons
│   │   ├── settings/    # Site settings, tax
│   │   ├── notifications/
│   │   └── integrations/ # AeroPay, Shopify, METRC
│   ├── models/          # Database models (by domain)
│   ├── views/           # API views
│   └── urls.py          # Route aggregation
└── manage.py
```

Each domain is self-contained. Views live in `api/views/` grouped by domain (`*_views.py`).

## Database: MongoDB or SQLite/PostgreSQL

The **original backend uses MongoDB**. This Django project supports:

| Database   | Use case                      | Setup                                      |
|-----------|-------------------------------|--------------------------------------------|
| **MongoDB** | Match original backend        | `pip install djongo` + set `MONGODB_URI`   |
| **SQLite**  | Local development (default)   | No config                                  |
| **PostgreSQL** | Production                  | Set `DATABASE_URL`                         |

### MongoDB (original)

```bash
pip install djongo
# .env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=cannabis_db
DATABASE_ENGINE=mongodb
```

### SQLite (default)

No extra config. Uses `db.sqlite3` in the project root.

## Setup

```bash
cd new
pip install -r requirements.txt
cp .env.example .env   # Edit as needed
python manage.py migrate
python manage.py runserver
```

API base: `http://localhost:8000/v1/`

## API Endpoints

Same structure as the original. See routes in `api/urls.py`:

- `/v1/health` - Health check
- `/v1/auth/*` - Register, login, OTP, etc.
- `/v1/address/*` - Customer addresses
- `/v1/category/*`, `/v1/shop-category/*`, `/v1/shop-sub-category/*`
- `/v1/user/*` - Profiles, lists, drivers
- `/v1/product/*` - Products (cannabis, accessories, seeds)
- `/v1/order/*` - Orders
- `/v1/driver/*` - Driver assignment
- `/v1/payment/*`, `/v1/withdraw/*`
- `/v1/favorite/*`, `/v1/advertising/*`, `/v1/coupon/*`
- `/v1/tax-and-fees/*`, `/v1/site-setting/*`, `/v1/permission/*`, `/v1/role/*`
- `/v1/notification-campaign/*`, `/v1/aeropay/*`, `/v1/shopify/*`, `/v1/metrc/*`
- `/v1/upload/*`

## Auth

JWT Bearer token:

```
Authorization: Bearer <access_token>
```

Login: `POST /v1/auth/login` with `{ "email": "...", "password": "..." }`
