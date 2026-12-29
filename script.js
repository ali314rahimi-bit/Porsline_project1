"use strict";

// ==============================
// 4BEST Survey - Main Script
// ==============================

const CONFIG = {
    team: "4BEST",
    className: "702",
    version: "1.0.0"
};

// Application state
const surveyState = {
    currentStep: 0,
    answers: {
        name: "",
        class: "",
        sport: "",
        customSport: "",
        reason: ""
    }
};

// DOM helpers
const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

// Navigation
function goToStep(step) {
    surveyState.currentStep = step;
    console.log("Current step:", step);
}

// Update answer
function updateAnswer(key, value) {
    if (Object.prototype.hasOwnProperty.call(
        surveyState.answers,
        key
    )) {
        surveyState.answers[key] = value;
    }
}

// Debug
console.log(`${CONFIG.team} Survey v${CONFIG.version} initialized.`);
