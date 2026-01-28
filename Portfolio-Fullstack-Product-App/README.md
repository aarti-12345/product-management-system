# Portfolio Full-Stack Product Management App

**Made by:** Aarti Maurya  

A **full-stack learning and portfolio project** built with **React, Node.js, and MySQL**, allowing users to manage **products, categories, and subcategories**, including **image uploads**.  
This project demonstrates **CRUD operations, API integration, and frontend-backend interaction**, ideal for **portfolio, internships, and entry-level full-stack roles**.

**Note:** Features like **pagination, search, and add-to-cart** are implemented in separate repositories (some public, some private).

---

## Key Features ✅

- **Category & Subcategory Management** – Create and view categories and subcategories  
- **Product Management** – Add, update, delete products  
- **Image Uploads** – Multiple product images using Multer  
- **Backend APIs** – Express.js RESTful endpoints  
- **Frontend Integration** – React + Axios  
- **Database** – MySQL  
- **Environment Variables** – `.env` for credentials  

**Additional features (in other repos):** Pagination, search/filter, shopping cart.

---

## Tech Stack

- **Frontend:** React.js, Axios, React Router  
- **Backend:** Node.js, Express.js  
- **Database:** MySQL  
- **File Uploads:** Multer  
- **Other Packages:** dotenv, body-parser, cors  

---

## Project Structure
backend/
├─ server.js
├─ .env # gitignored
└─ upload/ # gitignored

frontend/
├─ src/
│ ├─ App.jsx
│ ├─ InsertProduct.jsx
│ ├─ Category.jsx
│ ├─ Subcategory.jsx
│ ├─ Fetchdata.jsx
│ └─ ... other components

├── docs/
│   ├── db/
│   │   ├── category.png
│   │   ├── product-table.png
│   │   ├── subcategory.png
│   │   └── schema.sql
│   └── frontend/
│       ├── fetch3.png
│       ├── frontinsert.png
│       └── frontscreen.png
├── README.md



### Database Schema

The schema.sql file contains a simplified database structure created for demonstration and portfolio
purposes only.

It does not represent the full production database and excludes sensitive or internal fields.

---

## Setup & Run

1. **Clone the repo:**
```bash
git clone <repo-url>


Backend:

cd backend
npm install
cp .env.example .env   # add MySQL credentials
node server.js


Frontend:

cd frontend
npm install
npm start


Frontend: http://localhost:3000

Backend: http://localhost:8000

Skills Demonstrated

. Full-stack application development

. Frontend-backend integration

. File upload handling

. MySQL database operations

. Professional project structure for portfolio and job applications
