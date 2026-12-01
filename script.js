const phones = [
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
  {
    name_phone: "iPhone 9",
    dec_phone: "An apple mobile which is nothing like apple",
    price_now: "477.85$",
    price_before: "549$",
  },
];

console.log(phones.length);

const container = document.getElementById("cards-container");
for (let i = 0; i < phones.length; i++) {
  container.innerHTML += `
    <div class="card" >
      <img src="./assets/images/Rectangle.png" class="card-img-top" alt="product">
      <div class="card-body">
        <h5 class="card-title fw-bold">${phones[i].name_phone}</h5>
        <p class="card-desc fw-bold">${phones[i].dec_phone}</p>
        <h6>
          <span class="price_now fw-bold">${phones[i].price_now}</span>
          <span class="price_before fw-bold">${phones[i].price_before}</span>
        </h6>
   <div class= "d-flex gap-2">
        <a href="#" class= "add btn   w-75"><i class="fa-solid fa-bag-shopping"></i>Add to cart</a>
        <a href="#" class="love btn    w-25"><i class="fa-regular fa-heart"></i></a>
        </div>
      </div>
    </div>
  `;
}
