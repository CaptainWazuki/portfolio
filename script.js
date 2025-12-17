// Load everything when page is ready
document.addEventListener('DOMContentLoaded', function() {
    
    // Load saved job title if exists
    const savedTitle = localStorage.getItem("jobTitle");
    if (savedTitle) {
        document.querySelector(".job-title").textContent = savedTitle;
    }
    
    // A. DARK MODE
    document.getElementById("themeBtn").onclick = function () {
        document.body.classList.toggle("dark-mode");
        // Save theme preference
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    };
    
    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
    
    // B. EDIT JOB TITLE
    document.getElementById("editJobBtn").onclick = function () {
        let currentTitle = document.querySelector(".job-title").textContent;
        let newTitle = prompt("Enter new job title:", currentTitle);
        
        if (newTitle && newTitle.trim() !== "") {
            document.querySelector(".job-title").textContent = newTitle;
            localStorage.setItem("jobTitle", newTitle);
        }
    };
    
// C. SHOW / HIDE SKILLS - USING CSS CLASS (BEST)
document.getElementById("toggleSkillsBtn").onclick = function () {
    let skills = document.getElementById("skillsSection");
    
    // Toggle the hidden class
    skills.classList.toggle("hidden");
    
    // Update button text
    if (skills.classList.contains("hidden")) {
        this.textContent = "Show Skills";
    } else {
        this.textContent = "Hide Skills";
    }
};
    
    // D. CHARACTER COUNTER
    document.getElementById("msgBox").onkeyup = function () {
        document.getElementById("counter").textContent =
            200 - this.value.length;
    };
    
    // E. FORM VALIDATION (keep as is)
    window.validateForm = function() {
        let name = document.getElementById("nameField").value;
        let email = document.getElementById("emailField").value;
        
        if (name === "" || email === "") {
            alert("Please fill in all fields.");
            return false;
        }
        return true;
    };
    
    // F. DATE - Better format
    function updateDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById("dateDisplay").textContent = 
            "Today is " + now.toLocaleDateString('en-US', options);
    }
    updateDate();
    
    // G. GREETING
    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    
    if (hour < 12) greeting.textContent = "Good Morning!";
    else if (hour < 18) greeting.textContent = "Good Afternoon!";
    else greeting.textContent = "Good Evening!";
});