from django.contrib.auth.models import User
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Product, CartItem, Purchase
from .serializers import (
    RegisterSerializer, UserSerializer,
    ProductSerializer, CartItemSerializer, PurchaseSerializer
)

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by('-created_at')
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    search_fields = ['title']
    filterset_fields = ['category']
    ordering_fields = ['price', 'created_at']

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(user=self.request.user).select_related('product')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['post'])
    def checkout(self, request):
        items = self.get_queryset()
        if not items.exists():
            return Response({'detail': 'Cart is empty'}, status=400)
        for item in items:
            Purchase.objects.create(
                buyer=request.user,
                product=item.product,
                quantity=item.quantity,
                price_at_purchase=item.product.price
            )
        items.delete()
        return Response({'detail': 'Checkout complete'}, status=200)

class PurchaseViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = PurchaseSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return Purchase.objects.filter(buyer=self.request.user).select_related('product')
