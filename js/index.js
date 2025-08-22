const cards = document.querySelector(".cards");
const brandSel = document.querySelector("#brandSel");
const modelSel = document.querySelector("#modelSel");

const xmark = `<svg  class="" width="20px" height="20px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" 
  stroke="#CA1016"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round"
  stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M6 6L18 18M18 6L6 18" stroke="#CA1016" stroke-width="1.272" 
  stroke-linecap="round" stroke-linejoin="round"></path> </g></svg> Sıfırla`;

const brandArr = [xmark, ...new Set(data.map((item) => item.brand))];
let brandFilter = [];

const favsArr = JSON.parse(localStorage.getItem("favsArr")) || [];

function print(data) {
  cards.innerHTML = "";
  data.forEach((item, i) => {
    cards.innerHTML += ` 
        <div class="card relative border-0 rounded-lg bg-white w-[230px]">
            <div class="absolute top-1 right-1 text-2xl mycolor   ">
              <i onclick="addToFavs('${item.id}',this)" 
              class="${
                favsArr.find((elem) => elem.id === item.id)
                  ? "fa-solid fa-heart"
                  : "fa-regular fa-heart"
              }"></i>
            </div>
            <div class="absolute flex gap-1 top-2 left-2">
              <div class=" w-[23px] rounded-xl bg-[#76C81C] p-1 ${
                item.barter ? true : "hidden"
              }">
                <img  class="" src="https://site-assets.fontawesome.com/releases/v7.0.0/svgs/light/arrows-retweet.svg" alt="">
              </div>
              <div class=" w-[20px] rounded-xl bg-amber-400 p-1 ${
                item.credit ? true : "hidden"
              }">
                <img class="" src="https://site-assets.fontawesome.com/releases/v7.0.0/svgs/light/percent.svg" alt="">
              </div>
            </div>
            <img class="w-full object-cover object-center border-0 rounded-t-lg h-45" src= "${
              item.images
            }">
            <div class="p-2 leading-5">
              <p class="font-semibold text-lg">${item.price} AZN </p>
              <p class="text-md ">${item.brand}, ${item.model} </p>
              <p class="text-md ">2025, 1.5 L, ${item.year} km</p>
              <p class="text-[13px] text-gray-400">${item.city}</p>
            </div>
        </div>
        `;
  });
}
print(data);

