# Assignment 3 - Personal Portfolio Management System

Student: Aruzhan Kazhumuratova  
Group: SE-2511

## Objective

The purpose of this assignment is to extend the backend application from Assignment 2 by connecting it to a PostgreSQL database, implementing CRUD operations using SQL queries, ensuring data persistence and testing API endpoints in Postman.

## Step 1. Project Setup

First, I used my project from Assignment 2 as the base for Assignment 3. I installed the pg and dotenv packages using "npm install pg dotenv".

The pg package is used to connect Node.js to PostgreSQL, and dotenv is used to manage environment variables.

![Project setup](screenshots/1.png)

## Step 2. Database Creation

I created a PostgreSQL database named portfolio_db using pgAdmin.

![Database creation](screenshots/2.png)

Then I created a profiles table and saved the SQL query in database/schema.sql.

The table contains the following fields:

- id - automatically generated primary key.
- name - required field.
- email - required and unique field.
- professional_title - required field.
- bio - optional field.
- created_at - automatically generated timestamp.

![Table creation](screenshots/3.png)

I created database/seed.sql and inserted three initial profiles into the database.

![Insert initial profiles](screenshots/4.png)

I used a SELECT query to check that all three profiles were successfully inserted.

![Select profiles](screenshots/5.png)

## Step 3. Database Connection

I created a PostgreSQL user named portfolio_user and granted the necessary permissions to access the database and perform CRUD operations.

![Database permissions](screenshots/6.png)

I created config/db.js and used Pool from the pg package to connect the application to PostgreSQL.

The database connection settings are stored in the .env file. I added this file to .gitignore to protect the database credentials.

I also created .env.example to provide an example of the required environment variables without including a real password.

Then I tested the database connection.

![Database connection](screenshots/7.png)

I updated app.js to check the database connection before starting the Express server.

The application successfully connected to portfolio_db and started on port 3000.

![Server startup](screenshots/8.png)

## Step 4. MVC Architecture

I preserved the MVC architecture from Assignment 2.

The project contains the following folders:

- config - database connection.
- database - SQL schema and initial data.
- models - database queries and data operations.
- controllers - request and response handling.
- routes - API endpoints.
- middleware - input validation.
- screenshots - implementation and testing results.

## Step 5. Model and Controller

I updated profileModel.js to replace the JavaScript array with PostgreSQL queries.

The model contains functions for retrieving, creating, updating and deleting profiles.

The following SQL operations are used:

- SELECT - retrieve profiles.
- INSERT - create a profile.
- UPDATE - update an existing profile.
- DELETE - delete a profile.

I used parameterized queries to prevent SQL injection and async/await to handle asynchronous database operations.

I also updated profileController.js to call the asynchronous model functions and return responses with appropriate HTTP status codes.

Unlike Assignment 2, the application now stores data permanently in PostgreSQL.

## Step 6. Routes

The following API endpoints were implemented:

- GET /api/profiles - get all profiles.
- GET /api/profiles/:id - get a profile by ID.
- POST /api/profiles - create a new profile.
- PUT /api/profiles/:id - update an existing profile.
- DELETE /api/profiles/:id - delete a profile.
- GET /api/profiles?title=developer - filter profiles by professional title.

The routes are connected to controller functions using express.Router().

## Step 7. Validation and Error Handling

I updated validateProfile.js to check incoming data before creating or updating a profile.

The name, email and professional_title fields must be non-empty strings. The email must have a valid format. The bio field is optional.

I also implemented centralized error handling in app.js.

The application returns the following HTTP status codes:

- 200 OK - successful request.
- 201 Created - successful profile creation.
- 204 No Content - successful profile deletion.
- 400 Bad Request - invalid input.
- 404 Not Found - nonexistent profile or route.
- 409 Conflict - duplicate email.
- 500 Internal Server Error - unexpected server error.

All error messages are returned in JSON format.

## Step 8. Postman Testing

I tested the implemented API endpoints in Postman using both valid and invalid requests.

### Get all profiles

GET /api/profiles

The server returned all three profiles stored in PostgreSQL with status 200 OK.

![Get all profiles](screenshots/9.png)

### Filter profiles by professional title

