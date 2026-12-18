from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from .models import ContactMessage


class ServerApiTests(APITestCase):
    def test_projects_list_returns_seeded_projects(self):
        response = self.client.get(reverse("projects"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data), 3)
        self.assertEqual(response.data[0]["title"], "Portfolio Website")

    def test_contact_creates_message(self):
        payload = {
            "name": "Athul",
            "email": "athul@example.com",
            "message": "Hello from the portfolio frontend.",
        }
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().name, "Athul")

    def test_contact_succeeds_even_with_active_admin_session(self):
        User.objects.create_superuser("admin", "admin@example.com", "AdminPass123!")
        csrf_client = APIClient(enforce_csrf_checks=True)
        csrf_client.force_login(User.objects.get(username="admin"))
        payload = {
            "name": "Athul",
            "email": "athul@example.com",
            "message": "Submitted while logged into Django admin.",
        }
        response = csrf_client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_rejects_blank_message(self):
        payload = {
            "name": "Athul",
            "email": "athul@example.com",
            "message": "   ",
        }
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_admin_login_page_loads(self):
        response = self.client.get(reverse("admin:login"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
