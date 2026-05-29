//Task 1: Print All Products
//Fetch all products and print them.

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      console.log("Title :", product.title);
      console.log("Price :", product.price);
      console.log("-------------------");
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });

//Task 2: Print Only Product Titles

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      console.log(product.title);
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });

// Task 3: Print Total Products

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    console.log("Total Products :", products.length);
  })
  .catch(error => {
    console.log("Error:", error);
  });

//Task 4: Print All Categories

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      console.log(product.category);
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });

//Task 5: Print Products Above $50

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    let expensiveProducts = products.filter(product => product.price > 50);

    expensiveProducts.forEach(product => {
      console.log("Title :", product.title);
      console.log("Price :", product.price);
      console.log("-------------------");
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });

//Task 6: Print Products Below $50
//Use:
//filter()

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    let cheapProducts = products.filter(product => product.price < 50);

    cheapProducts.forEach(product => {
      console.log("Title :", product.title);
      console.log("Price :", product.price);
      console.log("-------------------");
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });   

// Task 7: Find First Product Above $100
//Use:
//find()

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    let product = products.find(product => product.price > 100);

    console.log("Title :", product.title);
    console.log("Price :", product.price);
  })
  .catch(error => {
    console.log("Error:", error);
  });

//Task 8: Search Product
//let searchText = "shirt";
//Find matching products.
//Use:
//includes()
//filter()

let products = [
  "Shirt",
  "T-Shirt",
  "Jeans",
  "Shoes",
  "Formal Shirt"
];

let searchText = "shirt";

// Find matching products
let result = products.filter(product =>
  product.toLowerCase().includes(searchText.toLowerCase())
);

console.log(result);

//Task 9: Count Electronics Products
 products = [
  { name: "Laptop", category: "Electronics" },
  { name: "Shirt", category: "Fashion" },
  { name: "Mobile", category: "Electronics" },
  { name: "Shoes", category: "Fashion" },
  { name: "Headphones", category: "Electronics" }
];

// Count Electronics Products
let electronicsCount = products.filter(
  product => product.category === "Electronics"
).length;

console.log("Electronics Products Count:", electronicsCount);

//Task 10: Print Highest Price Product
//Use:
//sort()

 products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 25000 },
  { name: "Headphones", price: 3000 },
  { name: "Smart TV", price: 60000 }
];

// Sort by price in descending order
products.sort((a, b) => b.price - a.price);

// Print highest price product
console.log(products[0]);

//Task 11: Print Lowest Price Product
//Use:
//sort()

 products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 25000 },
  { name: "Headphones", price: 3000 },
  { name: "Smart TV", price: 60000 }
];

// Sort by price in ascending order
products.sort((a, b) => a.price - b.price);

// Print lowest price product
console.log(products[0]);

//Task 12: Calculate Total Price of All Products
//Use:
//reduce()

 products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 25000 },
  { name: "Headphones", price: 3000 },
  { name: "Smart TV", price: 60000 }
];

// Calculate total price
let totalPrice = products.reduce((total, product) => {
  return total + product.price;
}, 0);

console.log("Total Price:", totalPrice);

//Task 13: Calculate Average Product Price

 products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 25000 },
  { name: "Headphones", price: 3000 },
  { name: "Smart TV", price: 60000 }
];

// Calculate total price
 totalPrice = products.reduce(
  (total, product) => total + product.price,
  0
);

// Calculate average price
let averagePrice = totalPrice / products.length;

console.log("Average Product Price:", averagePrice);

//Task 14: Print Product With Highest Rating

 products = [
  { title: "Laptop", rating: 4.5 },
  { title: "Mobile", rating: 4.9 },
  { title: "Headphones", rating: 4.2 },
  { title: "Smart TV", rating: 4.7 }
];

// Sort by rating (highest to lowest)
products.sort((a, b) => b.rating - a.rating);

// Print highest rated product
console.log("Title :", products[0].title);
console.log("Rating :", products[0].rating);

//Task 15: Print Product With Lowest Rating

 products = [
  { title: "Laptop", rating: 4.5 },
  { title: "Mobile", rating: 2.1 },
  { title: "Headphones", rating: 4.2 },
  { title: "Smart TV", rating: 4.7 }
];

// Sort by rating (lowest to highest)
products.sort((a, b) => a.rating - b.rating);

// Print lowest rated product
console.log("Title :", products[0].title);
console.log("Rating :", products[0].rating);

