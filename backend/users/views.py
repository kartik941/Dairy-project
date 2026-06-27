from unittest import result

from django.shortcuts import render

# Create your views here.
from rest_framework import status
from rest_framework.views import APIView

from common.responses import ApiResponse
from .services import *
from .serializers import *

class RegisterView(APIView):

    permission_classes = []

    authentication_classes = []

    def post(self, request):

        serializer = RegisterSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        user = serializer.save()

        return ApiResponse.success(
            message="User registered successfully.",
            data={
                "id": user.id,
                "email": user.email,
                "role": user.role,
            },
            status_code=status.HTTP_201_CREATED,
        )
    
class LoginView(APIView):

    authentication_classes = []
    permission_classes = []

    def post(self, request):

        serializer = LoginSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        user = UserService.authenticate_user(
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"],
        )
        tokens = UserService.get_tokens(user)

        return ApiResponse.success(
            message="Login successful.",
            data={
                "access": tokens["access"],
                "refresh": tokens["refresh"],
                "user": {
                    "id": user.id,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                    "email": user.email,
                    "role": user.role,
                },
            },
            status_code=status.HTTP_200_OK,
        )