from django.contrib.auth import authenticate, get_user_model
from rest_framework_simplejwt.tokens import RefreshToken
User = get_user_model()


class UserService:

    @staticmethod
    def register_user(validated_data):

        password = validated_data.pop("password")

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        return user
    @staticmethod
    def get_tokens(user):

        refresh = RefreshToken.for_user(user)

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }


    @staticmethod
    def authenticate_user(email, password):

        user = authenticate(
            username=email,
            password=password
        )

        if user is None:
            raise ValueError("Invalid email or password.")
        if not user.is_active:
            raise ValueError(
                "User account is inactive."
            )

        return user