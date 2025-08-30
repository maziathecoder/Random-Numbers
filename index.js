
window.onload = function(){
  let itemInput = document.getElementById("itemInput");
  let addBtn = document.getElementById("addBtn");
  let shoppingList = document.getElementById("shoppingList");

  addBtn.onclick = function() {
    let item = itemInput.value;
    if(item !== "") {
      let li = document.createElement("li");
      li.textContent = item;
      shoppingList.appendChild(li);
      itemInput.value = "";
    }
  }

  let numbers = [1,2,3,4,5,6,7,8,9,10];
  let numberDisplay = document.getElementById("numberDisplay");
  let isStopped = true;
  let intervalId;

  function change() {
    let randomIndex = Math.floor(Math.random() * numbers.length);
    numberDisplay.textContent = numbers[randomIndex];
  }

  function toggleSpinner() {
    if(isStopped) {

      intervalId = setInterval(change, 100);
      isStopped = false;
    } else {
      clearInterval(intervalId);
      isStopped = true;
    }
  }
  numberDisplay.onclick = toggleSpinner;
}
