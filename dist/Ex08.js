function calculateOrderTotal(order) {
    let total = 0;
    order.items.forEach(item => {
        total += item.product.price * item.quantity;
    });
    return total;
}
function printOrder(order) {
    console.log(`Don hang: #${order.orderId}`);
    console.log(`Khach hang: ${order.customerName}`);
    console.log("San pham:");
    order.items.forEach(item => {
        const name = item.product.name;
        const quantity = item.quantity;
        const total = item.product.price * quantity;
        console.log(`- ${name} × ${quantity} → ${total.toLocaleString("vi-VN")} VND`);
    });
    const totalAmount = calculateOrderTotal(order);
    console.log(`Total: ${totalAmount.toLocaleString("vi-VN")} VND`);
    if (order.note) {
        console.log(`Node: ${order.note}`);
    }
}
const shirt = { id: "1", name: "So mi", price: 250000 };
const pants = { id: "2", name: "Quan tay", price: 400000 };
const order = {
    orderId: "ORD001",
    customerName: "Nguyen A",
    items: [
        {
            product: shirt,
            quantity: 2
        },
        {
            product: pants,
            quantity: 1
        },
    ],
    note: "Giao sau 18h",
};
printOrder(order);
export {};
