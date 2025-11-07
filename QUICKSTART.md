# Quick Start Guide

## Starting the Server

1. Make sure MongoDB is running on your system
2. Open terminal and navigate to the project folder
3. Run: `npm start`
4. Server will start at http://localhost:3000

## Testing with Postman

### Option 1: Import Collection
1. Open Postman
2. Click "Import" button
3. Select `Menu_Management_API.postman_collection.json` from the project folder
4. All API endpoints will be loaded

### Option 2: Manual Testing Flow

#### Step 1: Create a Category
**POST** `http://localhost:3000/api/categories`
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
**Save the returned `_id` - you'll need it for creating subcategories**

#### Step 2: Create a SubCategory
**POST** `http://localhost:3000/api/subcategories`
```json
{
  "name": "Coffee",
  "image": "https://example.com/coffee.jpg",
  "description": "Various coffee options",
  "categoryId": "PASTE_CATEGORY_ID_FROM_STEP_1"
}
```
**Save the returned `_id` - you'll need it for creating items**

#### Step 3: Create an Item
**POST** `http://localhost:3000/api/items`
```json
{
  "name": "Cappuccino",
  "image": "https://example.com/cappuccino.jpg",
  "description": "Classic Italian coffee with foam",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "categoryId": "PASTE_CATEGORY_ID_FROM_STEP_1",
  "subCategoryId": "PASTE_SUBCATEGORY_ID_FROM_STEP_2"
}
```

#### Step 4: Test GET Operations

**Get All Categories:**
- **GET** `http://localhost:3000/api/categories`

**Get Category by Name:**
- **GET** `http://localhost:3000/api/categories/Beverages`

**Get All SubCategories:**
- **GET** `http://localhost:3000/api/subcategories`

**Get SubCategories under a Category:**
- **GET** `http://localhost:3000/api/subcategories/category/{categoryId}`

**Get All Items:**
- **GET** `http://localhost:3000/api/items`

**Search Items by Name:**
- **GET** `http://localhost:3000/api/items/search/cappuccino`

#### Step 5: Test EDIT Operations

**Edit Category:**
- **PUT** `http://localhost:3000/api/categories/{categoryId}`
```json
{
  "description": "Updated description",
  "tax": 7
}
```

**Edit SubCategory:**
- **PUT** `http://localhost:3000/api/subcategories/{subCategoryId}`
```json
{
  "description": "Updated subcategory description"
}
```

**Edit Item:**
- **PUT** `http://localhost:3000/api/items/{itemId}`
```json
{
  "baseAmount": 160,
  "discount": 15
}
```

## Sample Data for Testing

### Additional Categories:
```json
{
  "name": "Main Course",
  "image": "https://example.com/maincourse.jpg",
  "description": "Delicious main course items",
  "taxApplicability": true,
  "tax": 8,
  "taxType": "percentage"
}
```

### Additional SubCategories:
```json
{
  "name": "Tea",
  "image": "https://example.com/tea.jpg",
  "description": "Various tea options",
  "categoryId": "YOUR_BEVERAGES_CATEGORY_ID"
}
```

### Additional Items:
```json
{
  "name": "Espresso",
  "image": "https://example.com/espresso.jpg",
  "description": "Strong Italian coffee",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 100,
  "discount": 5,
  "categoryId": "YOUR_BEVERAGES_CATEGORY_ID",
  "subCategoryId": "YOUR_COFFEE_SUBCATEGORY_ID"
}
```

## API Features

✅ Create, Read, Update for Categories, SubCategories, and Items
✅ Get by ID or Name
✅ Search items by name (case-insensitive)
✅ Automatic tax inheritance for subcategories
✅ Automatic total amount calculation for items
✅ Population of related data in responses

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is installed and running
- Check if MongoDB is running on port 27017
- Update MONGODB_URI in .env if using a different connection string

**Port Already in Use:**
- Change the PORT value in .env file
- Make sure no other application is using port 3000

**Module Not Found:**
- Run `npm install` again to install all dependencies
