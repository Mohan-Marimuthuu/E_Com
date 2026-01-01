from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Product, Order, User
from .serializers import UserSerializer, ProductSerializer, OrderSerializer
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser


from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class MyTokenSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # add custom data
        token["username"] = user.username
        token["email"] = user.email

        return token

class MyTokenView(TokenObtainPairView):
    serializer_class = MyTokenSerializer



class RegisterView(APIView):
    parser_classes = [MultiPartParser, FormParser]  # Important for file uploads

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User created"}, status=201)
        return Response(serializer.errors, status=400)
    

class UserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username,
            "email": request.user.email,
            "profile_image": request.user.profile_image.url if request.user.profile_image else None

        })


class ProductListView(APIView):
    def get(self, request):
        products = Product.objects.all()
        return Response(ProductSerializer(products, many=True).data)


class ProductDetailView(APIView):
    def get(self, request, pk):
        product = Product.objects.get(id=pk)
        return Response(ProductSerializer(product).data)



class ProductUpload(APIView):
    def delete(self, request,pd):
        product = Product.objects.get(id=pd)
        product.delete()
        return Response("delete the data")
    def post(self, request):
        product= ProductSerializer(data=request.data)
        product.is_valid(raise_exception=True)
        product.save()
        return Response(product.data)

class OrderView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user)
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data) 
    
    def post(self, request):
        order = Order.objects.create(
            user=request.user,
            products=request.data["products"],
            total=request.data["total"]
        )
        return Response(OrderSerializer(order).data)
class OrderDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        order = Order.objects.get(id=pk, user=request.user)
        return Response(OrderSerializer(order).data)
    


class OrderCancelView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        try:
            order = Order.objects.get(id=pk, user=request.user)
            order.status = "CANCELLED"
            order.save()

            return Response(
                {"message": "Order cancelled successfully"},
                status=status.HTTP_200_OK
            )
        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found"},
                status=status.HTTP_404_NOT_FOUND
            )

