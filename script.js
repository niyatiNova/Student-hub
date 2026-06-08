const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const subInput = document.getElementById("subjectInput");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const timerDisplay = document.getElementById("timerDisplay");
const startbtn = document.getElementById("startbtn");
const resetbtn = document.getElementById("resetbtn");
const pomodoroTab = document.getElementById("pomodoroTab");
const shortTab = document.getElementById("shortTab");
const longTab = document.getElementById("longTab");
const sessionText = document.getElementById("sessionText");
const monthYear = document.getElementById("monthYear");
const calendarBody = document.getElementById("calendarBody");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const noteInput = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");
const quoteImage = document.getElementById("quoteImage");
const newQuoteBtn = document.getElementById("newQuoteBtn");
document.getElementById("streakCount").textContent =
    localStorage.getItem("streak") || 0;

const quoteImages = [
   "https://raketcontent.com/1/Black_and_Pink_Gradient_Motivational_Quote_Desktop_Wallpaper_9bf0f5868a.png",
  "https://cdn.shopify.com/s/files/1/0070/7032/files/Fearless_Motivational_Quote_Desktop_Wallpaper_1.png?v=1600450412",
  "https://tse1.mm.bing.net/th/id/OIP.YhJuFlVLQ1MpI2-0MmOQIgHaEK?pid=Api&P=0&h=180",
  "https://wallpapercave.com/wp/BvJbg8Z.jpg",
  "https://learningwithangie.com/wp-content/uploads/2023/05/study-motivation-quotes.png"
];

let notes =
JSON.parse(localStorage.getItem("notes")) || [];
let weeklyStudyData = JSON.parse(localStorage.getItem("weeklyStudyData")) || {
    Sun: 0,
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0

}



const colors = [
     "subject-red",
    "subject-green",
    "subject-blue",
    "subject-peach",
    "subject-orange"
]


addTaskBtn.addEventListener("click",()=>{
    
    if(getComputedStyle(taskInput).display === "none"){
        taskInput.style.display = "block";
        subInput.style.display = "block";

    }
    else{
        taskInput.style.display = "none";
        subInput.style.display = "none";
    }


 
})

function renderTask(taskObj){


    const newTask = document.createElement("div");
    newTask.classList.add("tasks");

    newTask.dataset.id = taskObj.id;

    newTask.innerHTML = `
        <span class="icons">
            <i class="fa-solid fa-check"></i>
        </span>

        <p class="task-name">${taskObj.task}</p>

        <span class="time">${taskObj.time}</span>

        <p class="subject ${taskObj.color}">
            ${taskObj.subject}
        </p>

        <span class="delete-icon">
            <i class="fa-solid fa-trash"></i>
        </span>

        <hr>
    `;

    if(taskObj.completed){
    newTask.querySelector(".icons")
           .classList.add("completed");
}

    taskList.appendChild(newTask);
}

tasks.forEach((task) =>{
    renderTask(task);
})

updateTaskStatus();


function addTask(){

    const taskName = taskInput.value.trim();
    const subName = subInput.value.trim();

    if(taskName === "" || subName === "" ){
        return;
    }

    const now = new Date();
    const currentTime = now.toLocaleTimeString([],{
        hour: "2-digit",
        minute: "2-digit"
    })

    const taskObj = {
    id : Date.now(),
    task : taskName,
    subject : subName,
    time : currentTime,
    color: colors[Math.floor(Math.random() * colors.length)],
    completed : false
};

tasks.push(taskObj);

localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);

updateTaskStatus();


renderTask(taskObj);
taskInput.value = "";
subInput.value = "";
taskInput.focus();
    

}


taskInput.addEventListener("keydown",(e)=>{
        if(e.key === "Enter"){
            addTask();
        }
    })

     subInput.addEventListener("keydown",(e)=>{
        if(e.key === "Enter"){
            addTask();
        }
    })


