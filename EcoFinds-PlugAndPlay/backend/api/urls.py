from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import ProductViewSet, CartViewSet, PurchaseViewSet, RegisterView

router = DefaultRouter()
router.register(r'products', ProductViewSet, basename='product')
router.register(r'cart', CartViewSet, basename='cart')
router.register(r'purchases', PurchaseViewSet, basename='purchase')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('', include(router.urls)),
]
