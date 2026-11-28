from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('APP', '0026_user_registration'),
    ]

    operations = [
        migrations.DeleteModel(
            name='User_Registration',
        ),
    ]