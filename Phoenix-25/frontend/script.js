const modal = document.getElementById("goalModal");
const saveButton = document.getElementById("saveGoal");
const goalInput = document.getElementById("goalInput");
const goalText = document.getElementById("goalText");

saveButton.addEventListener("click", () => {

    const goal = goalInput.value.trim();

    if(goal === ""){

        alert("Введите цель 😊");

        return;

    }

    goalText.textContent = goal;

    modal.style.display = "none";

});