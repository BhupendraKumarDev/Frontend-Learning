
// Selecting Form Elements

const nameInput = document.getElementById("name");
const courseInput = document.getElementById("course");
const instituteInput = document.getElementById("institute");
const dateInput = document.getElementById("completion");

const generateBtn = document.querySelector(".btn");
const formMessage = document.querySelector(".form-p");


// Selecting Certificate Preview Elements

const previewName = document.getElementById("preview-name");
const previewCourse = document.getElementById("preview-course");
const previewInstitute = document.getElementById("preview-institute");
const previewDate = document.getElementById("preview-date");

const nameCount = document.getElementById("name-count");
const uppercaseName = document.getElementById("uppercase-name");


// Function to Update Certificate Preview

function updatePreview() {

    let name = nameInput.value.trim();
    let course = courseInput.value.trim();
    let institute = instituteInput.value.trim();
    let date = dateInput.value;

    // Update Student Name
    previewName.textContent = name || "Your Name";

    // Update Course Name
    previewCourse.textContent = course || "Your Course";

    // Update Institute Name
    previewInstitute.textContent = institute || "Your Institute";

    // Update Completion Date
    if (date !== "") {

        let dateParts = date.split("-");

        previewDate.textContent =
            dateParts[2] + "-" + dateParts[1] + "-" + dateParts[0];

    } else {

        previewDate.textContent = "DD-MM-YYYY";

    }

    // Count Student Name Characters
    nameCount.textContent = name.length;

    // Convert Student Name into Uppercase
    uppercaseName.textContent = name
        ? name.toUpperCase()
        : "YOUR NAME";

}


// Generate Certificate Button

generateBtn.addEventListener("click", function() {

    let name = nameInput.value.trim();
    let course = courseInput.value.trim();
    let institute = instituteInput.value.trim();
    let date = dateInput.value;

    // Check Empty Fields

    if (name === "" || course === "" ||
        institute === "" || date === "") {

        formMessage.textContent =
            "Please fill in all the details!";

        formMessage.style.color = "red";

        return;
    }

    // Update Preview

    updatePreview();

    formMessage.textContent =
        "Your certificate preview is ready!";

    formMessage.style.color = "green";

    // Scroll to Preview Section

    document.querySelector(".preview-section").scrollIntoView({
        behavior: "smooth"
    });

});


// Live Preview on Input

nameInput.addEventListener("input", updatePreview);
courseInput.addEventListener("input", updatePreview);
instituteInput.addEventListener("input", updatePreview);
dateInput.addEventListener("change", updatePreview);
