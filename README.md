# Menu Management Backend

A Node.js backend server for managing restaurant menus with categories, subcategories, and items.

## Features

- Create, Read, Update operations for Categories, SubCategories, and Items
- Search items by name
- Hierarchical menu structure (Category → SubCategory → Items)
- Tax management with inheritance from parent categories
- MongoDB database for data persistence

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or a connection string to a MongoDB instance)

## Installation

1. Clone the repository or download the project files

2. Navigate to the project directory:
```bash
cd Assignment
```

3. Install dependencies:
```bash
npm install
```

4. Configure environment variables:
   - Open the `.env` file
   - Update `MONGODB_URI` if needed (default is `mongodb://localhost:27017/menu_management`)
   - Update `PORT` if needed (default is 3000)

5. Make sure MongoDB is running on your system:
```bash
mongod
```

## Running the Application

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Categories

#### Create Category
- **POST** `/api/categories`
- **Body**:
```json
{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Hot and cold beverages",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

#### Get All Categories
- **GET** `/api/categories`

#### Get Category by ID or Name
- **GET** `/api/categories/:identifier`
- Example: `/api/categories/Beverages` or `/api/categories/60d5ec49f1b2c72b8c8e4f1a`

#### Edit Category
- **PUT** `/api/categories/:id`
- **Body**: Any fields to update

### SubCategories

#### Create SubCategory
- **POST** `/api/subcategories`
- **Body**:
```json
{
  "name": "Coffee",
  "image": "https://example.com/coffee.jpg",
  "description": "Various coffee options",
  "categoryId": "60d5ec49f1b2c72b8c8e4f1a",
  "taxApplicability": true,
  "tax": 5
}
```
Note: If `taxApplicability` and `tax` are not provided, they inherit from the parent category.

#### Get All SubCategories
- **GET** `/api/subcategories`

#### Get SubCategories by Category
- **GET** `/api/subcategories/category/:categoryId`

#### Get SubCategory by ID or Name
- **GET** `/api/subcategories/:identifier`

#### Edit SubCategory
- **PUT** `/api/subcategories/:id`
- **Body**: Any fields to update

### Items

#### Create Item
- **POST** `/api/items`
- **Body**:
```json
{
  "name": "Cappuccino",
  "image": "https://example.com/cappuccino.jpg",
  "description": "Classic Italian coffee",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "categoryId": "60d5ec49f1b2c72b8c8e4f1a",
  "subCategoryId": "60d5ec49f1b2c72b8c8e4f1b"
}
```
Note: `totalAmount` is automatically calculated as `baseAmount - discount`

#### Get All Items
- **GET** `/api/items`

#### Get Items by Category
- **GET** `/api/items/category/:categoryId`

#### Get Items by SubCategory
- **GET** `/api/items/subcategory/:subCategoryId`

#### Search Items by Name
- **GET** `/api/items/search/:name`
- Example: `/api/items/search/coffee`

#### Get Item by ID or Name
- **GET** `/api/items/:identifier`

#### Edit Item
- **PUT** `/api/items/:id`
- **Body**: Any fields to update
- Note: `totalAmount` is recalculated automatically if `baseAmount` or `discount` is updated

## Testing with Postman

1. Import the endpoints into Postman
2. Set the base URL to `http://localhost:3000`
3. Test the endpoints in this order:
   - Create a Category
   - Create a SubCategory under that Category
   - Create an Item under the SubCategory
   - Test GET, PUT, and SEARCH operations

## Project Structure

```
Assignment/
├── models/
│   ├── Category.js
│   ├── SubCategory.js
│   └── Item.js
├── routes/
│   ├── categoryRoutes.js
│   ├── subcategoryRoutes.js
│   └── itemRoutes.js
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Database Schema

### Category
- name (String, required, unique)
- image (String, required)
- description (String, required)
- taxApplicability (Boolean)
- tax (Number)
- taxType (String: 'percentage' or 'fixed')

### SubCategory
- name (String, required)
- image (String, required)
- description (String, required)
- taxApplicability (Boolean, inherits from category)
- tax (Number, inherits from category)
- categoryId (ObjectId, reference to Category)

### Item
- name (String, required)
- image (String, required)
- description (String, required)
- taxApplicability (Boolean)
- tax (Number)
- baseAmount (Number, required)
- discount (Number)
- totalAmount (Number, auto-calculated)
- categoryId (ObjectId, reference to Category)
- subCategoryId (ObjectId, reference to SubCategory)

## Assignment Questions

### Which database you have chosen and why?

I chose **MongoDB** for this project because:
- It's flexible with schema changes, which is helpful when building a menu system that might need modifications
- The menu structure (categories, subcategories, items) fits well with MongoDB's document-based approach
- Mongoose makes it easy to define relationships between categories, subcategories, and items
- It's lightweight and easy to set up for development and testing

### 3 things that you learned from this assignment?

1. **Hierarchical Data Modeling**: I learned how to structure related data with parent-child relationships and how to handle data inheritance (like tax details flowing from category to subcategory)

2. **API Design Patterns**: Designing RESTful APIs that can handle different types of queries (by ID, by name, searching) taught me about flexible endpoint design

3. **Mongoose Population**: Understanding how to use `.populate()` to retrieve related documents made it clear how to work with references in MongoDB effectively

### What was the most difficult part of the assignment?

The most challenging part was handling the tax inheritance logic where subcategories should automatically inherit tax settings from their parent category if not explicitly provided. Making sure this worked correctly during creation and also maintaining data consistency when categories are updated required careful thinking about the data flow.

### What you would have done differently given more time?

1. **Validation Layer**: Add more robust input validation using a library like Joi or express-validator
2. **Authentication**: Implement user authentication and authorization for different roles (admin, manager)
3. **Image Upload**: Instead of just storing URLs, implement actual image upload functionality with services like AWS S3
4. **Caching**: Add Redis caching for frequently accessed categories and items to improve performance
5. **Testing**: Write unit tests and integration tests using Jest or Mocha
6. **Pagination**: Implement pagination for GET all endpoints to handle large datasets efficiently

## License

ISC
