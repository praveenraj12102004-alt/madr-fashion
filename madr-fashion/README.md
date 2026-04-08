# MADR FASHION BRAND — Full Stack E-Commerce

Premium Men's T-Shirt E-Commerce Website | Tamil Nadu, India  
**Orders via WhatsApp: +91 86081 54450**

---

## 🗂️ Project Structure

```
madr-fashion/
├── frontend/               ← React.js (Port 3000)
│   ├── src/
│   │   ├── components/     ← Navbar, Footer, ProductCard
│   │   ├── pages/          ← Home, Products, ProductDetail, Customize, About, Contact, Admin
│   │   ├── services/       ← api.js (Axios)
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/                ← Spring Boot (Port 8080)
│   ├── src/main/java/com/madr/
│   │   ├── controller/     ← ProductController, ContactController, CustomOrderController
│   │   ├── service/        ← ProductService, ContactService
│   │   ├── repository/     ← JPA Repositories
│   │   ├── model/          ← Product, Contact, CustomOrder
│   │   ├── config/         ← CorsConfig
│   │   └── MadrFashionApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── database/
    └── schema.sql
```

---

## ⚙️ Prerequisites

Install these before starting:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | https://nodejs.org |
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/mysql |
| MySQL Workbench | Any | https://dev.mysql.com/downloads/workbench |
| VS Code | Any | https://code.visualstudio.com |

---

## 🚀 Installation & Setup

### STEP 1: Setup MySQL Database

1. Open **MySQL Workbench**
2. Connect to your local MySQL server (default: root / root)
3. Open a new SQL tab
4. Copy and paste the entire contents of `database/schema.sql`
5. Execute (Ctrl+Enter or ⚡ button)
6. You should see: `madr_fashion` database with 3 tables and 6 sample products

> **If your MySQL password is different from "root":**  
> Edit `backend/src/main/resources/application.properties` and change:
> ```
> spring.datasource.password=YOUR_PASSWORD_HERE
> ```

---

### STEP 2: Start the Backend (Spring Boot)

Open a terminal and run:

```bash
cd madr-fashion/backend
mvn spring-boot:run
```

**First run** downloads dependencies (~2 minutes). Wait for:
```
Started MadrFashionApplication in X.XXX seconds
```

The API is now running at: **http://localhost:8080**

**Test it:**  
Visit http://localhost:8080/api/products in your browser — you should see JSON data.

---

### STEP 3: Start the Frontend (React)

Open a **new terminal** (keep backend running):

```bash
cd madr-fashion/frontend
npm install
npm start
```

React app opens automatically at: **http://localhost:3000**

---

## 🌐 Pages & URLs

| Page | URL |
|------|-----|
| Home | http://localhost:3000/ |
| All Products | http://localhost:3000/products |
| Product Detail | http://localhost:3000/products/:id |
| Customize T-Shirt | http://localhost:3000/customize |
| About Us | http://localhost:3000/about |
| Contact | http://localhost:3000/contact |
| Admin Panel | http://localhost:3000/admin |

**Admin Password:** `madr2024`

---

## 🔌 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products?search=white | Search products |
| GET | /api/products?color=Black | Filter by color |
| GET | /api/products/{id} | Get single product |
| GET | /api/products/new-arrivals | Get new arrivals |
| GET | /api/products/best-sellers | Get best sellers |
| POST | /api/products | Create product |
| PUT | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |

### Contacts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contacts | Submit contact form |
| GET | /api/contacts | Get all contacts |
| GET | /api/contacts/export-excel | Download Excel file |

### Custom Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/custom-orders | Create custom order |
| GET | /api/custom-orders | Get all custom orders |

---

## 📱 WhatsApp Integration

All "Buy Now" and "Order via WhatsApp" buttons open:
```
https://wa.me/918608154450?text=<pre-filled message>
```

**Pre-filled message format:**
```
Hello MADR FASHION BRAND, I want to buy this T-shirt:
Product Name: Classic White Essential
Price: ₹899
Size: M
Color: White
```

---

## 📊 Excel Export

1. Go to **Admin Panel** (http://localhost:3000/admin)
2. Login with password: `madr2024`
3. Click **Contacts** tab
4. Click **Export Excel** button
5. Downloads `madr_contacts.xlsx`

---

## 🗃️ Database Tables

```sql
-- Products table
products (id, name, price, image_url, description, color, 
          category, is_new_arrival, is_best_seller, created_at)

-- Contact form submissions
contacts (id, name, email, whatsapp, address, message, created_at)

-- Custom T-shirt orders
custom_orders (id, name, design_image, custom_text, size, color, created_at)
```

---

## 🎨 Features Checklist

- ✅ Full-width hero banner with animation
- ✅ New Arrivals horizontal scroll section
- ✅ Best Sellers grid section
- ✅ Product filtering (color, price, search)
- ✅ Product detail page with image gallery
- ✅ Size selector
- ✅ WhatsApp Buy Now integration
- ✅ T-shirt customization with live preview
- ✅ Custom color picker (8 colors)
- ✅ Design image upload
- ✅ Custom text on T-shirt
- ✅ WhatsApp order for custom tees
- ✅ Contact form → MySQL database
- ✅ Excel export of contacts
- ✅ Admin panel (add/edit/delete products)
- ✅ Mobile responsive design
- ✅ Smooth scroll animations
- ✅ Loading spinners
- ✅ Search bar in navbar
- ✅ Price & color filters

---

## 🛠️ Troubleshooting

**Backend won't start:**
- Check Java version: `java -version` (needs 17+)
- Check MySQL is running
- Verify password in `application.properties`

**Frontend can't connect to backend:**
- Make sure backend is running on port 8080
- The frontend uses fallback data if backend is offline (for demo purposes)

**MySQL connection error:**
- Open MySQL Workbench → test your connection
- Make sure MySQL service is started
- Windows: Start > Services > MySQL80 > Start

---

## 📞 Business Info

- **Brand:** MADR Fashion Brand
- **Location:** Tamil Nadu, India  
- **WhatsApp:** +91 86081 54450
- **Products:** Men's T-Shirts only
- **Orders:** Via WhatsApp (no payment gateway)
