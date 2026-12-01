/*
Imagine you're building an online shopping website. You have a list of products, and you need to display only the products that cost less than ₹1,000.

Write a JavaScript program that filters the products by price and then displays only their names.
Requirements
1. Create an array named products.
2. Add at least five product objects.
3. Each object must contain name, price, and category.
4. Use filter() with an arrow function to select products priced below ₹1,000.
5. Use map() to extract the names of the filtered products.
6. Print the final array using console.log().
*/

const products = [
    {
        name : 'Product A',
        price : 2000,
        category : 'A',
    },
    {
        name : 'Product B',
        price : 1000,
        category : 'B',
    },
    {
        name : 'Product C',
        price : 200,
        category : 'A',
    },
    {
        name : 'Product D',
        price : 850,
        category : 'B',
    },
    {
        name : 'Product E',
        price : 5000,
        category : 'A',
    }
];

const selectedProducts = products.filter(
    product => product.price < 1000
);

const displayProduct = selectedProducts.map(
    nameOfProduct => nameOfProduct.name
)

const categorizedProducts = products.filter(
    product => product.category === 'A'
);

const displayCategory = categorizedProducts.map(
    categorizedProduct => ({
    categorizedProductName : categorizedProduct.name,
    categorizedProductCategory : categorizedProduct.category,
    })
        
);

console.log(displayProduct);
console.log(displayCategory);