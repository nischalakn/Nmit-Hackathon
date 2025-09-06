# EcoFinds Backend (Django + DRF + JWT)

## Quickstart
```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations api
python manage.py migrate
python manage.py runserver
```
Auth endpoints:
- `POST /api/auth/register/` -> {username, email, password}
- `POST /api/auth/token/` -> {username, password}  (returns access/refresh)

Core endpoints:
- `GET/POST /api/products/`  (search: `?search=lamp`, filter: `?category=Home`)
- `GET/POST/DELETE /api/cart/`  (add with `product_id`, `quantity`)
- `POST /api/cart/checkout/`
- `GET /api/purchases/`

### Seed
```bash
python seed_runner.py
# creates user demo/demo123 and a few products
```
