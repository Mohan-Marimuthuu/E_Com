from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import *

urlpatterns = [
    path('register/', RegisterView.as_view()),
    path('login/', TokenObtainPairView.as_view()),
    path('refresh/', TokenRefreshView.as_view()),
    path("api/token/", MyTokenView.as_view(), name="token_obtain_pair"),
    path('products/', ProductListView.as_view()),
    path('upload/', ProductUpload.as_view()),
    path('upload/', ProductUpload.as_view()),
    path('upload/<int:pd>/', ProductUpload.as_view()),
    path('products/<int:pk>/', ProductDetailView.as_view()),
    path('order/', OrderView.as_view()),
    path("orders/<int:pk>/", OrderDetailView.as_view(), name="order-detail"),
    path("order/<int:pk>/cancel/", OrderCancelView.as_view()),

]
