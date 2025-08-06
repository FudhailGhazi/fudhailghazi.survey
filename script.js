const questions = [
  { text: '1. Kamu lebih suka bekerja secara...', name: 'q1', options: ['Sendiri', 'Dalam tim'] },
  { text: '2. Saat belajar, kamu lebih suka...', name: 'q2', options: ['Melihat gambar/video', 'Mendengar atau membaca'] },
  { text: '3. Saat menyelesaikan masalah, kamu...', name: 'q3', options: ['Analitis dan logis', 'Imajinatif dan kreatif'] },
  { text: '4. Kamu lebih nyaman saat...', name: 'q4', options: ['Bekerja dengan deadline', 'Bekerja bebas tanpa tekanan'] },
  { text: '5. Kamu lebih tertarik pada...', name: 'q5', options: ['Teknologi dan sistem', 'Desain dan komunikasi'] },
  { text: '6. Dalam diskusi, kamu lebih suka...', name: 'q6', options: ['Mendengarkan', 'Berpendapat aktif'] },
  { text: '7. Kamu lebih suka aktivitas yang...', name: 'q7', options: ['Terstruktur dan terencana', 'Spontan dan fleksibel'] },
  { text: '8. Gaya belajar kamu lebih ke arah...', name: 'q8', options: ['Praktik langsung', 'Teori dan pemahaman'] },
  { text: '9. Dalam kelompok, kamu biasanya...', name: 'q9', options: ['Menjadi pemimpin', 'Mendukung di belakang layar'] },
  { text: '10. Kamu lebih percaya pada...', name: 'q10', options: ['Data dan fakta', 'Insting dan intuisi'] },
];

let currentPage = 0;
const questionsPerPage = 2;
const answers = {};

function renderQuestions() {
  const container = document.getElementById('questionContainer');
  container.innerHTML = '';

  const start = currentPage * questionsPerPage;
  const end = Math.min(start + questionsPerPage, questions.length);

  for (let i = start; i < end; i++) {
    const q = questions[i];
    const div = document.createElement('div');
    div.className = 'mb-6';
    div.innerHTML = `
      <p class="font-semibold mb-2">${q.text}</p>
      ${q.options
        .map((option) => {
          const checked = answers[q.name] === option ? 'checked' : '';
          return `
          <label class="block mb-1">
            <input type="radio" name="${q.name}" value="${option}" class="mr-2" ${checked}>
            ${option}
          </label>
        `;
        })
        .join('')}
    `;
    container.appendChild(div);
  }

  // Tampilkan/sembunyikan tombol navigasi
  const isLastPage = currentPage === Math.floor((questions.length - 1) / questionsPerPage);
  document.getElementById('prevBtn').classList.toggle('hidden', currentPage === 0);
  document.getElementById('nextBtn').classList.toggle('hidden', isLastPage);
  document.getElementById('submitBtn').classList.toggle('hidden', !isLastPage);
}

window.addEventListener('change', (e) => {
  if (e.target.name && e.target.type === 'radio') {
    answers[e.target.name] = e.target.value;
  }
});

document.getElementById('prevBtn').addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    renderQuestions();
  }
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentPage++;
  renderQuestions();
});

document.getElementById('submitBtn').addEventListener('click', () => {
  // Validasi semua pertanyaan terjawab
  for (let i = 1; i <= questions.length; i++) {
    if (!answers[`q${i}`]) {
      alert(`Pertanyaan ${i} belum dijawab!`);
      return;
    }
  }

  // Skoring berdasarkan pilihan
  const skor = Object.values(answers).filter((ans) => ['Sendiri', 'Melihat gambar/video', 'Analitis dan logis', 'Teknologi dan sistem', 'Praktik langsung', 'Data dan fakta'].includes(ans)).length;

  let result = '';
  if (skor >= 8) {
    result = "Kamu adalah tipe 'Analytical Thinker'. Cocok jadi Programmer/Data Scientist.";
  } else if (skor >= 5) {
    result = "Kamu adalah tipe 'Balanced Explorer'. Cocok di banyak bidang teknologi dan desain.";
  } else {
    result = "Kamu adalah tipe 'Creative Leader'. Cocok jadi UI/UX Designer, Content Creator, atau Project Manager.";
  }

  // Tampilkan hasil
  document.getElementById('resultText').innerText = result;
  document.getElementById('result').classList.remove('hidden');

  // Sembunyikan pertanyaan dan tombol
  document.getElementById('questionContainer').classList.add('hidden');
  document.getElementById('navButtons').classList.add('hidden');
});

renderQuestions();
