const cards = document.querySelector(".cards");
const brandSel = document.querySelector("#brandSel");
const modelSel = document.querySelector("#modelSel");

const xmark =
 `<svg  class="" width="20px" height="20px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" 
  stroke="#CA1016"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round"
  stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M6 6L18 18M18 6L6 18" stroke="#CA1016" stroke-width="1.272" 
  stroke-linecap="round" stroke-linejoin="round"></path> </g></svg> Sıfırla`;

const brandArr = [xmark, ...new Set(data.map((item) => item.brand))];
let brandFilter = [];

const favsArr = JSON.parse(localStorage.getItem("favsArr")) || [];

function print(data) {
  cards.innerHTML = "";
  data.forEach((item,i) => {
    const findEl = favsArr.find((elem) => elem.id === item.id);

    cards.innerHTML += ` <div class=" relative card w-[220px] border rounded-xl ">

        <div class="absolute top-3 right-3 text-xl text-[crimson] "> 
          <i onclick="addToFavs('${item.id}',this)" class="
          fa-heart ${findEl ? "fa-solid" : "fa-regular"} "></i></div> 

          <div class=" image">

            <img class=" object-cover object-center w-full h-50 rounded-t-xl" src="${
              item.images
            }" alt="">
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
print(data);

function addToFavs(id, elem) {
  const item = data.find((item) => item.id === id);

  item.checkFav = !item.checkFav;
  if (item.checkFav) {
    elem.classList = "fa-heart fa-solid";
  } else {
    elem.classList = "fa-heart fa-regular";
  }

  console.log(item.checkFav);
  console.log(elem.classList);

  const index = favsArr.findIndex((item) => item.id === id);
  if (index > -1) {
    favsArr.splice(index, 1);
  } else {
    favsArr.push(item);
  }

  localStorage.setItem("favsArr", JSON.stringify(favsArr));
}

function show() {
  const brandSelCustom = document.querySelector("#brandSelCustom");

  brandArr.forEach((item) => {
    brandSel.innerHTML += `<option>${item}</option>`;
    brandSelCustom.innerHTML += `<div class="optionItems px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center" 
    data-value="${item === xmark ? (item = "Sıfırla") : item}"> ${item === "Sıfırla" ? (item = xmark) : item}</div>`;
  });

}
show();




function showModel() {
  
  const modelSelCustom = document.querySelector("#modelSelCustom");
  const modelArr = [xmark, ...new Set(brandFilter.map((item) => item.model))];
  
  modelSel.innerHTML = "";
  modelSelCustom.innerHTML = "";
  
  modelArr.forEach((item) => {
    modelSel.innerHTML += `<option>${item}</option>`;
    modelSelCustom.innerHTML += `<div class="optionItems px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center" 
    data-value="${item === xmark ? (item = "Sıfırla") : item}"> ${item === "Sıfırla" ? (item = xmark) : item}</div>`;
  });
  
  
  const modelContainer = modelSel.closest(".custom-select");
  initCustomSelect(modelContainer)

  
}
showModel();





function selecetBrand() {
  const filtered = data.filter((item) => {
    if (item.brand == brandSel.value) {
      return item;
    }
  });

  if (brandSel.value === "Sıfırla") {
    print(data);
  } else print(filtered);

  brandFilter = filtered;
  showModel();
  // search(brandFilter);
}


function selecetModel() {
  
  const filtered = brandFilter.filter((item) => {
    if (item.model === modelSel.value) {
      return item;
    }
  });
  
  if (modelSel.value === "Sıfırla") {
    print(brandFilter);
  } else print(filtered);
}





function initCustomSelect(container) {

  const realSelect = container.querySelector(".real-select");
  const customSelected = container.querySelector(".custom-selected");
  const customOptions = container.querySelector(".custom-options");
  const optionItems = container.querySelectorAll(".optionItems");
  const marka = container.querySelector(".marka");
  const markaAdi = container.querySelector(".markaAdi");
  const openSelIcon = container.querySelector(".openSelIcon");

  const placeholderText = container.dataset.placeholder || "Sıfırla";
  const labelText = container.dataset.label || "";

  customSelected.placeholder = placeholderText;
  marka.textContent = labelText;

  customSelected.addEventListener("click", () => {
    marka.classList.add("hidden");
    markaAdi.classList.add("hidden");
    customOptions.classList.toggle("hidden");
    openSelIcon.classList.toggle("rotate-[180deg]");

    if (realSelect.value === "Sıfırla") {
      customSelected.placeholder = `${placeholderText} yazın...`;
    } else {
      customSelected.placeholder = realSelect.value;
    }

  });

  optionItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (customSelected.disabled) return;
      realSelect.value = item.dataset.value;
      markaAdi.textContent = item.dataset.value;

      markaAdi.classList.remove("hidden");
      marka.classList.remove("hidden");
      customSelected.placeholder = "";
      customOptions.classList.add("hidden");
      openSelIcon.classList.remove("rotate-[180deg]");

      optionItems.forEach((item) => item.classList.remove("text-[crimson]"));
      item.classList.add("text-[crimson]");

      if (item.dataset.value == "Sıfırla") {
        markaAdi.classList.add("hidden");
        marka.classList.add("hidden");
        customSelected.placeholder = placeholderText;
        item.classList.add("text-black");
      }

      const nextSelect = container.nextElementSibling;
      if (
        nextSelect &&
        nextSelect.classList.contains("custom-select") &&
        item.dataset.value !== "Sıfırla"
      ) {
        const nextInput = nextSelect.querySelector(".custom-selected");
        const nextReal = nextSelect.querySelector(".real-select");
        nextInput.disabled = false;
        nextReal.disabled = false;
        nextInput.classList.remove("opacity-50", "pointer-events-none");
      }
       if (realSelect.id === "brandSel") {
         selecetBrand();
       } else if (realSelect.id === "modelSel") {
         selecetModel();
       }

    });
  });

  document.addEventListener("click", function (e) {
    if (
      !customSelected.contains(e.target) &&
      !customOptions.contains(e.target)   
    ) {
      customOptions.classList.add("hidden");
      openSelIcon.classList.remove("rotate-[180deg]");
      
      if (realSelect.value === "Sıfırla") {
        customSelected.placeholder = placeholderText;
      } else {
        customSelected.placeholder = "";
        markaAdi.classList.remove("hidden");
        marka.classList.remove("hidden");
      }
    }
  });
}

document.querySelectorAll(".custom-select").forEach(initCustomSelect);