function addToFavs(id, elem) {
  const item = data.find((item) => item.id === id);

  if (elem.className === "fa-solid fa-heart") {
    elem.className = "fa-regular fa-heart";
  } else {
    elem.className = "fa-solid fa-heart";
  }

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
    data-value="${item === xmark ? (item = "Sıfırla") : item}"> ${
      item === "Sıfırla" ? (item = xmark) : item
    }</div>`;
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

// function showModel() {
//   const modelSelCustom = document.querySelector("#modelSelCustom");
//   const modelArr = [xmark, ...new Set(brandFilter.map((item) => item.model))];

//   modelSel.innerHTML = "";
//   modelSelCustom.innerHTML = "";

//   modelArr.forEach((item) => {
//     modelSel.innerHTML += `<option>${item}</option>`;
//     modelSelCustom.innerHTML += `<div class="optionItems px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center" 
//     data-value="${item === xmark ? "Sıfırla" : item}">${
//       item === xmark ? xmark : item
//     }</div>`;
//   });

//   // Yenidən init
//   initCustomSelect(modelSel.closest(".custom-select"));
// }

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

// function initCustomSelect(container) {

//   const realSelect = container.querySelector(".real-select");
//   const customSelected = container.querySelector(".custom-selected");
//   const customOptions = container.querySelector(".custom-options");
//   const optionItems = container.querySelectorAll(".optionItems");
//   const marka = container.querySelector(".marka");
//   const markaAdi = container.querySelector(".markaAdi");
//   const openSelIcon = container.querySelector(".openSelIcon");

//   const placeholderText = container.dataset.placeholder || "Sıfırla";
//   const labelText = container.dataset.label || "";

//   customSelected.placeholder = placeholderText;
//   marka.textContent = labelText;

//   customSelected.addEventListener("click", () => {
//     marka.classList.add("hidden");
//     markaAdi.classList.add("hidden");
//     customOptions.classList.toggle("hidden");

//     openSelIcon.classList.toggle("rotate-[180deg]");

//     if (realSelect.value === "Sıfırla") {
//       customSelected.placeholder = `${placeholderText} yazın...`;
//     } else {
//       customSelected.placeholder = realSelect.value;
//     }

//   });

//   optionItems.forEach((item) => {
//     item.addEventListener("click", () => {
//       if (customSelected.disabled) return;
//       realSelect.value = item.dataset.value;
//       markaAdi.textContent = item.dataset.value;

//       markaAdi.classList.remove("hidden");
//       marka.classList.remove("hidden");
//       customSelected.placeholder = "";

//       customOptions.classList.add("hidden");
//       openSelIcon.classList.remove("rotate-[180deg]");

//       optionItems.forEach((item) => item.classList.remove("text-[crimson]"));
//       item.classList.add("text-[crimson]");

//       if (item.dataset.value == "Sıfırla"  ) {
//         markaAdi.classList.add("hidden");
//         marka.classList.add("hidden");
//         customSelected.placeholder = placeholderText;
//         item.classList.add("text-black");
//       }

//       const nextSelect = container.nextElementSibling;
//       if (
//         nextSelect &&
//         nextSelect.classList.contains("custom-select") &&
//         item.dataset.value !== "Sıfırla"
//       ) {
//         const nextInput = nextSelect.querySelector(".custom-selected");
//         const nextReal = nextSelect.querySelector(".real-select");
//         nextInput.disabled = false;
//         nextReal.disabled = false;
//         nextInput.classList.remove("opacity-50", "pointer-events-none");
//       }
//        if (realSelect.id === "brandSel") {
//          selecetBrand();
//        } else if (realSelect.id === "modelSel") {
//          selecetModel();
//        }

//     });
//   });

//   document.addEventListener("click", function (e) {
//     if (
//       !customSelected.contains(e.target) &&
//       !customOptions.contains(e.target)
//     ) {
//       customOptions.classList.add("hidden");
//       openSelIcon.classList.remove("rotate-[180deg]");

//       if (realSelect.value === "Sıfırla") {
//         customSelected.placeholder = placeholderText;
//       } else {
//         customSelected.placeholder = "";
//         markaAdi.classList.remove("hidden");
//         marka.classList.remove("hidden");
//       }
//     }
//   });
// }

function initCustomSelect(container) {
  const realSelect = container.querySelector(".real-select");
  const customSelected = container.querySelector(".custom-selected");
  const customOptions = container.querySelector(".custom-options");
  const marka = container.querySelector(".marka");
  const markaAdi = container.querySelector(".markaAdi");
  const openSelIcon = container.querySelector(".openSelIcon");

  const placeholderText = container.dataset.placeholder || "Sıfırla";
  const labelText = container.dataset.label || "";

  customSelected.placeholder = placeholderText;
  marka.textContent = labelText;

  customSelected.onclick = () => {
    marka.classList.add("hidden");
    markaAdi.classList.add("hidden");
    customOptions.classList.toggle("hidden");
    openSelIcon.classList.toggle("rotate-[180deg]");

    if (realSelect.value === "Sıfırla") {
      customSelected.placeholder = `${placeholderText} yazın...`;
    } else {
      customSelected.placeholder = realSelect.value;
    }
  };

  // Hər dəfə yeni option gəldikdə təzədən götür
  customOptions.querySelectorAll(".optionItems").forEach((item) => {
    
    item.onclick = () => {

      if (customSelected.disabled) return;
      realSelect.value = item.dataset.value;
      markaAdi.textContent = item.dataset.value;

      markaAdi.classList.remove("hidden");
      marka.classList.remove("hidden");
      customSelected.placeholder = "";

      customOptions.classList.add("hidden");
      openSelIcon.classList.remove("rotate-[180deg]");

      customOptions
        .querySelectorAll(".optionItems")
        .forEach((it) => it.classList.remove("text-[crimson]"));
      item.classList.add("text-[crimson]");

      if (item.dataset.value === "Sıfırla") {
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
        const marka = nextSelect.querySelector(".marka");
        const markaAdi = nextSelect.querySelector(".markaAdi");
        nextInput.disabled = false;
        nextReal.disabled = false;
        nextInput.classList.remove("opacity-50", "pointer-events-none");
        marka.classList.add("hidden");
        markaAdi.classList.add("hidden");
      } else if (item.dataset.value === "Sıfırla") {
        nextSelect.querySelector(".marka").classList.add("hidden");
        nextSelect.querySelector(".markaAdi").classList.add("hidden");
      }

      if (realSelect.id === "brandSel") {
        selecetBrand();
      } else if (realSelect.id === "modelSel") {
        selecetModel();
      }
    };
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

// document.querySelectorAll(".custom-select").forEach(initCustomSelect);
document.querySelectorAll(".custom-select").forEach(initCustomSelect);