//Task 16: Category Wise Product Count
//Use:
//reduce()

 products = [
  { category: "electronics" },
  { category: "electronics" },
  { category: "electronics" },
  { category: "electronics" },
  { category: "electronics" },
  { category: "electronics" },

  { category: "jewelery" },
  { category: "jewelery" },
  { category: "jewelery" },
  { category: "jewelery" },

  { category: "men's clothing" },
  { category: "men's clothing" },
  { category: "men's clothing" },
  { category: "men's clothing" },

  { category: "women's clothing" },
  { category: "women's clothing" },
  { category: "women's clothing" },
  { category: "women's clothing" },
  { category: "women's clothing" },
  { category: "women's clothing" }
];

let categoryCount = products.reduce((acc, product) => {
  acc[product.category] = (acc[product.category] || 0) + 1;
  return acc;
}, {});

for (let category in categoryCount) {
  console.log(category + " : " + categoryCount[category]);
}

//Task 17: Create Discounted Products
//Apply 10% discount.
//Use:
//map()

 products = [
  { title: "Laptop", price: 50000 },
  { title: "Mobile", price: 25000 },
  { title: "Headphones", price: 3000 }
];

// Apply 10% discount
let discountedProducts = products.map(product => ({
  title: product.title,
  oldPrice: product.price,
  newPrice: product.price * 0.9
}));

console.log(discountedProducts);

//Task 18: Sort Products Low To High
//Use:
//sort((a,b)=>a.price-b.price)

 products = [
  { title: "Laptop", price: 50000 },
  { title: "Mobile", price: 25000 },
  { title: "Headphones", price: 3000 },
  { title: "Smart TV", price: 60000 }
];

// Sort products from low price to high price
products.sort((a, b) => a.price - b.price);

console.log(products);

//Task 19: Sort Products High To Low
//Use:
//sort((a,b)=>b.price-a.price)

 products = [
  { title: "Laptop", price: 50000 },
  { title: "Mobile", price: 25000 },
  { title: "Headphones", price: 3000 },
  { title: "Smart TV", price: 60000 }
];

// Sort products from high price to low price
products.sort((a, b) => b.price - a.price);

console.log(products);

//Task 20: Check Any Product Above $500
//Use:
//some()
 products = [
  { title: "Laptop", price: 900 },
  { title: "Mobile", price: 450 },
  { title: "Headphones", price: 80 },
  { title: "Smart TV", price: 600 }
];

// Check if any product price is above $500
 result = products.some(product => product.price > 500);

console.log(result);

//Task 21: Check All Products Above Rating 3
//Use:
//every()

 products = [
  { title: "Laptop", rating: 4.5 },
  { title: "Mobile", rating: 4.2 },
  { title: "Headphones", rating: 3.8 },
  { title: "Smart TV", rating: 4.7 }
];

// Check if all products have rating above 3
 result = products.every(product => product.rating > 3);

console.log(result);

//Task 22: Print Top 5 Costliest Products

products = [
  { title: "Product A", price: 900 },
  { title: "Product B", price: 850 },
  { title: "Product C", price: 800 },
  { title: "Product D", price: 750 },
  { title: "Product E", price: 700 },
  { title: "Product F", price: 650 },
  { title: "Product G", price: 600 }
];

// Sort by price (high to low)
let topProducts = products
  .sort((a, b) => b.price - a.price)
  .slice(0, 5);

// Print top 5 costliest products
topProducts.forEach(product => {
  console.log(product.title);
});

//Task 23: Print Top 5 Rated Products
//Sort by rating and print first 5.

 products = [
  { title: "Product A", rating: 4.9 },
  { title: "Product B", rating: 4.8 },
  { title: "Product C", rating: 4.7 },
  { title: "Product D", rating: 4.6 },
  { title: "Product E", rating: 4.5 },
  { title: "Product F", rating: 4.3 },
  { title: "Product G", rating: 4.1 }
];

// Sort by rating (high to low)
 topRatedProducts = products
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 5);

// Print top 5 rated products
topRatedProducts.forEach(product => {
  console.log(product.title);
});

//Task 24: Group Products By Category

 products = [
  { title: "Laptop", category: "electronics" },
  { title: "Mobile", category: "electronics" },
  { title: "Gold Ring", category: "jewelery" },
  { title: "Necklace", category: "jewelery" },
  { title: "T-Shirt", category: "men's clothing" },
  { title: "Jeans", category: "men's clothing" }
];

