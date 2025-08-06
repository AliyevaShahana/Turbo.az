const cards = document.querySelector(".cards");
let favsArr = JSON.parse(localStorage.getItem("favsArr"));
console.log(favsArr);

function getCards() {
  favsArr.forEach((item, i) => {
    cards.innerHTML += `
            <div class=" relative card w-[220px] border rounded-xl ">

        <div class="absolute top-3 right-3 text-xl text-[crimson] "> 
            <i onclick="deleteFavs('${i}',this)" class="fa-heart fa-solid"></i></div> 

          <div class=" image">

            <img class=" object-cover object-center w-full h-50 rounded-t-xl" src="${item.images}" alt="">
          </div>
          <div class="content p-2">
            <p class="price ">${item.price} AZN</p>
            <p class="price">${item.brand},${item.model}  </p>
            <p class="price">${item.year} km</p>
            <p class="price">${item.city}</p>
          </div>
        </div>`;
  });
}
getCards();

function deleteFavs(index, elem) {
  favsArr.splice(index, 1);
  localStorage.setItem("favsArr", JSON.stringify(favsArr));
  elem.parentElement.parentElement.remove();
}
