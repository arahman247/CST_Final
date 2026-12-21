
/*
Author: Atiqur Rahman
Date: 12/15/2026
File Name: script.js
*/

// Membership array.
const membershipTypes = ["Basic", "Premium", "Student", "Family"];

// Workout array.
const workouts = ["Push-ups", "Squats", "Walking", "Cycling"];

// Display current year.
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Clear registration form.
function doClear()
{
    document.GymForm.reset();

    document.getElementById("error-messages").innerHTML = "";
    document.getElementById("form-message").textContent = "";
}

// Submit registration form.
function doSubmit(event)
{
    event.preventDefault();

    let errors = "";
    let fullname = document.GymForm.fullname.value;
    let email = document.GymForm.email.value;
    let phone = document.GymForm.phone.value;
    let age = Number(document.GymForm.age.value);
    let membership = document.GymForm.membership.value;
    let goals = document.GymForm.goals.value;
    let startdate = document.GymForm.startdate.value;
    let workouttime = document.GymForm.workouttime.value;

    // Check full name.
    if (fullname.length < 2) {
        errors += "<li>Please enter your full name.</li>";
    }

    // Check email.
    if (email == "") {
        errors += "<li>Please enter your email.</li>";
    }
    else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errors += "<li>Please enter a valid email address.</li>";
    }

    // Check phone number.
    if (phone == "") {
        errors += "<li>Please enter your phone number.</li>";
    }
    else if (!/^(\d{3}-\d{3}-\d{4}|\(\d{3}\) \d{3}-\d{4})$/.test(phone)) {
        errors += "<li>Use phone format 555-123-4567 or (555) 123-4567.</li>";
    }

    // Check age.
    if (document.GymForm.age.value == "") {
        errors += "<li>Please enter your age.</li>";
    }
    else if (age < 16 || age > 99) {
        errors += "<li>Age must be between 16 and 99.</li>";
    }

    // Check membership.
    if (membership == "") {
        errors += "<li>Please select a membership plan.</li>";
    }

    // Check fitness goals.
    if (goals.length < 10) {
        errors += "<li>Fitness goals must be at least 10 characters.</li>";
    }

    // Check additional fields.
    if (startdate == "") {
        errors += "<li>Please select your preferred start date.</li>";
    }

    if (workouttime == "") {
        errors += "<li>Please select your preferred workout time.</li>";
    }

    // Check Terms checkbox.
    if (document.GymForm.terms.checked == false) {
        errors += "<li>Please agree to the terms and conditions.</li>";
    }

    // Display errors.
    const errorMessages = document.getElementById("error-messages");

    if (errors != "") {
        errorMessages.innerHTML = "<ul>" + errors + "</ul>";
        document.getElementById("form-message").textContent = "";
        return false;
    }
    else {
        document.getElementById("form-message").textContent =
            "Welcome to Forward Fitness Club, " + fullname + "! Your registration was successful.";

        document.getElementById("form-message").className = "success";
        errorMessages.innerHTML = "";
        return true;
    }
}

// Get membership price using switch.
function getPrice(type)
{
    let price;

    switch (type) {
        case "Basic":
            price = "$29";
            break;
        case "Premium":
            price = "$49";
            break;
        case "Student":
            price = "$24";
            break;
        case "Family":
            price = "$79";
            break;
        default:
            price = "Unknown";
    }

    return price;
}

// Registration form event listeners.
const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    registrationForm.addEventListener("submit", doSubmit);
    document.getElementById("clear-button").addEventListener("click", doClear);
}

// Generate workout on Creativity page.
const workoutButton = document.getElementById("generate-workout");

if (workoutButton) {
    workoutButton.addEventListener("click", function() {

        let output = "<h3>Your Workout</h3><ul>";

        for (let i = 0; i < workouts.length; i++) {
            output += "<li>" + workouts[i] + "</li>";
        }

        output += "</ul>";

        document.getElementById("workout-result").innerHTML = output;
    });

    // Random image slideshow.
const imgArray = [
    "images/gym_1.gif",
    "images/gym_2.gif",
    "images/gym_3.gif",
    "images/gym_4.gif"
];

let index = 0;

// Select a random image.
function select()
{
    index = Math.floor(Math.random() * imgArray.length);

    document.getElementById("banner").src = imgArray[index];

    setTimeout(select, 2000);
}

// Start the slideshow.
function startup()
{
    const banner = document.getElementById("banner");

    if (banner) {
        select();
    }
}

// Start slideshow when the page loads.
window.addEventListener("load", startup);
}




/* Gym class events or calendar*/
const dayEvent = [];

dayEvent[2] = "<br>Strength Training<br>6:00 PM";
dayEvent[5] = "<br>Cardio Class<br>5:00 PM";
dayEvent[8] = "<br>Personal Training<br>6:00 PM";
dayEvent[12] = "<br>Yoga Class<br>5:30 PM";
dayEvent[15] = "<br>Group Workout<br>6:00 PM";
dayEvent[19] = "<br>Fitness Bootcamp<br>5:00 PM";
dayEvent[23] = "<br>Strength Training<br>6:00 PM";
dayEvent[27] = "<br>Cardio Class<br>5:00 PM";

// Set the current date.
let thisDay = new Date();

// Display the calendar.
const calendarElement = document.getElementById("calendar");

if (calendarElement) {
    calendarElement.innerHTML = createCalendar(thisDay);
}

// Create the calendar table.
function createCalendar(calDate) {
    let calendarHTML = "<table id='calendar_table'>";
    calendarHTML += calCaption(calDate);
    calendarHTML += calWeekdayRow();
    calendarHTML += calDays(calDate);
    calendarHTML += "</table>";

    return calendarHTML;
}

// Display the month and year.
function calCaption(calDate) {
    const monthName = ["January", "February", "March", "April",
        "May", "June", "July", "August", "September",
        "October", "November", "December"];

    let thisMonth = calDate.getMonth();
    let thisYear = calDate.getFullYear();

    return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

// Display the weekdays.
function calWeekdayRow() {
    const dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    let rowHTML = "<tr>";

    for (let i = 0; i < dayName.length; i++) {
        rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
    }

    rowHTML += "</tr>";

    return rowHTML;
}

// Calculate the number of days in the month.
function daysInMonth(calDate) {
    const dayCount = [31, 28, 31, 30, 31, 30,
        31, 31, 30, 31, 30, 31];

    let thisYear = calDate.getFullYear();
    let thisMonth = calDate.getMonth();

    if (thisYear % 4 === 0) {
        if (thisYear % 100 !== 0 || thisYear % 400 === 0) {
            dayCount[1] = 29;
        }
    }

    return dayCount[thisMonth];
}

// Display the calendar dates and gym events.
function calDays(calDate) {
    let day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
    let weekDay = day.getDay();

    let htmlCode = "<tr>";

    for (let i = 0; i < weekDay; i++) {
        htmlCode += "<td></td>";
    }

    let totalDays = daysInMonth(calDate);
    let highlightDay = calDate.getDate();

    for (let i = 1; i <= totalDays; i++) {
        day.setDate(i);
        weekDay = day.getDay();

        if (weekDay === 0 && i !== 1) {
            htmlCode += "<tr>";
        }

        if (i === highlightDay) {
            htmlCode += "<td class='calendar_dates' id='calendar_today'>";
        } else {
            htmlCode += "<td class='calendar_dates'>";
        }

        htmlCode += i + (dayEvent[i] || "") + "</td>";

        if (weekDay === 6 || i === totalDays) {
            htmlCode += "</tr>";
        }
    }

    return htmlCode;
}
