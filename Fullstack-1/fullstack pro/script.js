const events = [
{
id:1,
title:"Coding Challenge",
description:"Test your programming skills in a timed coding competition.",
rules:["Date : 06-03-2026","Location: Seminar Hall","category: Programming"]
},
{
id:2,
title:"Design Contest",
description:"Showcase your creativity through UI/UX design.",
rules:["Date: 08-03-2026","Location: Seminar Hall","Category: Design"]
},
{
id:3,
title:"Photography Event",
description:"Capture creativity through your lens.",
rules:["Date: 29-03-2026","Location: Photography Club","Category: Photography"]
}
];

const container = document.getElementById("eventsContainer");

if(container){
    displayEvents(events);

    document.getElementById("searchInput").addEventListener("input",function(){
        const filtered = events.filter(e =>
            e.title.toLowerCase().includes(this.value.toLowerCase())
        );
        displayEvents(filtered);
    });
}

function displayEvents(data){
    container.innerHTML="";
    data.forEach(event=>{
        container.innerHTML += `
        <div class="event-card" onclick="viewEvent(${event.id})">
            <div class="event-icon">
                <i class="fas fa-calendar-alt"></i>
            </div>
            <h3>${event.title}</h3>
            <p>${event.description.substring(0,60)}...</p>
        </div>
        `;
    });
}

function viewEvent(id){
    localStorage.setItem("selectedEvent",id);
    window.location.href="event.html";
}

if(window.location.pathname.includes("event.html")){
    const id = localStorage.getItem("selectedEvent");
    const event = events.find(e => e.id == id);

    if(event){
        document.getElementById("eventHero").innerText = event.title;
        document.getElementById("eventDescription").innerText = event.description;

        const rulesList = document.getElementById("eventRules");
        rulesList.innerHTML = "";

        event.rules.forEach(rule=>{
            rulesList.innerHTML += `<li>${rule}</li>`;
        });

        // VERY IMPORTANT FIX
        document.getElementById("event_id").value = event.id;
    }
}

function goBack(){
    window.location.href="index.html";
}