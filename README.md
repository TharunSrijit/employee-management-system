# Employee Management System

Full-stack employee management application with a React frontend and Django REST API.

## Features

- Employee records and search
- Department management
- Projects with employee assignments
- JWT login and signup APIs
- Dashboard and protected frontend routes

## Project structure

- `emsapiproj/`: Django REST Framework backend
- `empapiproj_frontend/ems-frontend/`: React, Vite, Bootstrap and Axios frontend

## Backend setup

Create a Python virtual environment and install Django, djangorestframework, djangorestframework-simplejwt, django-cors-headers and mysqlclient. Use compatible versions for your Python installation.

Copy `emsapiproj/emsapiproj/settings.example.py` to `emsapiproj/emsapiproj/settings.py`, set a local secret key and MySQL credentials, and create the configured MySQL database.

```sh
cd emsapiproj
python manage.py migrate
python manage.py runserver
```

Local settings and database files are excluded from version control. The supplied settings are for local development.

## Frontend setup

```sh
cd empapiproj_frontend/ems-frontend
npm install
npm run dev
```

The frontend calls `http://127.0.0.1:8000/api/` by default.
