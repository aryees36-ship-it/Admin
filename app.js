const API_URL =
"https://script.google.com/macros/s/AKfycbxFblsCiOPgHBd7bs_n9Jjo6EV25nVwfL3WNWShaGL6ZQpUVTcHnifRasD6Ss90xZT_xA/exec";


loadDashboard();

setInterval(loadDashboard,10000);

function loadDashboard(){

fetch(API_URL+"?action=dashboard")

.then(res=>res.json())

.then(data=>{

document.getElementById("totalCount").innerHTML =
data.total;

document.getElementById("approvedCount").innerHTML =
data.approved;

document.getElementById("pendingCount").innerHTML =
data.pending;

document.getElementById("day1Count").innerHTML =
data.day1;

document.getElementById("day2Count").innerHTML =
data.day2;

});

}

//====================================
// SEARCH PARTICIPANT
//====================================
function searchParticipant(){

    const query = document.getElementById("searchInput").value.trim();

    if(query===""){
        alert("Enter Name, Phone or Registration Code");
        return;
    }

    fetch(
        API_URL +
        "?action=search&q=" +
        encodeURIComponent(query)
    )

    .then(res=>res.json())

    .then(data=>{

        if(data.total===0){

            document.getElementById("result").innerHTML=
            `
            <div class="alert alert-danger">
                Participant not found.
            </div>
            `;

            return;
        }

        showParticipant(data.results[0]);

    })

    .catch(err=>{

        console.error(err);

        alert("Connection error.");

    });

}



//====================================
// DISPLAY PARTICIPANT
//====================================
function showParticipant(p){

document.getElementById("result").innerHTML=

`
<div class="participant-card shadow">

<h4>${p.name}</h4>

<hr>

<p><span class="label">Registration:</span> ${p.regCode}</p>

<p><span class="label">Agency:</span> ${p.agency}</p>

<p><span class="label">Department:</span> ${p.department}</p>

<p><span class="label">Position:</span> ${p.position}</p>

<p><span class="label">Region:</span> ${p.region}</p>

<p><span class="label">Category:</span> ${p.category}</p>

<p><span class="label">Payment:</span> ${p.payment}</p>

<p>
<span class="label">Approval:</span>

${
p.approvalStatus==="Approved"

? '<span class="badge bg-success">Approved</span>'

: '<span class="badge bg-warning text-dark">Pending</span>'
}

</p>


<p>
<span class="label">Check-In:</span>

${
p.checkInStatus==="Checked-In"

? '<span class="badge bg-success">Checked-In</span>'

: '<span class="badge bg-secondary">Not Checked-In</span>'
}

</p>


<div class="mt-4">

${
p.approvalStatus==="Approved"

?

`<button
class="btn btn-secondary me-2"
disabled>

✓ Approved

</button>`

:

`<button
class="btn btn-primary me-2"
onclick="approve('${p.regCode}')">

Approve

</button>`

}



${
p.checkInStatus==="Checked-In"

?

`<button
class="btn btn-success"
disabled>

✓ Checked-In

</button>`

:

`<button
class="btn btn-success"
onclick="checkin('${p.regCode}')">

Check-In

</button>`

}

</div>

</div>

`;

}



//====================================
// APPROVE PARTICIPANT
//====================================
function approve(code){

fetch(

API_URL +
"?action=approve&code=" +
encodeURIComponent(code)

)

.then(res=>res.json())

.then(data=>{

    if(data.status==="success"){

        alert("Participant Approved.");

        searchParticipant();

    }else{

        alert(data.message);

    }

})

.catch(err=>{

    console.error(err);

    alert("Approval failed.");

});

}



//====================================
// CHECK-IN
//====================================
function checkin(code){

const day =
document.getElementById("eventDay").value;

fetch(

API_URL +
"?action=checkin&day=" +
day +
"&code=" +
encodeURIComponent(code)

)

.then(res=>res.json())

.then(data=>{

    if(data.status==="success"){

        document.getElementById("result").innerHTML=

        `
        <div class="alert alert-success text-center p-4">

        <h2>✅ CHECK-IN SUCCESSFUL</h2>

        <hr>

        <h4>${data.name}</h4>

        <h5>${data.regCode}</h5>

        <p><strong>Day ${data.day}</strong></p>

        <p>${data.checkInTime}</p>

        </div>
        `;

        setTimeout(function(){

            document.getElementById("searchInput").value="";

            document.getElementById("result").innerHTML="";

            document.getElementById("searchInput").focus();

        },2000);

    }

    else if(data.status==="already"){

        alert(data.message);

    }

    else{

        alert(data.message);

    }

})

.catch(error=>{

    console.error(error);

    alert("Unable to connect to server.");

});

}



//====================================
// PRESS ENTER TO SEARCH
//====================================
document
.getElementById("searchInput")
.addEventListener("keypress",function(e){

if(e.key==="Enter"){

searchParticipant();

}

});