GET /api/profiles?title=developer

I used a query parameter to filter profiles by professional title.

The server returned profiles containing the word Developer in their professional title with status 200 OK.

The filtering is case-insensitive because the SQL query uses ILIKE.

![Filter profiles](screenshots/10.png)

### Filter with no matching profiles

GET /api/profiles?title=doctor

I searched for a professional title that did not exist in the database.

The server returned an empty array with status 200 OK.

![No matching profiles](screenshots/11.png)

### Create a profile

POST /api/profiles

I created a new profile named Dana with the professional title Designer.

I did not provide the bio field because it is optional.

The database automatically generated the ID and creation timestamp. The server returned 201 Created.

![Create profile](screenshots/12.png)

## Step 9. Data Persistence

To check data persistence, I stopped the server and started it again using "node app.js".

![Server restart](screenshots/13.png)

### Get profile by ID

GET /api/profiles/4

After restarting the server, I requested the previously created profile.

The server returned the same profile with status 200 OK.

![Get profile after restart](screenshots/14.png)

### Verify data in PostgreSQL

I used pgAdmin to check that the profile was stored in the profiles table.

![Verify data persistence](screenshots/15.png)

This confirmed that the application does not lose data after restarting the server.

## Step 10. Update a Profile

PUT /api/profiles/4

I updated Dana's professional title from Designer to Data Engineer.

The profile was successfully updated. The server returned 200 OK.

![Update profile](screenshots/16.png)

### Verify profile update

I checked the profiles table in PostgreSQL to confirm that the changes were saved in the database.

![Verify update in PostgreSQL](screenshots/17.png)

## Step 11. Error Testing

### Duplicate email

POST /api/profiles

I tried to create a new profile using an email that already existed in the database.

The email field has a UNIQUE constraint, so duplicate emails are not allowed.

The server returned 409 Conflict.

![Duplicate email](screenshots/18.png)

### Missing required fields

POST /api/profiles

I sent a request without the required name field.

The validation middleware detected the missing field. The server returned 400 Bad Request.

![Missing required fields](screenshots/19.png)

## Step 12. Delete a Profile

DELETE /api/profiles/4

I deleted Dana's profile from the database.

The profile was successfully deleted. The server returned 204 No Content.

![Delete profile](screenshots/20.png)

### Check profile deletion

GET /api/profiles/4

After deleting the profile, I tried to retrieve it again.

The requested profile no longer existed. The server returned 404 Not Found.

![Profile not found](screenshots/21.png)

### Verify deletion in PostgreSQL

I checked the profiles table using pgAdmin to confirm that Dana's profile was removed from the database.

Only the three initial profiles remained.

![Verify deletion in PostgreSQL](screenshots/22.png)

## Step 13. Additional Validation Testing

### Invalid email

POST /api/profiles

I entered an incorrect email format.

The validation middleware detected the invalid email. The server returned 400 Bad Request.

![Invalid email](screenshots/23.png)

### Invalid profile ID

GET /api/profiles/abc

I sent a request with an invalid profile ID.

The server returned 400 Bad Request.

![Invalid profile ID](screenshots/24.png)

## How to Run the Project

1. Install Node.js and PostgreSQL.
2. Install project dependencies using "npm install".
3. Create a PostgreSQL database named portfolio_db.
4. Execute database/schema.sql in the database.
5. Execute database/seed.sql to insert the initial profiles.
6. Create a PostgreSQL user and grant the necessary permissions to access the database, schema, profiles table and its ID sequence.
7. Copy .env.example to .env and enter the correct database credentials.
8. Start the server using "node app.js".

The server is available at http://localhost:3000.

The API endpoints can be tested using Postman.

## Conclusion

During this assignment, I learned how to connect an Express application to a PostgreSQL database and perform CRUD operations using SQL queries.

I implemented parameterized queries, asynchronous functions, filtering, input validation and centralized error handling.

I also practiced working with database constraints, environment variables and HTTP status codes.

I tested the application using Postman and verified the database operations using pgAdmin.

Unlike Assignment 2, the application now stores profiles in PostgreSQL, so the data is not lost when the server restarts.

This assignment helped me better understand how backend applications work with relational databases.
