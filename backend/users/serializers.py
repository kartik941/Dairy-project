from django.contrib.auth import get_user_model
from rest_framework import serializers
from users.services import UserService

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User

        fields = (
            "first_name",
            "last_name",
            "email",
            "phone_number",
            "password",
        )

    def validate_email(self, value):

        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "Email already exists."
            )

        return value.lower()

    def create(self, validated_data):
        return UserService.register_user(validated_data)
    
class ProfileSerializer(serializers.ModelSerializer):

    class Meta:

        model = User

        fields = (
            "id",
            "first_name",
            "last_name",
            "email",
            "phone_number",
            "role",
        )

        read_only_fields = (
            "email",
            "role",
        )

class UpdateProfileSerializer(serializers.ModelSerializer):

    class Meta:

        model = User

        fields = (
            "first_name",
            "last_name",
            "phone_number",
        )


class LoginSerializer(serializers.Serializer):

    email = serializers.EmailField()

    password = serializers.CharField(
        write_only=True
    )