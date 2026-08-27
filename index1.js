function calculateTotal(products) {
    //gunakan reduce
    //price*stock untuk setiap produk
    const total = products.reduce(
    (sum, item) => sum + item.price*item.qty, 0)

    let totalqty = 0;
    for (let i = 0; i < products.length; i++) {
        //menghitung jumlah beli
        totalqty = totalqty + products[i].qty
        //menampilkan nama barang
        console.log('Nama Barang : ' + products[i].name);
    }

    if (total >= 5000000){
        diskon= total *10 / 100;
    } else{
        diskon = 0;
    }
    totalbayar = total - diskon;

    console.log('Jumlah Beli : '+ totalqty);
    return total

}

const total = calculateTotal([
    {name: "Laptop", price: 7000000, qty: 1},
    {name: "Mouse", price: 150000, qty: 2},
    {name: "Keyboard", price: 300000, qty: 1}
]);


console.log('Subtotal : ' + total);
console.log('Total Bayar : ' + totalbayar)