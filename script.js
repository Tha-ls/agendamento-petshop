const selectedDate = document.getElementById("selectedDate");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalOverlay = document.getElementById("modalOverlay");
const appointmentForm = document.getElementById("appointmentForm");

const tutorName = document.getElementById("tutorName");
const petName = document.getElementById("petName");
const phone = document.getElementById("phone");
const service = document.getElementById("service");
const appointmentDate = document.getElementById("appointmentDate");
const appointmentTime = document.getElementById("appointmentTime");

const morningList = document.getElementById("morningList");
const afternoonList = document.getElementById("afternoonList");
const nightList = document.getElementById("nightList");

const errorTutor = document.getElementById("errorTutor");
const errorPet = document.getElementById("errorPet");
const errorPhone = document.getElementById("errorPhone");
const errorService = document.getElementById("errorService");
const errorDate = document.getElementById("errorDate");
const errorTime = document.getElementById("errorTime");

let appointments = [
  {
    id: crypto.randomUUID(),
    tutor: "Fernanda Costa",
    pet: "Thor",
    phone: "(81) 99999-1111",
    service: "Vacinação",
    date: getToday(),
    time: "09:00"
  },
  {
    id: crypto.randomUUID(),
    tutor: "João Souza",
    pet: "Mel",
    phone: "(81) 98888-2222",
    service: "Corte de unhas",
    date: getToday(),
    time: "13:00"
  },
  {
    id: crypto.randomUUID(),
    tutor: "Pedro Martins",
    pet: "Bella",
    phone: "(81) 97777-3333",
    service: "Aplicação de anti-pulgas",
    date: getToday(),
    time: "14:00"
  },
  {
    id: crypto.randomUUID(),
    tutor: "Juliana Rocha",
    pet: "Simba",
    phone: "(81) 96666-4444",
    service: "Tosa higiênica",
    date: getToday(),
    time: "15:00"
  },
  {
    id: crypto.randomUUID(),
    tutor: "Camila Santos",
    pet: "Max",
    phone: "(81) 95555-5555",
    service: "Limpeza de dentes",
    date: getToday(),
    time: "20:00"
  }
];

selectedDate.value = getToday();
appointmentDate.value = getToday();

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function openModal() {
  modalOverlay.classList.remove("hidden");
  tutorName.focus();
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  appointmentForm.reset();
  clearErrors();
  appointmentDate.value = selectedDate.value;
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

selectedDate.addEventListener("change", renderAppointments);

function clearErrors() {
  errorTutor.textContent = "";
  errorPet.textContent = "";
  errorPhone.textContent = "";
  errorService.textContent = "";
  errorDate.textContent = "";
  errorTime.textContent = "";
}

function validateForm() {
  clearErrors();
  let valid = true;

  if (!tutorName.value.trim()) {
    errorTutor.textContent = "Informe o nome do tutor.";
    valid = false;
  }

  if (!petName.value.trim()) {
    errorPet.textContent = "Informe o nome do pet.";
    valid = false;
  }

  if (!phone.value.trim()) {
    errorPhone.textContent = "Informe o telefone.";
    valid = false;
  }

  if (!service.value.trim()) {
    errorService.textContent = "Informe o serviço.";
    valid = false;
  }

  if (!appointmentDate.value) {
    errorDate.textContent = "Informe a data.";
    valid = false;
  }

  if (!appointmentTime.value) {
    errorTime.textContent = "Informe a hora.";
    valid = false;
  } else if (!isValidTime(appointmentTime.value)) {
    errorTime.textContent = "Escolha um horário entre 09h-12h, 13h-18h ou 19h-21h.";
    valid = false;
  }

  const hasConflict = appointments.some((appointment) => {
    return (
      appointment.date === appointmentDate.value &&
      appointment.time === appointmentTime.value
    );
  });

  if (hasConflict) {
    errorTime.textContent = "Já existe um agendamento nesse horário para essa data.";
    valid = false;
  }

  return valid;
}

function isValidTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  const total = hour * 60 + minute;

  const morningStart = 9 * 60;
  const morningEnd = 12 * 60;
  const afternoonStart = 13 * 60;
  const afternoonEnd = 18 * 60;
  const nightStart = 19 * 60;
  const nightEnd = 21 * 60;

  const inMorning = total >= morningStart && total <= morningEnd;
  const inAfternoon = total >= afternoonStart && total <= afternoonEnd;
  const inNight = total >= nightStart && total <= nightEnd;

  return minute === 0 && (inMorning || inAfternoon || inNight);
}

function getPeriod(time) {
  const hour = Number(time.split(":")[0]);

  if (hour >= 9 && hour <= 12) return "morning";
  if (hour >= 13 && hour <= 18) return "afternoon";
  return "night";
}

function createAppointmentElement(appointment) {
  const item = document.createElement("div");
  item.classList.add("appointment-item");

  item.innerHTML = `
    <div class="appointment-time">${appointment.time}</div>
    <div class="appointment-main">
      <strong>${appointment.pet} / ${appointment.tutor}</strong>
      <span>${appointment.phone}</span>
    </div>
    <div class="appointment-service">${appointment.service}</div>
    <button class="delete-btn" data-id="${appointment.id}">Remover agendamento</button>
  `;

  const deleteBtn = item.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    appointments = appointments.filter((app) => app.id !== appointment.id);
    renderAppointments();
  });

  return item;
}

function renderAppointments() {
  morningList.innerHTML = "";
  afternoonList.innerHTML = "";
  nightList.innerHTML = "";

  const currentDate = selectedDate.value;

  const filtered = appointments
    .filter((appointment) => appointment.date === currentDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const morningAppointments = filtered.filter((a) => getPeriod(a.time) === "morning");
  const afternoonAppointments = filtered.filter((a) => getPeriod(a.time) === "afternoon");
  const nightAppointments = filtered.filter((a) => getPeriod(a.time) === "night");

  renderPeriodList(morningList, morningAppointments);
  renderPeriodList(afternoonList, afternoonAppointments);
  renderPeriodList(nightList, nightAppointments);
}

function renderPeriodList(container, items) {
  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-message");
    empty.textContent = "Nenhum agendamento nesse período.";
    container.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    container.appendChild(createAppointmentElement(item));
  });
}

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) return;

  appointments.push({
    id: crypto.randomUUID(),
    tutor: tutorName.value.trim(),
    pet: petName.value.trim(),
    phone: phone.value.trim(),
    service: service.value.trim(),
    date: appointmentDate.value,
    time: appointmentTime.value
  });

  renderAppointments();
  selectedDate.value = appointmentDate.value;
  closeModal();
  renderAppointments();
});

renderAppointments();