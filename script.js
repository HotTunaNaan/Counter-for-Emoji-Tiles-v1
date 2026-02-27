const players = document.querySelectorAll(".player");
const stepField = document.getElementById("step-field");
const resetButton = document.getElementById("reset-button")
const switchButton = document.getElementById("switch-button");

players.forEach((player) => {
    const countField = player.querySelector(".count-field");
    const plusButton = player.querySelector(".plus-button");
    const minusButton = player.querySelector(".minus-button");
    const moneyButton = player.querySelector(".money");
    const watermelonButton = player.querySelector(".watermelon");
    const dangoButton = player.querySelector(".dango");
    const diamondButton = player.querySelector(".diamond");
    const rocketButton = player.querySelector(".rocket");
    const pepperButton = player.querySelector(".pepper");
    const demonButton = player.querySelector(".demon");
    const tornadoButton = player.querySelector(".tornado");
    const pooButton = player.querySelector(".poo");
    const bombButton = player.querySelector(".bomb");

    plusButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        /* let currentStep = Number(stepField.value); */
        countField.value = currentCount + 1;
    })

    minusButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        /* let currentStep = Number(stepField.value); */
        countField.value = currentCount - 1;
    })

    moneyButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount + 2;
        moneyButton.classList.add("button-disappear");
        setTimeout(() => {
            moneyButton.style.display = "none";
        }, 300);
    })

    watermelonButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount + 4;
        watermelonButton.classList.add("button-disappear");
        setTimeout(() => {
            watermelonButton.style.display = "none";
        }, 300);
    })

    dangoButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount + 6;
        dangoButton.classList.add("button-disappear");
        setTimeout(() => {
            dangoButton.style.display = "none";
        }, 300);
    })

    diamondButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount + 8;
        diamondButton.classList.add("button-disappear");
        setTimeout(() => {
            diamondButton.style.display = "none";
        }, 300);
    })

    rocketButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount + 10;
        rocketButton.classList.add("button-disappear");
        setTimeout(() => {
            rocketButton.style.display = "none";
        }, 300);
    })

    pepperButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount - 2;
        pepperButton.classList.add("button-disappear");
        setTimeout(() => {
            pepperButton.style.display = "none";
        }, 300);
    })

    demonButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount - 4;
        demonButton.classList.add("button-disappear");
        setTimeout(() => {
            demonButton.style.display = "none";
        }, 300);
    })

    tornadoButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount - 6;
        tornadoButton.classList.add("button-disappear");
        setTimeout(() => {
            tornadoButton.style.display = "none";
        }, 300);
    })

    pooButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount - 8;
        pooButton.classList.add("button-disappear");
        setTimeout(() => {
            pooButton.style.display = "none";
        }, 300);
    })

    bombButton.addEventListener("click", () => {
        let currentCount = Number(countField.value);
        countField.value = currentCount - 10;
        bombButton.classList.add("button-disappear");
        setTimeout(() => {
            bombButton.style.display = "none";
        }, 300);
    })

    resetButton.addEventListener("click", () => {
        countField.value = 0;

        const fields = document.querySelectorAll(".count-field");

        fields.forEach(field => field.classList.add("swap-animation"));

        setTimeout(() => {
            fields.forEach(field => field.classList.remove("swap-animation"));
        }, 300);
    })

    switchButton.addEventListener("click", () => {
        const fields = document.querySelectorAll(".count-field");

        fields.forEach(field => field.classList.add("swap-animation"));

        const player1score = fields[0].value;
        const player2score = fields[1].value;

        setTimeout(() => {
            fields[0].value = player2score;
            fields[1].value = player1score;
        }, 150);

        setTimeout(() => {
            fields.forEach(field => field.classList.remove("swap-animation"));
        }, 300);
    });

});


