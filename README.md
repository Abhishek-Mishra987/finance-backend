# Finance Data Processing Backend

## Overview

This project is a backend system for managing financial records with role-based access control and dashboard analytics.

## Tech Stack

* Node.js
* Express.js
* MongoDB

## Features

* User authentication (JWT)
* Role-based access control (Viewer, Analyst, Admin)
* CRUD operations for financial records
* Dashboard analytics (income, expense, balance)
* Filtering and pagination

## Roles

* Viewer → Can view records
* Analyst → Can view + dashboard insights
* Admin → Full access (CRUD + user management)

## APIs

### Users

* POST /api/users/register
* POST /api/users/login

### Records

* GET /api/records
* POST /api/records
* PUT /api/records/:id
* DELETE /api/records/:id

### Dashboard

* GET /api/dashboard

## Setup

1. Clone repo
2. Run `npm install`
3. Add `.env`
4. Run `npm run dev`

##  Assumptions

* JWT used for authentication
* MongoDB used for persistence
* Role-based restrictions enforced via middleware