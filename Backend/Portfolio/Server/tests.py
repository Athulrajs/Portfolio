from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import ContactMessage, Project, User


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

    def test_contact_rejects_blank_message(self):
        payload = {
            "name": "Athul",
            "email": "athul@example.com",
            "message": "   ",
        }
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_register_creates_user_with_hashed_password(self):
        payload = {
            "username": "newuser",
            "email": "newuser@example.com",
            "gender": "M",
            "password": "StrongPassword123!",
        }
        response = self.client.post(reverse("register"), payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        user = User.objects.get(username="newuser")
        self.assertTrue(user.check_password("StrongPassword123!"))
        self.assertNotIn("password", response.data)
