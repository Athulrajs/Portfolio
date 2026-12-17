from django.db import migrations


def seed_projects(apps, schema_editor):
    Project = apps.get_model("Server", "Project")
    if Project.objects.exists():
        return
    Project.objects.bulk_create(
        [
            Project(
                title="Portfolio Website",
                desc="React + Django portfolio with interactive 3D showcase and REST API.",
                order=1,
            ),
            Project(
                title="Project Two",
                desc="Short description of your second project.",
                order=2,
            ),
            Project(
                title="Project Three",
                desc="Short description of your third project.",
                order=3,
            ),
        ]
    )


def unseed_projects(apps, schema_editor):
    Project = apps.get_model("Server", "Project")
    Project.objects.filter(
        title__in=["Portfolio Website", "Project Two", "Project Three"]
    ).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("Server", "0002_contactmessage_project_alter_user_gender"),
    ]

    operations = [
        migrations.RunPython(seed_projects, reverse_code=unseed_projects),
    ]
