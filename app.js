

const menu = [
  {
    id: 1,
    title: "Tteokbokki",
    category: "Korea",
    price: "10.99",
    img: "images/tteokbokki.png",
    desc: "Spicy rice cakes, serving with fish cake."
  },
  {
    id: 2,
    title: "Chicken Ramen",
    category: "Japan",
    price: "7.99",
    img: "images/Ramen.png",
    desc: "Chicken noodle soup, serving with vegetables such as soy bean, green onion. Optional egg."
  },
  {
    id: 3,
    title: "Bibimbap",
    category: "Korea",
    price: "8.99",
    img: "images/Bimbimbap.png",
    desc: "Boiling vegetables, serving with special hot sauce."
  },
  {
  id: 4,
  title: "Dan Dan Main",
  category: "China",
  price: "10.00",
  img: "images/Dan Dan .jpeg",
  desc: "Spicy Sichuan noodles with ground meat, bok choy, and green onion."
},
{
  id: 5,
  title: "Yangzhou Fried Rice",
  category: "China",
  price: "9.99",
  img: "images/Yangzhou .png",
  desc: "Golden fried rice with shrimp and scallions, a timeless classic from Jiangsu’s culinary tradition."
},
{
  id: 6,
  title: "Onigiri",
  category: "Japan",
  price: "4.99",
  img: "images/Onigiri.png",
  desc: "Japanese rice ball wrapped in seaweed, filled with savory ingredients like tuna or pickled plum."
},
{
  id: 7,
  title: "Jajangmyeon",
  category: "Korea",
  price: "9.00",
  img: "images/Jajangmyeon.png",
  desc: "Korean black bean noodles topped with diced vegetables, meat, and a sunny-side-up egg."
},
{
  id: 8,
  title: "Ma Yi Shang Shu",
  category: "China",
  price: "12.99",
  img: "images/Ma.jpeg",
  desc: "Hot pepper sauce noodle, serving with soy bean and onion."
},
{
  id: 9,
  title: "Doroyaki",
  category: "Japan",
  price: "3.99",
  img: "images/Doroyaki.jpg",
  desc: "Red bean paste dessert, serving with honey."
}

];


const sectionCenter = document.querySelector('.section-center');

function displayMenuItems(menuArray) {
  let display = menuArray.map(item => {
    return `
      <div class="menu-items col-lg-6 col-sm-12">
        <img src="${item.img}" alt="${item.title}" class="photo">
        <div class="menu-info">
          <div class="menu-title">
            <h4>${item.title}</h4>
            <h4 class="price">${item.price}</h4>
          </div>
          <div class="menu-text">${item.desc}</div>
        </div>
      </div>
    `;
  }).join('');
  sectionCenter.innerHTML = display;
}




const filterBtns = document.querySelectorAll('.btn-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', e => {
    const category = e.currentTarget.dataset.id;
    const menuCategory = category === "All"
      ? menu
      : menu.filter(item => item.category === category);
    displayMenuItems(menuCategory);
  });
});




window.addEventListener('DOMContentLoaded', () => {
  displayMenuItems(menu);
});
