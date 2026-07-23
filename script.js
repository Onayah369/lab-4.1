function formatFullName(firstName, lastName) {

    if (!firstName || !lastName) {
        return "Invalid name input.";
    }

    firstName =
        firstName.charAt(0).toUpperCase() +
        firstName.slice(1).toLowerCase();

    lastName =
        lastName.charAt(0).toUpperCase() +
        lastName.slice(1).toLowerCase();

    return `${lastName}, ${firstName}`;
}


console.log(formatFullName("john", "doe"));
console.log(formatFullName("", "doe"));



// Task 2 + Task 4: Calculate Total Cost

function calculateTotalCost(price, quantity, taxRate, discount = 0) {

    if (
        typeof price !== "number" ||
        typeof quantity !== "number" ||
        typeof taxRate !== "number" ||
        typeof discount !== "number"
    ) {
        return "Invalid input.";
    }


    let subtotal = (price * quantity) - discount;

    let totalCost = subtotal * (1 + taxRate);

    return totalCost;
}


console.log(calculateTotalCost(20, 3, 0.07));
console.log(calculateTotalCost(20, 3, 0.07, 10));



// Task 3: Conditional Logic

function checkEligibility(age, isEmployed) {

    if (age > 18 && isEmployed) {
        return "Eligible";
    }

    if (age > 18 && !isEmployed) {
        return "Conditionally eligible";
    }

    return "Not eligible";
}


console.log(checkEligibility(25, true));
console.log(checkEligibility(25, false));
console.log(checkEligibility(16, true));