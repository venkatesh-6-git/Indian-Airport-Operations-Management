from django.db import models
import uuid
from django.contrib.auth.models import User

# Create your models here.


#flights model
class Flights(models.Model):
    flight_number=models.CharField(max_length=200)
    airline=models.CharField(max_length=200)
    source=models.CharField(max_length=200)
    destination=models.CharField(max_length=200)
    price=models.FloatField()
    departure_date=models.DateField(null=True,blank=True)  
    departure_time=models.TimeField()
    arrival_date=models.DateField(null=True,blank=True)
    arrival_time=models.TimeField()
    duration=models.CharField(max_length=20)

    def __str__(self):
        return self.airline  

#passengers model
class Passenger_Ticket_Details(models.Model):
 
    booking_id = models.UUIDField(default=uuid.uuid4,unique=True,editable=False )
    user=models.ForeignKey(User,on_delete=models.CASCADE,null=True,blank=True)
    flight=models.ForeignKey(Flights,on_delete=models.CASCADE)
    name=models.CharField(max_length=200)
    email=models.EmailField()
    age=models.IntegerField()
    seat=models.CharField(max_length=20)
    booking_date=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name



# passenger lugguage model

class Passenger_Luggage(models.Model):
    passenger = models.ForeignKey(Passenger_Ticket_Details,on_delete=models.CASCADE,related_name='luggage')
    luggage_type = models.CharField(max_length=100)
    number_of_bags = models.IntegerField()
    total_weight = models.DecimalField(max_digits=6, decimal_places=2)


    def __str__(self):
        return self.luggage_type

 







    



















     


class Airport_Staff(models.Model):
    employee_name=models.CharField(max_length=200)
    employee_email=models.EmailField()
    employee_age=models.IntegerField()
    employee_department=models.CharField(max_length=200)
    employee_salary=models.IntegerField()


    def __str__(self):
        return self.employee_name
        
   



class Airport_Parking(models.Model):
    vehicle_number=models.CharField(max_length=200)
    vehicle_type=models.CharField(max_length=200)
    owner=models.CharField(max_length=200)
    slot=models.CharField(max_length=200)
    duration=models.CharField(max_length=200)


    def __str__(self):
        return self.vehicle_number



# runway management
class Runway_Management(models.Model):
    runway_id =models.AutoField(primary_key=True)
    runway_number=models.CharField(max_length=200)
    airport_name=models.CharField(max_length=200)
    length=models.IntegerField()
    width=models.IntegerField()
    surface_type=models.CharField(max_length=200)
    orientation=models.CharField(max_length=200)
    status=models.CharField(max_length=200)

    def __str__(self):
        return self.runway_number



# terminal management
class Terminal(models.Model):
    terminal_name = models.CharField(max_length=100)
    terminal_type = models.CharField(max_length=50)
    number_of_gates = models.IntegerField()
    capacity = models.IntegerField()
    status = models.CharField(max_length=50)
    location = models.CharField(max_length=200)


    def __str__(self):
        return self.terminal_name



#resturant managment

from django.db import models

class Airport_Restaurants(models.Model):

    restaurant_name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    cuisine_type = models.CharField(max_length=100)
    food_category = models.CharField(max_length=100)
    menu_items = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    opening_time = models.TimeField()
    closing_time = models.TimeField()
    contact_number = models.CharField(max_length=15)
    status = models.CharField(max_length=50, default='Open')
    availability = models.CharField(max_length=50, default='Available')


    def __str__(self):
        return self.restaurant_name


