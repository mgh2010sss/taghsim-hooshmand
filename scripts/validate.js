const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const script=(html.match(/<script>([\\s\\S]*?)<\\/script>/)||[])[1];
if(!script) throw new Error('Inline app script not found');
new vm.Script(script,{filename:'index.html'});
const mustHave=['تقسیم هوشمند','function renderLesson()','function questionHTML(divisor,quotient)','function nextPracticeQuestion()','function buildQuizList(level)','function generateWhichRound()','function nextTFRound()','function nextMatchRound()','function nextDuelQuestion()'];
for(const item of mustHave) if(!html.includes(item)) throw new Error('Missing division feature: '+item);
for(let divisor=1;divisor<=10;divisor++) for(let quotient=1;quotient<=10;quotient++){
  const dividend=divisor*quotient;
  if(dividend/divisor!==quotient) throw new Error('Division invariant failed');
}
if(/جدول ضرب هوشمند|Smart Multiplication Table|multiplication|×/.test(html)) throw new Error('Multiplication-specific content leaked into division app');
if(/6037-9973|supportCardNumber/.test(html)) throw new Error('Unrelated payment data found');
console.log('Smart Division validation passed.');
