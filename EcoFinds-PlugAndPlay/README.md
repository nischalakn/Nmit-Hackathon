# EcoFinds – Sustainable Second-Hand Marketplace

This is a plug-and-play MVP (backend + frontend).

## Run Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations api
python manage.py migrate
python manage.py runserver
```
(Optionally) seed demo data:
```bash
python seed_runner.py
# demo / demo123
```

## Run Frontend
```bash
cd frontend
npm install
npm start
```
Open http://localhost:3000

## Default Features
- JWT Auth (register, login)
- Product CRUD (create requires login)
- Search by title, filter by category
- Cart add/remove and Checkout
- Purchases history per user
