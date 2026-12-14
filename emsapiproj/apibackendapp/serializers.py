
from rest_framework import serializers
from .models import Employee,Department,Project,UserDetails
from datetime import date
import re
from django.contrib.auth.models import User,Group
from django.contrib.auth.hashers import make_password


#validation 1: dataOfjoining current date
#validation 2: employeename should be characters,no special character

#validation of dateofjoining
def date_of_joining_restriction(Dateofjoining):
    today=date.today()
    if Dateofjoining!=today:
        raise serializers.ValidationError("the date ofjoining must be today")
    return Dateofjoining

#validation for employee name
def name_validation(employeename):
    if len(employeename)<3 or not re.match("^[A-za-z]+$",employeename):
        raise serializers.ValidationError("Name must be atleast 3 letters and contain only alphabetic characters")
    return employeename

def designation_validation(Designation):
    if len(Designation) < 2:
        raise serializers.ValidationError(
            "Designation must be at least 2 characters"
        )

    if not re.match("^[A-Za-z ]+$", Designation):
        raise serializers.ValidationError(
            "Designation must contain only alphabets and spaces"
        )

    return Designation

def contact_validation(contact):
    if not re.match("^[0-9]+$", str(contact)):
        raise serializers.ValidationError(
            "Contact must contain only numbers"
        )

    if len(str(contact)) != 10:
        raise serializers.ValidationError(
            "Contact number must contain exactly 10 digits"
        )

    return contact

def isactive_validation(isactive):
    if not isinstance(isactive, bool):
        raise serializers.ValidationError(
            "isactive must be either True or False"
        )

    return isactive



#department serializer
class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model=Department
        fields='__all__'
#employee serializer
class EmployeeSerializer(serializers.ModelSerializer):
    Department=DepartmentSerializer(source='DepartmentId',required=False,read_only=True)
    projects=serializers.StringRelatedField(many=True,read_only=True) 
    class Meta:
        model=Employee
        fields=('EmployeeId','EmployeeName','Designation','DateOfJoining','DepartmentId','Department','Contacts','IsActive','projects')

class ProjectSerializer(serializers.ModelSerializer):
    employee_details=EmployeeSerializer(source='employees',required=False,many=True,read_only=True)
    class Meta:
        model = Project
        fields = ('id', 'name', 'employees','employee_details')

class UserDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model=UserDetails
        fields='__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=('id','username')

#recieves the registration data the validates it and Hashes the password, then it creates the user
#and assignes the user to a group and finally returns the user. 
class SignupSerializer(serializers.ModelSerializer):
    group_name=serializers.CharField(write_only=True,required=False)

    def create(self,validated_data):
        group_name=validated_data.pop('group_name',None)

        #hash the password 
        validated_data['password']=make_password(validated_data.get('password'))
        #create user
        user=super(SignupSerializer,self).create(validated_data)

        if group_name:
            group,created=Group.objects.get_or_create(name=group_name)
            user.groups.add(group)
        return user
    class Meta:
        model=User
        fields=['username','password','group_name']

class LoginSerializer(serializers.ModelSerializer):
    username=serializers.CharField()
    password=serializers.CharField(write_only=True)

    class Meta:
        model=User
        fields=['username','password']
