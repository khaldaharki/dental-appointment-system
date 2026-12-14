//2 array to save the information of patients in schedule
/*local storage based on BROWSER*/
// var appointments = [];
var appointments=JSON.parse(localStorage.getItem("appointments"))
|| [];//empty array

//1
function bookAppointment (){
    // alert("Booking function is working")
    // return false; testing



    // read information of patient
    // var patient create object to save name of patient 
    //getElementByID search by id 
    //read the value which the user enter it
    var patient = document.getElementById("patient").value.trim(); 
    /*trim removes spaces not used form start to end*/
    var phone = document.getElementById("phone").value;
    var service = document.getElementById("service").value;
    var date = document.getElementById("date").value; 
    var time = document.getElementById("time").value;

    // checking patient name 
    if (patient ==""){
        alert("يرجى ادخال اسم المريض")
        return false;
    }
    /* check appointment date and time 
     avoid old time */
    var selectedDate = new Date(date +"T"+time);
    if(selectedDate <= new Date()){
        alert("يرجى اختيار موعد في المستقبل");
        return false;
    }

    for (var i=0;i<appointments.length;i++)
        // avoid the repeating 
        {

        if (appointments[i].date == date &&
            appointments[i].time== time &&
            appointments[i].status!= "ملغى") {

            alert("هذا الموعد محجوز، اختر وقتاً آخر");
            return false;}
    }
    /* create appointment obj*/
    var appointment ={
        patient:patient,
        phone:phone,
        service:service,
        date:date,
        time:time,
        status:"قيد الانتظار"
    };
    
    /* Add appointment to the array data structure */
    appointments.push(appointment);
    saveAppointments();/*localstorage*/
    renderAppointments();
document.getElementById("message").textContent=
"تم تسجيل طلب الحجز بنجاح";
/*this line 59 reset the selected and information after booking*/
document.getElementById("bookingForm").reset();
return false;

    console.log(patient);
    console.log(phone);
    console.log(service);
    console.log(date);
    console.log(time);
}
function renderAppointments(){
    var list=document.getElementById("appointmentList");
    var search = document.getElementById("searchPatient").value.trim().toLowerCase();
    var filter = document.getElementById("statusFilter").value;
    list.textContent=""; /* empty it before show*/
    var visibleCount=0;
    for(var i=0;i<appointments.length;i++){
        var appointment = appointments[i];
        //search by name or phone//
        var nameMatch = appointment.patient.toLowerCase().includes(search);

        var phoneMatch=appointment.phone.includes(search);

        if(!nameMatch && !phoneMatch){
            continue;
        }

        //filter by status
        if (filter !="all" && appointment.status != filter){continue;}

        var row = list.insertRow();     /*insertrow> generate new row  */
        row.insertCell().textContent=appointment.patient;/*insertCell> create new cell*/
        row.insertCell().textContent=appointment.phone;
        row.insertCell().textContent=appointment.service;
        row.insertCell().textContent=appointment.date;
        row.insertCell().textContent=appointment.time;
        // row.insertCell().textContent=appointment.status;
        var statusCell =row.insertCell();

        statusCell.textContent =appointment.status;

        if(appointment.status =="مؤكد"){
            statusCell.className="confirmed";
        }
        else if
            (appointment.status =="قيد الانتظار"){
            statusCell.className="pending";
        }
        else if(appointment.status =="ملغى"){
            statusCell.className="cancelled";
        }
        /*text.content> put the text inside the elements*/

        var actions = row.insertCell();

        if(appointment.status=="قيد الانتظار"){
            addAction(actions,i,"تأكيد","مؤكد");
        }
        if (appointment.status !="ملغى"){
            addAction(actions,i,"الغاء","ملغى");
        }
        addDelete(actions,i);
        visibleCount++; }//end op loop for

    document.getElementById("count").textContent=
    appointments.length;/*appointments.length> knowing the scheduling are assignment*/

    var empty=document.getElementById("empty");
    if (visibleCount == 0){
        empty.style.display="block";
        if(appointments.length == 0){
            empty.textContent="لاتوجد مواعيد مسجلة بعد";
        }else{
            empty.textContent="لاتوجد نتائج مطابقة للبحث";
        }
    }else{
        empty.style.display="none";
    }

    updateStats();
}

function addAction(cell, index, label, status){
    var button = document.createElement("button");
    button.textContent=label;
    button.className="action-btn";
    button.type="button";
    button.onclick=function(){
        console.log("button clicked:",status);//test
        appointments[index].status=status;
        saveAppointments();//localstorage
        renderAppointments();
    };
    cell.appendChild(button);
}


/*save appointments in localstorage*/
function saveAppointments(){
    localStorage.setItem(
        "appointments",JSON.stringify(appointments)
    );
}


renderAppointments();
/*display data when u open the website*/



/* update appointment statistics*/
function updateStats(){
    var confirmed = 0;
    var pending =0;
    var cancelled =0;
    for (var i =0; i<appointments.length;i++){
        if(appointments[i].status=="مؤكد"){
            confirmed++;
        }
        else if (appointments[i].status=="قيد الانتظار"){
            pending++;
        }
        else if (appointments[i].status=="ملغى"){
            cancelled++;        }

    }
   document.getElementById("totalCount").textContent=
   appointments.length;
   document.getElementById("confirmedCount").textContent=confirmed;
   document.getElementById("pendingCount").textContent=pending;
   document.getElementById("cancelledCount").textContent=cancelled;

}

/* delete appointment*/
function addDelete(cell,index){
    var button =document.createElement("button");
    button.textContent="حذف";
    button.className="delete-btn";
    button.type="button";
    button.onclick=function(){
        var answer = confirm("هل تريد حذف هذا الموعد نهائيـأ؟");
        if(answer==true){
            appointments.splice(index,1);
            saveAppointments();//save array after delete
            renderAppointments();//update the schedule
        }
    };
    cell.appendChild(button);
}
//display saved appointments
renderAppointments();