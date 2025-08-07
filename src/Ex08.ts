type Product = {
    readonly id: string;
    name: string;
    price: number;
};

type OrderItem = {
    product: Product;
    quantity: number;
};

type Order = {
    orderId: string;
    customerName: string;
    items: OrderItem[];
    note?: string;
};

function calculateOrderTotal(order: Order): number {
    let total = 0;
    order.items.forEach(item => {
      total += item.product.price * item.quantity;
    });
    return total;
}

function printOrder(order: Order): void {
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

const shirt: Product = { id: "1", name: "So mi", price: 250000 };
const pants: Product = { id: "2", name: "Quan tay", price: 400000 };
const order: Order = {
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

