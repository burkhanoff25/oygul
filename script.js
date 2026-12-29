// Moliyaviy kalkulyator
const studentsEl = document.getElementById('students');
const tuitionEl = document.getElementById('tuition');
const extraEl = document.getElementById('extra');
const capexEl = document.getElementById('capex');

function updateCalc() {
  const students = Number(studentsEl.value);
  const tuition = Number(tuitionEl.value);
  const extra = Number(extraEl.value);
  const capex = Number(capexEl.value);

  document.getElementById('studentsVal').textContent = students;
  document.getElementById('tuitionVal').textContent = tuition;
  document.getElementById('extraVal').textContent = extra;
  document.getElementById('capexVal').textContent = capex;

  const revenue = (students * tuition) + extra;
  const opex = 1200 + 600 + (Math.ceil(students / 15) * 1100) + (students * 40) + 400;
  const profit = revenue - opex;
  const payback = profit > 0 ? (capex / profit).toFixed(1) + ' oy' : '—';

  document.getElementById('revenueOut').textContent = '$' + revenue.toLocaleString();
  document.getElementById('opexOut').textContent = '$' + opex.toLocaleString();
  document.getElementById('profitOut').textContent = (profit >= 0 ? '$' : '-$') + Math.abs(profit).toLocaleString();
  document.getElementById('paybackOut').textContent = payback;
}

[studentsEl, tuitionEl, extraEl, capexEl].forEach((el) => {
  el.addEventListener('input', updateCalc);
});
updateCalc();

// Pitch Deck slaydlari
const slides = document.querySelectorAll('.slide');
const counter = document.getElementById('slideCounter');
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
  counter.textContent = `${index + 1} / ${slides.length}`;
}

document.getElementById('prevBtn').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

document.getElementById('nextBtn').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

// Admin Panel (Login va Dashboard)
const ADMIN_LOGIN = '@oygul725@gmail.com';
const ADMIN_PASS = 'oygul2013';

const openAdminBtn = document.getElementById('openAdminBtn');
const adminModal = document.getElementById('adminModal');
const closeAdminModal = document.getElementById('closeAdminModal');
const adminLoginForm = document.getElementById('adminLoginForm');
const loginError = document.getElementById('loginError');
const adminDashboard = document.getElementById('adminDashboard');
const logoutBtn = document.getElementById('logoutBtn');

openAdminBtn.addEventListener('click', () => {
  if (!adminDashboard.classList.contains('hidden')) {
    adminDashboard.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  loginError.classList.add('hidden');
  adminModal.classList.remove('hidden');
  adminModal.classList.add('flex');
});

closeAdminModal.addEventListener('click', () => {
  adminModal.classList.add('hidden');
  adminModal.classList.remove('flex');
});

adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('adminEmail').value.trim();
  const pass = document.getElementById('adminPassword').value;

  if (email === ADMIN_LOGIN && pass === ADMIN_PASS) {
    adminModal.classList.add('hidden');
    adminModal.classList.remove('flex');
    adminDashboard.classList.remove('hidden');
    adminDashboard.scrollIntoView({ behavior: 'smooth' });
    adminLoginForm.reset();
  } else {
    loginError.classList.remove('hidden');
  }
});

logoutBtn.addEventListener('click', () => {
  adminDashboard.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Admin Dashboard ichidagi o'quvchilar ro'yxati (localStorage bilan)
const STORAGE_KEY = 'future_devs_students';
const defaultStudents = [
  { name: 'Ali Karimov', group: 'Frontend IT', status: 'Keldi (08:25)' },
  { name: 'Madina Rahimova', group: 'Robototexnika & AI', status: 'Keldi (08:28)' },
  { name: 'Javohir Tursunov', group: 'IELTS & Startap', status: 'Keldi (08:31)' }
];

let demoStudents = defaultStudents;
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) demoStudents = JSON.parse(saved);
} catch (err) {
  demoStudents = defaultStudents;
}

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoStudents));
  } catch (err) {
    // ignore storage errors
  }
}

const studentTableBody = document.getElementById('studentTableBody');
const adminTotalStudents = document.getElementById('adminTotalStudents');
const addStudentForm = document.getElementById('addStudentForm');

function renderStudents() {
  adminTotalStudents.textContent = demoStudents.length;
  studentTableBody.innerHTML = demoStudents
    .map(
      (s, i) => `
      <tr class="hover:bg-slate-800/40">
        <td class="py-3 px-4 font-medium text-white">${s.name}</td>
        <td class="py-3 px-4 text-slate-300">${s.group}</td>
        <td class="py-3 px-4"><span class="bg-emerald-500/15 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full">${s.status}</span></td>
        <td class="py-3 px-4 text-right">
          <button onclick="removeStudent(${i})" class="text-rose-400 hover:text-rose-300 text-xs font-semibold">O‘chirish</button>
        </td>
      </tr>
    `
    )
    .join('');
}

window.removeStudent = function (index) {
  demoStudents.splice(index, 1);
  saveStudents();
  renderStudents();
};

addStudentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('newStudentName').value.trim();
  const group = document.getElementById('newStudentGroup').value.trim();
  if (!name || !group) return;

  demoStudents.push({ name, group, status: 'Yangi qo‘shildi' });
  saveStudents();
  addStudentForm.reset();
  renderStudents();
});

renderStudents();
