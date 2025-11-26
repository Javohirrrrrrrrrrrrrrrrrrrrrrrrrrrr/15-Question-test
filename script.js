 document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculate-btn');
    const resultDiv = document.getElementById('result');
    
    const correctAnswers = {
        q1: 'a',
        q2: ['a', 'b', 'c'],
        q3: 'b',
        q4: 'a',
        q5: 'a',
        q6: ['a', 'b', 'c'],
        q7: ['a', 'b'],
        q8: 'a',
        q9: 'a',
        q10: 'c',
        q11: ['a', 'b'],
        q12: 'a',
        q13: 'a',
        q14: ['a', 'b', 'c'],
        q15: 'a'
    };
    
    calculateBtn.addEventListener('click', function() {
        let totalScore = 0;
        let maxScore = 0;
        
        document.querySelectorAll('.question').forEach(question => {
            const questionId = Object.keys(correctAnswers)[question.dataset.index];
            const points = parseInt(question.dataset.points);
            maxScore += points;
            
            const radioInputs = question.querySelectorAll('input[type="radio"]:checked');
            if (radioInputs.length > 0) {
                const userAnswer = radioInputs[0].value;
                if (userAnswer === correctAnswers[questionId]) {
                    totalScore += points;
                }
            }
            
            const checkboxInputs = question.querySelectorAll('input[type="checkbox"]:checked');
            if (checkboxInputs.length > 0) {
                const userAnswers = Array.from(checkboxInputs).map(input => input.value);
                const correctAnswer = correctAnswers[questionId];
                
                if (userAnswers.length === correctAnswer.length && 
                    userAnswers.every(answer => correctAnswer.includes(answer))) {
                    totalScore += points;
                }
            }
        });
        
        resultDiv.style.display = 'block';
        resultDiv.textContent = `Sizning balingiz: ${totalScore} / ${maxScore}`;
        
        const percentage = (totalScore / maxScore) * 100;
        if (percentage >= 80) {
            resultDiv.className = 'result success';
        } else if (percentage >= 50) {
            resultDiv.className = 'result warning';
        } else {
            resultDiv.className = 'result danger';
        }
        
        document.querySelectorAll('.question').forEach((question, index) => {
            question.dataset.index = index;
        });
    });
});