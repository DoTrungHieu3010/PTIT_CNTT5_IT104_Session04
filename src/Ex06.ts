type Product = {
    id: string,
    name: string,
    price: number,
    category : {
        id: string,
        name: string
    }
    discount?: number
}

let listProduct: Product[] = [
    {id: "1", name: "Ao so mi", price: 1000000, category: {id: "1", name: "Ao"}, discount: 10},
    {id: "2", name: "Ao polo", price: 950000, category: {id: "1", name: "Ao"}},
    {id: "3", name: "Quan au den", price: 1500000, category: {id: "2", name: "Quan"}, discount: 15}
]

function getFinalPrice(product: Product): number{
    if (product.discount) {
        return product.price - (product.price / 10)
    } else {
        return product.price
    }
}

function printProductInfo(product: Product): void {
    console.log(`
        Ten: ${product.name}
        Gia goc: ${product.price}
        Gia sau khi giam: ${getFinalPrice(product)}
        Danh muc: ${product.category.name}
    `);
}

listProduct.forEach((product) => {
    printProductInfo(product)
})