# Mind2i - Online Learning Platform

## Overview

Mind2i is a modern online learning platform built with **Next.js** and **Django REST Framework**. It provides an interactive learning experience for students while offering a powerful administration system for managing courses, blogs, users, and other educational content.

## Tech Stack

### Frontend

* Next.js 16
* React
* Tailwind CSS
* React Icons

### Backend

* Django
* Django REST Framework
* PostgreSQL

## Features

* Responsive landing page
* Course listing
* Blog section
* Student testimonials
* Frequently Asked Questions
* Contact page
* Authentication
* REST API integration
* SEO-friendly architecture

## Project Structure

```
Mind2i_newV2/
│
├── client/          # Next.js Frontend
├── server/          # Django Backend
├── .gitignore
└── README.md
```

## Getting Started

### Clone the repository

```bash
git clone https://github.com/<your-username>/<repository-name>.git
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:3000
```

### Backend

```bash
cd server
python -m venv venv
```

Activate the virtual environment.

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Start the server:

```bash
python manage.py runserver
```

Backend runs at:

```
http://127.0.0.1:8000
```



## License

This project is intended for educational and commercial use by Mind2i.
