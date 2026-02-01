const supabaseUrl = 'https://jyvndfowqthqxesptjlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5dm5kZm93cXRocXhlc3B0amxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk1MzM2MDksImV4cCI6MjA4NTEwOTYwOX0.cJgDOBTZLWVwz2P0UBcF-tjb9Bz1rba5d_h5UHl3gWQ';


const cilent = supabase.createClient(supabaseUrl, supabaseKey);

async function saveAppointment() {
    const phone = document.getElementById("phone").value;
  const patient_name = document.getElementById("patient_name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const reason = document.getElementById("reason").value;
  const doctor_name = document.getElementById("doctor_name").value;

  const { error } = await cilent
    .from("qasim")
    .insert([
      {
        phone,
        patient_name,
        email,
        date,
        time,
        reason,
        doctor_name
      }
    ]);

  if (error) {
    alert("Error: " + error.message);
    return;
  } 
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
appointments.push({
  doctor_name: document.getElementById("doctor_name").value,
  patient_name: document.getElementById("patient_name").value,
  phone: document.getElementById("phone").value,
  email: document.getElementById("email").value,
  date: document.getElementById("date").value,
  time: document.getElementById("time").value,
  reason: document.getElementById("reason").value,
  status: "Pending"
});
localStorage.setItem("appointments", JSON.stringify(appointments));
  alert("Confirmed appointment");
  window.location.href = "myappointmentpage.html";
}

