const dataTransaksi = [
    { id: "101", costumer: "Abi", status: "Success", total: 300000 },
    { id: "102", costumer: "Umi", status: "Pending", total: 250000 },
    { id: "103", costumer: "Sabi", status: "Success", total: 400000 },
    { id: "104", costumer: "Lubi", status: "Cancel", total: 100000 },
    { id: "105", costumer: "Lusi", status: "Success", total: 350000}
]

function getOrderByStatus(dataTransaksi, status) {
    const hasil = [];
    for (let i = 0; i < dataTransaksi.length; i++) {
        if (dataTransaksi[i].status === status) {
            hasil.push(dataTransaksi[i]);
        }
    }
    return hasil;
}

const hasil = getOrderByStatus(dataTransaksi, "Success");

console.log(hasil);