# Gaming-Isnt-Over

My first complete full-stack app: a mobile store for a gaming hardware shop, built with **Ionic (Angular)**, **Java Spring Boot** and **MySQL**.

> Migrated from my previous GitHub account, asoret717, which I lost access to.

<p align="center">
  <img src="docs/screenshots/home-mobile.jpg" alt="Home page" width="250">
</p>

## What it does

- **Shop pages:** home page with an auto-playing staff slider, product catalogue, product search and contact page, all loaded from the database through a REST API.
- **Responsive design:** the same pages adapt from phones (360 px) to desktop screens, with a retro arcade style.
- **Admin area:** create, edit and delete products and employees from the app, with form validation and a confirmation before deleting.
- **Image upload:** product and employee pictures can be uploaded from the admin form (JPG, PNG or WebP, up to 2 MB), or picked from the existing ones.
- **Login** form with validation.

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
| Frontend (Ionic) | 8100 (8200 with `--lab`) |

XAMPP's Apache also uses ports 80 and 443, but the app only needs MySQL.

![image](https://user-images.githubusercontent.com/81707462/137812160-f2c48420-3bdd-4f7c-87bd-c404cd257348.png)

## Database

You need a MySQL server on port 3306. I use the one in XAMPP:

![image](https://user-images.githubusercontent.com/81707462/137819493-4e3079d0-5ffa-47b2-a9a9-f0ec08b61f7f.png)

In phpMyAdmin, choose **Import** and upload [`database-scripts/db_gaming.sql`](database-scripts/db_gaming.sql):

![image](https://user-images.githubusercontent.com/81707462/137819229-d7daa667-eb10-4a80-b4fa-5cfee1dc31d2.png)

## Backend

The backend is a Spring Boot app on port 8080. Apart from services, controllers and models, it uses DAOs to keep the SQL operations simple.

| Endpoint | What it does |
|---|---|
| `GET/POST /gaming`, `GET/PUT/DELETE /gaming/{id}` | CRUD for products (`technology` table) |
| `GET/POST /employee`, `GET/PUT/DELETE /employee/{id}` | CRUD for employees (`employee` table) |
| `POST /images` | Uploads a picture (multipart field `file`) and returns its path |
| `GET /images/{name}` | Serves an uploaded picture |

Uploaded pictures are saved in the `uploads/` folder (set with `gaming.uploads-dir` in `application.properties`). The upload checks the real file type from its first bytes, not from its name, so a script renamed to `.png` is rejected; it also limits the size to 2 MB and gives each file a random name.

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

The frontend is an Ionic app on port 8100, with several components and views, plus models and services: the slider, the product grid and the search use the database, and the admin area edits it.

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

5. Start it:

   ```
   ionic serve
   ```

   It opens on http://localhost:8100. `ionic serve --lab` shows it side by side in iOS and Android view (port 8200).

   ![image](https://user-images.githubusercontent.com/81707462/137816430-36286493-969d-447c-b40b-e80446083063.png)

If the products or the slider don't load, the backend is probably not running.

## Features in detail

### Responsive design

Every page works on phones, tablets and desktop screens: the header turns into a compact bar, the product grid changes its number of columns and the slider shows 1 to 4 people depending on the width. The screenshots below are from a phone.

### Slider

The staff slider moves on its own, with names, jobs and pictures that come from the database. If you leave the page and come back, or move it by hand, it keeps sliding.

### Products and search

The catalogue shows every product with its picture and price. The search finds products by name, also when the text is only part of the name; it checks that the search is long enough, tells you when nothing matches and has buttons with suggested searches, like online shops do.

<p>
  <img src="docs/screenshots/search-mobile.jpg" alt="Search results" width="250">
  <img src="docs/screenshots/products-mobile.jpg" alt="All products" width="250">
</p>

### Login

The login checks the username and password and shows an alert when they are wrong. Sample user: `admin` / `1234`.

<p>
  <img src="docs/screenshots/login-mobile.jpg" alt="Login" width="250">
</p>

### Admin area

After logging in, the side menu gives access to the product and employee management. Both lists can be edited from the app: new items, changes and deletions (with a confirmation) go straight to the database through the API.

The form validates every field (for example, the price must be a number) and shows a preview of the picture. Pictures can be uploaded from the computer or phone, chosen from the existing ones, or linked with a URL.

<p>
  <img src="docs/screenshots/admin-menu-mobile.jpg" alt="Admin side menu" width="250">
  <img src="docs/screenshots/admin-products-mobile.jpg" alt="Editing a product" width="250">
  <img src="docs/screenshots/admin-employees-mobile.jpg" alt="Employee management" width="250">
</p>

### Prototype vs final version

I tried to stay close to the prototype, but I couldn't resist a few improvements. The product search was not in the prototype.

![image](https://user-images.githubusercontent.com/81707462/137820954-ae003301-1d93-4fad-a277-adfbd947189e.png)

## Known limitations

This is a learning project meant to run locally, so some parts are simplified on purpose:

- **The login only lives in the frontend**, and the `/admin` page is not protected by a route guard. The API has no authentication, so anyone who can reach the backend can change the data or upload pictures. A real deployment would need authentication in the backend (for example Spring Security) and a limit on uploads.
- Uploaded pictures that are replaced or never saved stay in the `uploads/` folder.

## Resources

- [Ionic components documentation](https://ionicframework.com/docs/components): the main reference for the frontend.
- [Ionic form validation with reactive forms](https://remotestack.io/ionic-form-validation-with-reactive-forms-example/).
