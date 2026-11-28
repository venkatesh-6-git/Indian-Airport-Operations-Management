from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('APP', '0027_delete_user_registration_alter_airport_parking_id_and_more'),
    ]

    operations = [
        migrations.RunSQL(
            sql="""
                ALTER TABLE APP_passenger_ticket_details
                MODIFY flight_number VARCHAR(20) NULL,
                MODIFY source VARCHAR(200) NULL,
                MODIFY destination VARCHAR(200) NULL,
                MODIFY duration VARCHAR(20) NULL,
                MODIFY travel_date DATE NULL,
                MODIFY price DOUBLE NULL;
            """,
            reverse_sql=migrations.RunSQL.noop,
        ),
    ]