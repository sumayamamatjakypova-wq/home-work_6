

const calculateTotal = (price, discountPercent) => {
    let discount = price * discountPercent / 100;
    let Total = price - discount;
    return Total;
};

console.log(calculateTotal(12000, 12));
console.log(calculateTotal(14000, 22));
console.log(calculateTotal(19000, 19));