taskList.addEventListener("click",(e)=>{
   if(e.target.closest(".delete-icon")){

    const taskElement =
        e.target.closest(".tasks");

    const taskId =
        Number(taskElement.dataset.id);

    tasks = tasks.filter((task)=>{
        return task.id !== taskId;
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    taskElement.remove();
    updateTaskStatus();
}

  if(e.target.closest(".icons")){

    const icon = e.target.closest(".icons");

    icon.classList.toggle("completed");

    const taskElement = e.target.closest(".tasks");

    const taskId = Number(taskElement.dataset.id);

    tasks.forEach((task) => {
        if(task.id === taskId){
            task.completed = !task.completed;
        }
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    updateTaskStatus();
}
})


function updateTaskStatus(){

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => 
        task.completed).length;

        document.getElementById("completed-count").textContent = completedTasks;
        document.getElementById("total-count").textContent = `/${totalTasks}`;



}


let timeLeft = 25*60;

let timer = null;
let currentModeMinutes = 25;

function updateTimerDisplay(){

    const minutes = Math.floor(timeLeft/60);

    const seconds = (timeLeft % 60);

    timerDisplay.textContent = `${String(minutes).padStart(2,"0")} : ${String(seconds).padStart(2,"0")}`;
    
}
updateTimerDisplay();


startbtn.addEventListener("click",()=>{

    if(timer !== null){
        return;
    }

    timer = setInterval(()=>{
        timeLeft--;
    updateTimerDisplay();

        if(timeLeft <= 0){

    clearInterval(timer);
    timer = null;

    if(sessionText.textContent === "Focus Time"){

        const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
        const today = days[new Date().getDay()];

        updateStreak();

        weeklyStudyData[today] +=25;

        localStorage.setItem("weeklyStudyData",JSON.stringify(weeklyStudyData));
        updateWeeklyChart();
      


    studyMinutes += 25;
    

    localStorage.setItem(
        "studyMinutes",
        studyMinutes
    );

    updateStudyHours();

    focusSessions++;

    localStorage.setItem(
        "focusSessions",
        focusSessions
    );

    updateFocusSessions();
}
    alert("Pomodoro Completed!🎉");
}

    },1000)

})

resetbtn.addEventListener("click",()=>{

    clearInterval(timer);
    timer = null;
    timeLeft = currentModeMinutes*60;
    updateTimerDisplay();

   

})

function switchMode(activeTab, minutes, text){

      pomodoroTab.classList.remove("active-tab");
    shortTab.classList.remove("active-tab");
    longTab.classList.remove("active-tab");

    pomodoroTab.classList.add("inactive-tab");
    shortTab.classList.add("inactive-tab");
    longTab.classList.add("inactive-tab");

    activeTab.classList.remove("inactive-tab");
    activeTab.classList.add("active-tab");

    clearInterval(timer);
    timer = null;

    currentModeMinutes = minutes;
    timeLeft = minutes * 60;

    updateTimerDisplay();

    sessionText.textContent = text;

}

pomodoroTab.addEventListener("click",()=>{

    switchMode(
        pomodoroTab,
        25,
        "Focus Time"
    );

});



shortTab.addEventListener("click",()=>{

    switchMode(
        shortTab,
        5,
        "Short Break"
    );

});




longTab.addEventListener("click",()=>{

    switchMode(
        longTab,
        15,
        "Long Break"
    );

});


let studyMinutes = Number(localStorage.getItem("studyMinutes")) || 0;
let focusSessions = Number(localStorage.getItem("focusSessions")) || 0;


function updateStudyHours(){

    const hours = (studyMinutes/60).toFixed(1);
    document.getElementById("studyHours").textContent = hours;

}


function updateFocusSessions(){

    document.getElementById("focusCompleted").textContent = focusSessions;

}

updateStudyHours();
updateFocusSessions();


let currentDate = new Date();

let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

function renderCalendar(){

    calendarBody.innerHTML = "";

    const months = [
        "January","February","March","April",
        "May","June","July","August",
        "September","October","November","December"
    ];

    monthYear.textContent =
    `${months[currentMonth]} ${currentYear}`;

    const firstDay =
    new Date(currentYear,currentMonth,1).getDay();

    const daysInMonth =
    new Date(currentYear,currentMonth+1,0).getDate();

    let row = document.createElement("tr");

    for(let i = 0; i < firstDay; i++){

        const cell = document.createElement("td");
        row.appendChild(cell);
    }


 for(let day = 1; day <= daysInMonth; day++){

    if(row.children.length === 7){
        calendarBody.appendChild(row);
        row = document.createElement("tr");
    }

    const cell = document.createElement("td");
    cell.textContent = day;

    row.appendChild(cell);
}

while(row.children.length < 7){
    const cell = document.createElement("td");
    row.appendChild(cell);
}

calendarBody.appendChild(row);
}

prevMonth.addEventListener("click",()=>{

    currentMonth--;

    if(currentMonth < 0){
        currentMonth = 11;
        currentYear--;
    }

    renderCalendar();
});

nextMonth.addEventListener("click",()=>{

    currentMonth++;

    if(currentMonth > 11){
        currentMonth = 0;
        currentYear++;
    }

    renderCalendar();
});

renderCalendar();


function updateWeeklyChart(){

    const maxHeight = 150;

    const maxMinutes = Math.max(
        weeklyStudyData.Sun,
        weeklyStudyData.Mon,
        weeklyStudyData.Tue,
        weeklyStudyData.Wed,
        weeklyStudyData.Thu,
        weeklyStudyData.Fri,
        weeklyStudyData.Sat,
        1
    );

    document.getElementById("sunBar").style.height =
        `${(weeklyStudyData.Sun / maxMinutes) * maxHeight}px`;

    document.getElementById("monBar").style.height =
        `${(weeklyStudyData.Mon / maxMinutes) * maxHeight}px`;

    document.getElementById("tueBar").style.height =
        `${(weeklyStudyData.Tue / maxMinutes) * maxHeight}px`;

    document.getElementById("wedBar").style.height =
        `${(weeklyStudyData.Wed / maxMinutes) * maxHeight}px`;

    document.getElementById("thuBar").style.height =
        `${(weeklyStudyData.Thu / maxMinutes) * maxHeight}px`;

    document.getElementById("friBar").style.height =
        `${(weeklyStudyData.Fri / maxMinutes) * maxHeight}px`;

    document.getElementById("satBar").style.height =
        `${(weeklyStudyData.Sat / maxMinutes) * maxHeight}px`;
}

updateWeeklyChart();


function renderNote(noteObj){

    const noteCard = document.createElement("div");

    noteCard.classList.add(
        "note-card",
        noteObj.color
    );

    noteCard.dataset.id = noteObj.id;

    noteCard.innerHTML = `
        <p>${noteObj.text}</p>
        <span>${noteObj.date}</span>
        <i class="fa-solid fa-trash note-delete"></i>
    `;

    notesContainer.prepend(noteCard);
}

notes.forEach((note)=>{
    renderNote(note);
});

function addNote(){

    const noteText =
    noteInput.value.trim();

    if(noteText === ""){
        return;
    }

    const today =
    new Date().toLocaleDateString("en-GB",{
        day:"2-digit",
        month:"short",
        year:"numeric"
    });

    const noteObj = {
    id: Date.now(),
    text: noteText,
    date: today,
    color: colors[Math.floor(Math.random() * colors.length)]
};

    notes.push(noteObj);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    renderNote(noteObj);

    noteInput.value = "";
}




noteInput.addEventListener("keydown",(e)=>{

    if(e.key === "Enter"){
        addNote();
    }

});



notesContainer.addEventListener("click",(e)=>{

    if(e.target.classList.contains("note-delete")){

        const noteCard =
        e.target.closest(".note-card");

        const noteId =
        Number(noteCard.dataset.id);

        notes = notes.filter((note)=>{
            return note.id !== noteId;
        });

        localStorage.setItem(
            "notes",
            JSON.stringify(notes)
        );

        noteCard.remove();
    }

});


let currentIndex = 0;

newQuoteBtn.addEventListener("click", () => {

    let randomIndex;

    do{
        randomIndex =
        Math.floor(Math.random() * quoteImages.length);
    }
    while(randomIndex === currentIndex);

    currentIndex = randomIndex;
    quoteImage.src = quoteImages[currentIndex];

});


let streak = Number(localStorage.getItem("streak")) || 0;

let lastStudyDate = localStorage.getItem("lastStudyDate") || null;


function updateStreak() {

    const today = new Date();
    const todayString = today.toDateString();

    let streak =
        Number(localStorage.getItem("streak")) || 0;

    let lastStudyDate =
        localStorage.getItem("lastStudyDate");

    if (!lastStudyDate) {

        streak = 1;

    } else {

        const lastDate = new Date(lastStudyDate);

        const diffDays = Math.floor(
            (today - lastDate) /
            (1000 * 60 * 60 * 24)
        );

        if (diffDays === 0) {

            // Already studied today
            return;

        } else if (diffDays === 1) {

            // Consecutive day
            streak++;

        } else {

            // Missed one or more days
            streak = 1;
        }
    }

    localStorage.setItem("streak", streak);
    localStorage.setItem("lastStudyDate", todayString);

    document.getElementById("streakCount").textContent = streak;
}