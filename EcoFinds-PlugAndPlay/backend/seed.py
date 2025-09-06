from django.contrib.auth.models import User
from api.models import Product
def run():
    if not User.objects.filter(username='demo').exists():
        User.objects.create_user(username='demo', password='demo123', email='demo@example.com')
    u = User.objects.get(username='demo')
    if Product.objects.count() == 0:
        Product.objects.create(title='Vintage Lamp', description='Warm desk lamp', category='Home', price=29.99, owner=u)
        Product.objects.create(title='Used Guitar', description='Acoustic, good condition', category='Music', price=99.00, owner=u)
        Product.objects.create(title='Cycling Helmet', description='Size M', category='Sports', price=15.50, owner=u)
        print("Seeded products and demo user.")
    else:
        print("Products already exist.")
