const storageForm = document.querySelector('#storageForm');
const clearBtn = document.getElementById("clearBtn");

storageForm.addEventListener("submit", onSubmitStorageForm);
clearBtn.addEventListener("click", onClickClearBtn);

function onSubmitStorageForm(event) {
  event.preventDefault();

  const keyInput = storageForm.querySelector('#keyInput');
  const valueInput = storageForm.querySelector('#valueInput');

  if(!keyInput.value) {
    alert("Key cannot be empty");
    return;
  }

  if (!valueInput.value) {
    alert("Value cannot be empty");
    return;
  }

  if (sessionStorage.getItem(keyInput.value) !== null) {
    alert(`Key ${keyInput.value} already exists`);
    return;
  }

  sessionStorage.setItem(keyInput.value, valueInput.value.trim());
  keyInput.value = "";
  valueInput.value = "";

  showData();
}

function onClickClearBtn() {
  if (sessionStorage.length > 0) {
    sessionStorage.clear();
    showData();
  } else {
    alert("Nu exista date in sessionStorage de sters.");
  }
}

function showData() {
  const storageData = document.querySelector('#storageData');
  storageData.innerHTML = "";

  if (sessionStorage.length === 0) {
    const noDataItem = document.createElement("p");
    noDataItem.innerText = "Nu exista date in sessionStorage.";
    storageData.appendChild(noDataItem);
    return;
  }

  const itemsList = document.createElement("ul");
  itemsList.classList.add("items");
  storageData.appendChild(itemsList);

  for (let i = 0; i < sessionStorage.length; i++) {
    const keyName = sessionStorage.key(i);

 
    if (keyName === 'GDPR_REMOVAL_FLAG') continue;

    const value = sessionStorage.getItem(keyName);
    const item = document.createElement("li");
    item.innerText = `${keyName} : ${value}`;
    item.addEventListener("click", () => {
      sessionStorage.removeItem(keyName);
      showData();
    });

    itemsList.appendChild(item);
  }
}

showData();

