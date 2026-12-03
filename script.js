// An array stores all the products in one variable, so I don't need a separate variable for each item.
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples", "Cheese"];

console.log("Store Inventory:");

// The loop starts at index 0 because arrays count from zero, so inventory[0] is the first product.
// The condition i < inventory.length keeps the loop running until every item has been shown.
// After each pass, i++ moves the counter to the next product, and the loop stops when i equals the length.
for (let i = 0; i < inventory.length; i++) {
    console.log(inventory[i]);
}