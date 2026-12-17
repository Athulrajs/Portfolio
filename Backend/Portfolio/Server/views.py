from django.conf import settings
from django.core.mail import send_mail
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Project
from .serializers import (
    ContactMessageSerializer,
    ProjectSerializer,
    RegisterSerializer,
)


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class ProjectListView(generics.ListAPIView):
    queryset = Project.objects.only("id", "title", "desc")
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]


class ContactView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()
        send_mail(
            subject=f"Portfolio message from {instance.name}",
            message=f"From: {instance.name} <{instance.email}>\n\n{instance.message}",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.DEFAULT_FROM_EMAIL],
            fail_silently=True,
        )
