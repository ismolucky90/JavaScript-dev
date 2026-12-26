const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const schoolInput = document.getElementById("schoolName");
const courseInput = document.getElementById("course");
const formMessage = document.getElementById("formMessage");
const cardResult = document.getElementById("cardResult");

const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");

form.addEventListener("submit", function(event){
    event.preventDefault(); // stop page from refresshing

    const name = nameInput.value.trim();
    const school = schoolInput.value.trim();
    const course = courseInput.value.trim();

    // If any field is empty
    if (name === "" || school === "" || course === ""){
        formMessage.textContent = "Pleaase fill in all fields.";
        cardResult.hidden = true; // Hide card 
        return; 
    }

    // If all field - clear error
    formMessage.textContent = "";

    // Put user Info on card
    cardStudentName.textContent = name;
    cardSchoolName.textContent = school;
    cardCourse.textContent = course;

    // Show card
    cardResult.hidden = false;
});