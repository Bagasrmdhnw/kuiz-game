let quizData=[], currentQuiz=0, score=0, timeLeft=15, timerInterval;
const quizEl=document.getElementById('quiz'),
      nextBtn=document.getElementById('next-btn'),
      scoreEl=document.getElementById('score'),
      timerEl=document.getElementById('timer');

fetch('soal.json')
  .then(r => r.json())
  .then(data => { quizData = data; loadQuiz(); })
  .catch(e => console.error("Gagal load soal:", e));

function loadQuiz(){
  quizEl.innerHTML=""; 
  timeLeft=15; 
  timerEl.innerText=`Waktu: ${timeLeft} detik`;

  const currentData=quizData[currentQuiz];

  // Soal urutan
  const soalUrutan = document.createElement('div');
  soalUrutan.className = 'soal-urutan';
  soalUrutan.innerText = `Soal ${currentQuiz+1} dari ${quizData.length}`;
  quizEl.appendChild(soalUrutan);

  // Pertanyaan
  const questionEl=document.createElement('div'); 
  questionEl.className='question'; 
  questionEl.innerText=currentData.question; 
  quizEl.appendChild(questionEl);
  
  // Opsi jawaban
  currentData.options.forEach(option=>{
    const optionEl=document.createElement('div'); 
    optionEl.className='option'; 
    optionEl.innerText=option;
    optionEl.addEventListener('click',()=>selectOption(optionEl,option));
    quizEl.appendChild(optionEl);
  });

  nextBtn.style.display='none'; 
  startTimer();
}

function startTimer(){
  clearInterval(timerInterval); 
  timerInterval=setInterval(()=>{
    timeLeft--; 
    timerEl.innerText=`Waktu: ${timeLeft} detik`; 
    if(timeLeft<=0){ 
      clearInterval(timerInterval); 
      revealAnswer(null); 
    }
  },1000);
}

function selectOption(optionEl,selected){
  clearInterval(timerInterval);
  revealAnswer(optionEl,selected);
}

function revealAnswer(optionEl,selected){
  const correctAnswer=quizData[currentQuiz].answer;
  document.querySelectorAll('.option').forEach(opt=>{
    if(opt.innerText===correctAnswer) opt.style.backgroundColor='#81c784'; // hijau jawaban benar
    else if(opt.innerText===selected) opt.style.backgroundColor='#e57373'; // merah jawaban salah
    opt.style.pointerEvents='none';
  });
  
  if(selected===correctAnswer) score++;
  scoreEl.innerText=`Skor: ${score}`; // live score

  nextBtn.style.display='inline-block';
}

nextBtn.addEventListener('click',()=>{
  currentQuiz++;
  if(currentQuiz<quizData.length){
    loadQuiz();
  } else {
    const persen = Math.round((score/quizData.length)*100);
    quizEl.innerHTML=`
      <h2>Kuiz selesai!</h2>
      <p style="font-size:18px;">Skor kamu: ${persen} (${score}/${quizData.length})</p>
    `;
    nextBtn.style.display='none';
    timerEl.style.display='none';
  }
});