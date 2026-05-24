// Ambil elemen
const cartList = document.getElementById("cart-list");
const totalPrice = document.getElementById("total-price");
const buyButtons = document.querySelectorAll(".product-button");
const whatsappButton = document.querySelector(".contact-box a");

// Array keranjang
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Format rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID").format(number);
}

// Simpan ke localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Render keranjang
function renderCart() {
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${item.name}</span>
            <div>
                Rp ${formatRupiah(item.price)}
                <button class="delete-btn" data-index="${index}">
                    ❌
                </button>
            </div>
        `;

        cartList.appendChild(li);
    });

    totalPrice.textContent = `Total: Rp ${formatRupiah(total)}`;

    saveCart();

    updateWhatsappLink();

    document.querySelectorAll(".delete-btn").forEach(button => {
        button.addEventListener("click", () => {
            const index = button.dataset.index;

            cart.splice(index, 1);

            renderCart();
        });
    });
}

// Tambah produk
buyButtons.forEach(button => {
    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart.push({
            name,
            price
        });

        renderCart();
    });
});

// Update link WhatsApp
function updateWhatsappLink() {

    const nomorWA = "628123456789"; // GANTI DENGAN NOMOR ASLI

    if (cart.length === 0) {
        whatsappButton.href = "#";
        return;
    }

    let pesan = "Halo StreetVibe, saya ingin memesan:%0A%0A";

    let total = 0;

    cart.forEach((item, index) => {
        pesan += `${index + 1}. ${item.name} - Rp ${formatRupiah(item.price)}%0A`;
        total += item.price;
    });

    pesan += `%0A💰 Total: Rp ${formatRupiah(total)}`;

    whatsappButton.href =
        `https://wa.me/${nomorWA}?text=${pesan}`;

    whatsappButton.target = "_blank";
}

// Jalankan saat halaman dibuka
renderCart();