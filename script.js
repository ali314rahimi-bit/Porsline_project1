
"use strict";

/* ==================================
   4BEST SURVEY - APPLICATION
================================== */

const surveyState = {
    currentStep: 0,

    answers: {
        name: "",
        class: "",
        sport: "",
        reason: ""
    }
};

/* DOM ELEMENTS */

const $ = (selector) => document.querySelector(selector);

const screens = {
    welcome: $("#welcomeScreen"),
    name: $("#nameScreen"),
    class: $("#classScreen"),
    sport: $("#sportScreen"),
    reason: $("#reasonScreen"),
    success: $("#successScreen")
};

/* NAVIGATION */

function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove("active");
    });

    screens[screenName].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* STEP 1: WELCOME */

$("#startBtn").addEventListener("click", () => {
    showScreen("name");
});

/* STEP 2: NAME */

$("#nameNextBtn").addEventListener("click", () => {

    const name = $("#nameInput").value.trim();

    if (!name) {
        alert("لطفاً اسمت رو وارد کن!");
        $("#nameInput").focus();
        return;
    }

    if (name.length < 2) {
        alert("اسمت باید حداقل دو حرف داشته باشه!");
        return;
    }

    surveyState.answers.name = name;

    showScreen("class");
});

/* STEP 3: CLASS */

$("#classOptions").addEventListener("click", (event) => {

    const button = event.target.closest(".option-btn");

    if (!button) return;

    $("#classOptions")
        .querySelectorAll(".option-btn")
        .forEach(option => {
            option.classList.remove("selected");
        });

    button.classList.add("selected");

    surveyState.answers.class = button.dataset.value;
});

$("#classNextBtn").addEventListener("click", () => {

    if (!surveyState.answers.class) {
        alert("لطفاً کلاست رو انتخاب کن!");
        return;
    }

    showScreen("sport");
});

/* STEP 4: SPORT */

$("#sportOptions").addEventListener("click", (event) => {

    const button = event.target.closest(".option-btn");

    if (!button) return;

    $("#sportOptions")
        .querySelectorAll(".option-btn")
        .forEach(option => {
            option.classList.remove("selected");
        });

    button.classList.add("selected");

    const customContainer = $("#customSportContainer");

    if (button.dataset.value === "other") {

        customContainer.hidden = false;

        $("#customSportInput").focus();

        surveyState.answers.sport = "";

    } else {

        customContainer.hidden = true;

        $("#customSportInput").value = "";

        surveyState.answers.sport = button.dataset.value;
    }
});

$("#sportNextBtn").addEventListener("click", () => {

    const selected = $("#sportOptions .selected");

    if (!selected) {
        alert("لطفاً یک ورزش انتخاب کن!");
        return;
    }

    if (selected.dataset.value === "other") {

        const customSport = $("#customSportInput")
            .value.trim();

        if (!customSport) {
            alert("اسم ورزش موردنظرت رو بنویس!");
            $("#customSportInput").focus();
            return;
        }

        surveyState.answers.sport = customSport;
    }

    showScreen("reason");
});

/* STEP 5: REASON */

$("#submitBtn").addEventListener("click", () => {

    const reason = $("#reasonInput").value.trim();

    if (!reason) {
        alert("لطفاً دلیل علاقه‌ات رو بنویس!");
        $("#reasonInput").focus();
        return;
    }

    surveyState.answers.reason = reason;

    submitSurvey();
});

/* FINAL STEP */

function submitSurvey() {

    const name = surveyState.answers.name;

    $("#finalName").textContent = name;

    console.log("Survey completed:");
    console.table(surveyState.answers);

    showScreen("success");

    console.log("4BEST Survey completed successfully.");
}

/* INITIALIZATION */

document.addEventListener("DOMContentLoaded", () => {

    showScreen("welcome");

    console.log(
        "%c4BEST SURVEY INITIALIZED",
        "color: #e9a820; font-size: 18px; font-weight: bold;"
    );

});