// Group products by category
let groupedProducts = products.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = [];
  }

  acc[product.category].push(product);

  return acc;
}, {});

console.log(groupedProducts);

//Task 25: Convert Product Prices To INR
//Assume:
//1 USD = 85 INR

 products = [
  { title: "Laptop", price: 100 },
  { title: "Mobile", price: 200 },
  { title: "Headphones", price: 50 }
];

// Convert USD to INR
let productsInINR = products.map(product => ({
  title: product.title,
  price: `₹${product.price * 85}`
}));

// Print products
productsInINR.forEach(product => {
  console.log("Title :", product.title);
  console.log("Price :", product.price);
});

//Task 26: Amazon Product Filter
//Conditions:
//Price < 500
//Rating > 4
//Category = electronics

 products = [
  {
    title: "Bluetooth Speaker",
    price: 450,
    rating: 4.5,
    category: "electronics"
  },
  {
    title: "Laptop",
    price: 800,
    rating: 4.7,
    category: "electronics"
  },
  {
    title: "Headphones",
    price: 300,
    rating: 4.2,
    category: "electronics"
  },
  {
    title: "Shirt",
    price: 200,
    rating: 4.8,
    category: "men's clothing"
  }
];

// Filter products
 result = products.filter(product =>
  product.price < 500 &&
  product.rating > 4 &&
  product.category === "electronics"
);

console.log(result);

//Task 27: Best Seller Product
//Find:
//Highest Rating

 products = [
  { title: "Laptop", rating: 4.5 },
  { title: "Mobile", rating: 4.9 },
  { title: "Headphones", rating: 4.2 },
  { title: "Smart TV", rating: 4.7 }
];

// Sort by rating (highest to lowest)
products.sort((a, b) => b.rating - a.rating);

// Best seller product
let bestSeller = products[0];

console.log("Title :", bestSeller.title);
console.log("Rating :", bestSeller.rating);


//Task 28: Product Analytics Dashboard

 products = [
  { title: "Laptop", price: 50000, rating: 4.5, category: "electronics" },
  { title: "Mobile", price: 25000, rating: 4.9, category: "electronics" },
  { title: "Headphones", price: 3000, rating: 4.2, category: "electronics" },
  { title: "Shirt", price: 1500, rating: 4.0, category: "men's clothing" }
];

// Total Products
let totalProducts = products.length;

// Total Categories
let totalCategories = new Set(
  products.map(product => product.category)
).size;

// Highest Price Product
let highestPriceProduct = [...products].sort(
  (a, b) => b.price - a.price
)[0];

// Lowest Price Product
let lowestPriceProduct = [...products].sort(
  (a, b) => a.price - b.price
)[0];

// Average Price
 averagePrice =
  products.reduce((sum, product) => sum + product.price, 0) /
  products.length;

// Best Rated Product
let bestRatedProduct = [...products].sort(
  (a, b) => b.rating - a.rating
)[0];

console.log("Total Products :", totalProducts);
console.log("Total Categories :", totalCategories);
console.log("Highest Price Product :", highestPriceProduct.title);
console.log("Lowest Price Product :", lowestPriceProduct.title);
console.log("Average Price :", averagePrice);
console.log("Best Rated Product :", bestRatedProduct.title);

//Task 29: Inventory Report

 products = [
  { title: "Laptop", price: 50000, category: "electronics" },
  { title: "Mobile", price: 25000, category: "electronics" },
  { title: "Gold Ring", price: 15000, category: "jewelery" },
  { title: "Shirt", price: 1200, category: "men's clothing" },
  { title: "Jeans", price: 1800, category: "men's clothing" },
  { title: "Dress", price: 2200, category: "women's clothing" }
];

// Expensive Products (> 10000)
let expensiveProducts = products.filter(
  product => product.price > 10000
);

// Affordable Products (<= 10000)
let affordableProducts = products.filter(
  product => product.price <= 10000
);

// Category Counts
let electronics = products.filter(
  product => product.category === "electronics"
).length;

let jewellery = products.filter(
  product => product.category === "jewelery"
).length;

let mensClothing = products.filter(
  product => product.category === "men's clothing"
).length;

let womensClothing = products.filter(
  product => product.category === "women's clothing"
).length;

console.log("Expensive Products :", expensiveProducts.length);
console.log("Affordable Products :", affordableProducts.length);
console.log("Electronics :", electronics);
console.log("Jewellery :", jewellery);
console.log("Mens Clothing :", mensClothing);
console.log("Womens Clothing :", womensClothing);





