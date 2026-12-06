# Gaming-Isnt-Over

My first complete full-stack app: a mobile store for a gaming hardware shop, built with **Ionic (Angular)**, **Java Spring Boot** and **MySQL**.

> Migrated from my previous GitHub account, asoret717, which I lost access to.

## What it does

- Shows the shop's products (the `technology` table) and staff (the `employee` table), loaded from the database through a REST API.
- Full CRUD on both tables in the backend.
- Auto-playing image slider whose pictures come from the database.
- Product search by name, including substrings, with suggested searches.
- Login form with validation and an admin side menu.

**Stack:** Ionic 5 + Angular 12 (frontend), Java Spring Boot with DAOs (backend), MySQL/MariaDB through XAMPP (database).

## Project structure

- [`database-scripts/`](database-scripts): SQL script with the tables and sample data.
- [`backend/`](backend): Spring Boot REST API.
- [`frontend/`](frontend): Ionic mobile app.

## Ports

| Part | Port |
|---|---|
| MySQL (XAMPP) | 3306 |
| Backend (Spring Boot) | 8080 |
| Frontend (Ionic) | 8200 |

XAMPP's Apache also uses ports 80 and 443, but the app only needs MySQL.

![image](https://user-images.githubusercontent.com/81707462/137812160-f2c48420-3bdd-4f7c-87bd-c404cd257348.png)

## Database

You need a MySQL server on port 3306. I use the one in XAMPP:

![image](https://user-images.githubusercontent.com/81707462/137819493-4e3079d0-5ffa-47b2-a9a9-f0ec08b61f7f.png)

In phpMyAdmin, choose **Import** and upload [`database-scripts/db_gaming.sql`](database-scripts/db_gaming.sql):

![image](https://user-images.githubusercontent.com/81707462/137819229-d7daa667-eb10-4a80-b4fa-5cfee1dc31d2.png)

## Backend

The backend is a Spring Boot app on port 8080. Apart from services, controllers and models, it uses DAOs to keep the SQL operations simple. It exposes a full CRUD for the 2 tables, `employee` and `technology`.

![image](https://user-images.githubusercontent.com/81707462/137812434-90412053-4d18-457b-b274-9129a4533849.png)

### How to run it

Tested with Eclipse 2021-09 (4.21.0) and Spring Tools 4.12.0.RELEASE.

1. Open the `backend` folder in Eclipse:

   ![image](https://user-images.githubusercontent.com/81707462/137813892-8cd3c0bc-a9a1-429e-b827-0188600cabc8.png)

2. If your database user or password are different, edit `src/main/resources/application.properties`:

   ![image](https://user-images.githubusercontent.com/81707462/137814895-7c0592e8-3c7d-4325-b1ee-af39bde1e9d1.png)

3. Install the Spring Tools plugin from the Eclipse Marketplace:

   ![image](https://user-images.githubusercontent.com/81707462/137813128-61637aa6-47ae-423d-9e39-c385e06e5922.png)

4. Right-click the `backend` folder and run it as a **Spring Boot App**:

   ![image](https://user-images.githubusercontent.com/81707462/137813353-4a0b8abf-05c5-40c3-bfcc-33f9241f53ba.png)

5. If everything went fine, this page shows the data:

   ![image](https://user-images.githubusercontent.com/81707462/137814347-9eca7035-21b1-46eb-bdef-b9b1c325bd05.png)

You can also run it without Eclipse, from the `backend` folder, with the Maven wrapper: `mvnw spring-boot:run`.

## Frontend

The frontend is an Ionic mobile app on port 8200, with several components and views, plus models and services: a slider and a product table that use the database, a login form, and a search bar.

![image](https://user-images.githubusercontent.com/81707462/137815329-d25f741a-990f-4745-9b04-dd5c295a36b0.png)

### How to run it

Tested with Visual Studio Code 1.61.1. Angular 12 needs an older **Node.js (14 or 16)**; current versions don't work with this project.

1. Open the `frontend` folder in Visual Studio Code:

   ![image](https://user-images.githubusercontent.com/81707462/137815694-ac13be74-5992-40db-ab0c-766d64b4ae4f.png)

2. Install [Node.js](https://nodejs.org/) 14 or 16:

   ![image](https://user-images.githubusercontent.com/81707462/137817024-b9e05c0a-c3b1-4180-b17e-ac5e5627dbca.png)

3. Open the integrated terminal in the `frontend` folder:

   ![image](https://user-images.githubusercontent.com/81707462/137816061-166a2552-757a-43ec-8904-36308fde1a5b.png)

4. Install the dependencies and the Ionic CLI:

   ```
   npm install
   npm install -g @ionic/cli
   ```

   ![image](https://user-images.githubusercontent.com/81707462/137817214-bb53860e-5408-4d90-9e71-6a9b8146f570.png)

5. Start it in mobile view:

   ```
   ionic serve --lab
   ```

   ![image](https://user-images.githubusercontent.com/81707462/137816430-36286493-969d-447c-b40b-e80446083063.png)

This is the result. If the pictures don't load, the backend is probably not running (the Android view looks best):

![image](https://user-images.githubusercontent.com/81707462/137817892-d799fd7e-55d1-4f44-b536-5132381d6dcb.png)

## Features in detail

### Slider

The slider moves on its own, with file names that come from the database.

- If you leave the page and come back, it starts sliding again.
- If you move it by hand, it keeps sliding automatically afterwards.

![image](https://user-images.githubusercontent.com/81707462/137817681-8e2294b4-58a4-45b4-ab0d-f8a0b91c5b45.png)

### Search bar

It searches products by name; a match can also be part of the name.

- It checks that the search is long enough.
- It tells you when nothing matches.
- It has buttons with suggested searches, like online shops do.

![image](https://user-images.githubusercontent.com/81707462/137818218-30ff8fcc-04bb-4b6f-bcae-9cef5947198c.png)

### Login

The login checks the username and password combination and shows an alert when it is wrong. Sample user: `admin` / `1234`.

![image](https://user-images.githubusercontent.com/81707462/137819678-fe820a01-cb68-49c4-9248-2bd2652ec5af.png)

### Admin menu

The button at the top opens a side menu on the left, with a logout button. For now it doesn't do much more.

![image](https://user-images.githubusercontent.com/81707462/137819625-baf22a13-f32e-4104-a941-3869efced670.png)

### Prototype vs final version

I tried to stay close to the prototype, but I couldn't resist a few improvements. The product search was not in the prototype.

![image](https://user-images.githubusercontent.com/81707462/137820954-ae003301-1d93-4fad-a277-adfbd947189e.png)

## Resources

- [Ionic components documentation](https://ionicframework.com/docs/components): the main reference for the frontend.
- [Ionic form validation with reactive forms](https://remotestack.io/ionic-form-validation-with-reactive-forms-example/).
