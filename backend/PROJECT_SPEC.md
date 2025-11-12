
---

## ⚙️ TECH STACK

| Layer | Technology |
|--------|-------------|
| **Runtime** | Node.js (v18+) |
| **Framework** | Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (JSON Web Token) |
| **Validation** | Zod schema validation |
| **Hashing** | bcryptjs |
| **Environment Variables** | dotenv |
| **Logging & Error Handling** | Built-in middleware + Custom `errorMiddleware.js` |
| **API Testing** | Postman / Thunder Client |
| **Deployment** | Vercel (frontend) + Render / Railway / AWS (backend) |
| **Version Control** | Git + GitHub |
| **Package Manager** | npm |

---

## 🧱 PROJECT STRUCTURE

```

ecommerce/
┣ backend/
┃ ┣ config/
┃ ┃ ┗ db.js
┃ ┣ controllers/
┃ ┃ ┣ adminController.js
┃ ┃ ┣ authController.js
┃ ┃ ┣ orderController.js
┃ ┃ ┣ productController.js
┃ ┃ ┗ userController.js
┃ ┣ middleware/
┃ ┃ ┣ asyncHandler.js
┃ ┃ ┣ auth.js
┃ ┃ ┣ errorHandler.js
┃ ┃ ┣ errorMiddleware.js
┃ ┃ ┗ validate.js
┃ ┣ models/
┃ ┃ ┣ Order.js
┃ ┃ ┣ Product.js
┃ ┃ ┗ User.js
┃ ┣ node_modules/
┃ ┃ ┣ .bin/
┃ ┃ ┣ @mongodb-js/
┃ ┃ ┣ @types/
┃ ┃ ┣ accep
.....
┃ ┃ ┣ zod/
┃ ┃ ┗ .package-lock.json
┃ ┣ routes/
┃ ┃ ┣ adminRoutes.js
┃ ┃ ┣ authRoutes.js
┃ ┃ ┣ orderRoutes.js
┃ ┃ ┗ productRoutes.js
┃ ┣ schemas/
┃ ┣ seeds/
┃ ┃ ┗ seed.js
┃ ┣ services/
┃ ┃ ┗ userService.js
┃ ┣ utils/
┃ ┃ ┗ generateToken.js
┃ ┣ validators/
┃ ┃ ┗ userValidation.js
┃ ┣ .env.example
┃ ┣ .gitignore
┃ ┣ package-lock.json
┃ ┣ package.json
┃ ┣ PROJECT_SPEC.md
┃ ┣ README.md
┃ ┗ server.js
````

---

## **🗄️ DATABASE SCHEMA (MongoDB + Mongoose)**

### **User**
```js
{
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: Date,
  updatedAt: Date
}
````

### **Product**

```js
{
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  images: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### **Cart**

```js
{
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: Number
    }
  ],
  updatedAt: Date
}
```

### **Order**

```js
{
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderItems: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: Number
    }
  ],
  totalPrice: Number,
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  deliveryStatus: { type: String, enum: ['processing', 'shipped', 'delivered'], default: 'processing' },
  createdAt: Date
}
```

---

## 🔁 API FLOW (High-Level)


[Client App / Frontend]
        |
        v
[Express.js Routes]
        |
        v
[Controllers]  --->  [Validators (Zod)] --->  [Services] ---> [MongoDB via Mongoose]
        |
        v
[Error Middleware & Responses]


**Example Flow — User Registration:**

1. Request hits `/api/auth/register`
2. Input validated via `Zod` schema (`userValidation.js`)
3. Controller delegates creation logic to `userService.js`
4. Service interacts with MongoDB (`User` model)
5. Controller sends structured JSON response
6. Errors handled by `errorMiddleware.js`

---

## 🔐 AUTHENTICATION & AUTHORIZATION

* **JWT Token** generated using `generateToken.js`
* Token sent in `Authorization` header as `Bearer <token>`
* Middleware (`authMiddleware.js`) decodes token and attaches user to `req.user`
* **Role-Based Access:**

  * Regular user: limited to self operations (cart, checkout)
  * Admin: can manage products, users, and orders

---

## 🧩 CORE DEPENDENCIES

```json
"dependencies": {
  "express": "^4.x",
  "mongoose": "^7.x",
  "bcryptjs": "^2.x",
  "jsonwebtoken": "^9.x",
  "dotenv": "^16.x",
  "zod": "^3.x",
  "morgan": "^1.x",
  "cors": "^2.x"
}
```

---

## 🧠 CODING CONVENTIONS

| Category                  | Rule                                                         |
| ------------------------- | ------------------------------------------------------------ |
| **Language Style**        | ES Modules (import/export) only                              |
| **Linting**               | Use Prettier or ESLint (standard config)                     |
| **Async Handling**        | Use `try/catch` + `next(error)` with global error middleware |
| **Validation**            | All request data validated with `Zod` schemas                |
| **Controller Scope**      | Only handle request/response and delegate logic to services  |
| **Service Layer**         | Business logic and DB interactions only                      |
| **Error Handling**        | Use centralized `errorMiddleware.js`                         |
| **Response Format**       | Consistent JSON: `{ message, data?, errors? }`               |
| **Security**              | Use bcrypt for hashing; never log raw passwords or tokens    |
| **Environment Variables** | Defined in `.env` and loaded via `dotenv`                    |
| **Naming Convention**     | camelCase for JS, PascalCase for models/classes              |

---

## 🧪 TESTING CHECKLIST (Manual / Postman)

| Feature        | Method   | Endpoint             | Expected                           |
| -------------- | -------- | -------------------- | ---------------------------------- |
| Register User  | `POST`   | `/api/auth/register` | Creates new user                   |
| Login User     | `POST`   | `/api/auth/login`    | Returns JWT token                  |
| Get Products   | `GET`    | `/api/products`      | List all products                  |
| Create Product | `POST`   | `/api/products`      | Adds product (admin only)          |
| Update Product | `PUT`    | `/api/products/:id`  | Edits product details              |
| Delete Product | `DELETE` | `/api/products/:id`  | Removes product                    |
| Create Order   | `POST`   | `/api/orders`        | Places new order                   |
| Get Orders     | `GET`    | `/api/orders`        | Fetch all (admin) or user-specific |
| Update Order   | `PUT`    | `/api/orders/:id`    | Updates order status               |

---

## 🧰 DATABASE CONFIGURATION

**File:** `config/db.js`

```js
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
```

**.env File Example**

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

---

## 🧾 DEPLOYMENT CHECKLIST

1. Create `.env` with production credentials
2. Connect MongoDB Atlas or remote cluster
3. Enable CORS for frontend origin
4. Deploy backend via Render / Railway / AWS EC2
5. Set `NODE_ENV=production`
6. Connect frontend environment variables (API base URL)

---

## ✅ VERSION CONTROL PRACTICES

* Always commit with clear messages (`feat:`, `fix:`, `refactor:`, `docs:`)
* Create branches for major features:

  * `feature/auth`
  * `feature/cart`
  * `feature/admin`
* Merge through PRs after testing in local or staging

---

## 🧩 FUTURE ENHANCEMENTS (Optional)

* Payment Gateway (Stripe / PayPal)
* Caching Layer (Redis)
* Swagger API Docs
* Email Notifications (Nodemailer)
* CI/CD (GitHub Actions)

---

**End of Backend Specification**

> All backend changes must comply with this document.
> AI tools should always reference this file before generating or refactoring backend code.

```

