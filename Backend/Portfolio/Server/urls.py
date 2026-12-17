from django.urls import path
from .views import ContactView, ProjectListView, RegisterView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("projects/", ProjectListView.as_view(), name="projects"),
    path("contact/", ContactView.as_view(), name="contact"),
]
