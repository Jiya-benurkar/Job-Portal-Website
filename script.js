const jobs = [

{
title:"Frontend Developer",
company:"Google",
category:"IT",
location:"Bangalore",
salary:"₹12 LPA",
openings:3
},

{
title:"Backend Developer",
company:"Amazon",
category:"IT",
location:"Hyderabad",
salary:"₹14 LPA",
openings:2
},

{
title:"UI Designer",
company:"Adobe",
category:"Design",
location:"Mumbai",
salary:"₹10 LPA",
openings:0
},

{
title:"Marketing Manager",
company:"Flipkart",
category:"Marketing",
location:"Delhi",
salary:"₹11 LPA",
openings:1
},

{
title:"Financial Analyst",
company:"Deloitte",
category:"Finance",
location:"Pune",
salary:"₹9 LPA",
openings:0
}

];

function displayJobs(jobArray){

const jobList=document.getElementById("jobList");

jobList.innerHTML="";

jobArray.forEach(job=>{

const div=document.createElement("div");

div.className="job-card";

let buttonText="Apply Now";
let disabled="";
let status="";

if(job.openings===0){
buttonText="Positions Filled";
disabled="disabled";
status="<p class='closed'>❌ No Openings Available</p>";
}

div.innerHTML=`

<h3>${job.title}</h3>

<p><b>Company:</b> ${job.company}</p>
<p>📍 ${job.location}</p>
<p>💰 ${job.salary}</p>
<p><b>Category:</b> ${job.category}</p>
<p>👥 Openings: ${job.openings}</p>

${status}

<button ${disabled} onclick="selectJob('${job.title}')">
${buttonText}
</button>

`;

jobList.appendChild(div);

});

}

displayJobs(jobs);

function filterJobs(){

const category=document.getElementById("categoryFilter").value;

if(category==="all"){
displayJobs(jobs);
}

else{

const filtered=jobs.filter(job=>job.category===category);

displayJobs(filtered);

}

}

function searchJobs(){

const text=document.getElementById("search").value.toLowerCase();

const filtered=jobs.filter(job =>
job.title.toLowerCase().includes(text)
);

displayJobs(filtered);

}

function selectJob(title){

document.getElementById("jobTitle").value=title;

window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
});

}

document.getElementById("applyForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

alert(name + ", You have applied for the Job successfully!");

this.reset();

});