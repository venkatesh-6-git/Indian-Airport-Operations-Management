"""
URL configuration for PROJECT project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from APP import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/flights/',views.httpoperations,name='flights'),    #for get and post
    path('api/v1/flights/<int:id>/',views.httpoperations,name='flights'),   #for put and delete
    path('api/v1/passengers_data/',views.create_passenger_details,name='passengers_data'),
    path('api/v1/delete_passenger/<uuid:id>/', views.show_passenger_ticket),
    path('api/v1/display_ticket/',views.show_passenger_ticket,name='display_ticket'),
    path('api/v1/search/',views.filter_flights,name='search'),
    path('api/v1/passenger_ticket_for_luggage/',views.passenger_luggage_data,name='passenger_ticket_for_luggage'),
    path('api/v1/posting_luggage/',views.passenger_luggage_data,name='posting_luggage'),
    path('api/v1/register/',views.register_user,name='register'),
    path('api/v1/login/',views.login_user,name='login'),


    # admin portal paths
    path('api/v1/admin_adding_flight/',views.admin_add_flight,name='admin_adding_flight'),
    path('api/v1/admin_flight_search/',views.admin_flight_search,name='admin_flight_search'),
    path('api/v1/fetch_passengers/',views.show_passenger_ticket,name='fetch_passengers'),
    path('api/v1/fetch_passengers/<int:id>/',views.show_passenger_ticket,name='fetch_passengers'),
    path('api/v1/airport_staff/<int:id>/',views.admin_retriving_airport_staff_data,name='airport_staff'),
    path('api/v1/airport_staff/',views.admin_retriving_airport_staff_data,name='airport_staff'),
    path('api/v1/admin_searching/',views.admin_filtering_employee,name='admin_searching'),
    path('api/v1/admin_searching_passenger/',views.admin_filter_passenger,name='admin_searching_passenger'),
    path('api/v1/airport_parking/',views.get_airport_parking,name='airport_parking'),
    path('api/v1/search_airport_vehicle/', views.search_airport_vehicle),
    path('api/v1/delete_airport_vehicle/<int:id>/', views.delete_airport_vehicle),

    path('api/v1/runway/',views.airport_runway,name='runway'),
    path('api/v1/runway/<int:id>/',views.airport_runway,name='runway'),
    path('api/v1/terminal_data/', views.terminal_data),
    path('api/v1/terminal_data/<int:id>/', views.terminal_data),

    # restaurant 
    path('api/v1/airport_restaurants/', views.airport_restaurants),
    path('api/v1/airport_restaurants/<int:id>/', views.airport_restaurants),
    path('api/v1/admin_luggage/',views.admin_luggage_management,name='admin_luggage'),
    path('api/v1/admin_luggage/<int:pk>/',views.admin_luggage_management,name='admin_luggage'),

    # email url 
    # path('test_email/',views.test_email,name='test_email')
   
]
