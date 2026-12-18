from django.urls import path
from .views import ContactView, ProjectListView

urlpatterns = [
    path("projects/", ProjectListView.as_view(), name="projects"),
    path("contact/", ContactView.as_view(), name="contact"),
]
