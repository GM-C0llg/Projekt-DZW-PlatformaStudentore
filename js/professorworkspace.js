let professorName = document.getElementById('professorProfileName');
let professorForm = document.querySelector('.quizForm');
let professorQuestions = [];
let professorQuestionList = document.getElementById('questionList');
let professorMessage = document.getElementById('quizBuilderStatus');

if (professorName) {
    professorName.textContent = 'Profesor demo';
    document.getElementById('professorProfileEmail').textContent = 'professor@demo.edu';
    document.getElementById('professorProfileUniversity').textContent = 'Universitet demonstrues';
    document.getElementById('professorProfileStatus').textContent = 'Llogari demo';
}

function displayProfessorQuestions() {
    professorQuestionList.textContent = '';
    for (let i = 0; i < professorQuestions.length; i++) {
        let item = document.createElement('li');
        item.textContent = professorQuestions[i][0];
        let button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Hiq';
        button.addEventListener('click', function() {
            for (let j = i; j < professorQuestions.length - 1; j++) {
                professorQuestions[j] = professorQuestions[j + 1];
            }
            professorQuestions.length--;
            displayProfessorQuestions();
        });
        item.appendChild(button);
        professorQuestionList.appendChild(item);
    }
    professorMessage.textContent = professorQuestions.length + ' pyetje të përgatitura.';
}

function professorQuizResult(row, quizId) {
    let attempts = Number(localStorage.getItem('campusBasicAttempts_' + quizId) || 0);
    let total = Number(localStorage.getItem('campusBasicTotal_' + quizId) || 0);
    let cells = row.querySelectorAll('td');
    cells[2].textContent = attempts;
    if (attempts > 0) {
        cells[3].textContent = Math.round(total / attempts) + '%';
    } else {
        cells[3].textContent = 'Pa rezultat';
    }
    return attempts;
}

function displayProfessorQuizzes() {
    let assessments = document.querySelector('#assessments .examTable tbody');
    let resultsTable = document.querySelector('#results .resultsTable tbody');
    let oldRows = document.querySelectorAll('.publishedQuizRow');
    for (let row of oldRows) {
        row.remove();
    }

    let initialResultRows = resultsTable.querySelectorAll('tr');
    let initialQuizIds = ['example-0', 'example-1', 'example-3'];
    let allAttempts = 0;
    for (let i = 0; i < 3; i++) {
        allAttempts += professorQuizResult(initialResultRows[i], initialQuizIds[i]);
    }

    let published = 0;
    let totalQuestions = 3;
    let quizCount = Number(localStorage.getItem('campusBasicQuizCount') || 0);
    for (let i = 0; i < quizCount; i++) {
        let key = 'campusBasicQuiz_' + i + '_';
        if (localStorage.getItem(key + 'deleted') === 'yes') {
            continue;
        }
        let title = localStorage.getItem(key + 'title');
        let course = localStorage.getItem(key + 'courseName');
        let count = Number(localStorage.getItem(key + 'questionCount') || 0);
        if (!title || count === 0) {
            continue;
        }
        published++;
        totalQuestions += count;

        let row = document.createElement('tr');
        row.className = 'publishedQuizRow';
        let values = [course, title, count, 'I publikuar (demo)'];
        for (let value of values) {
            let cell = document.createElement('td');
            cell.textContent = value;
            row.appendChild(cell);
        }
        let action = document.createElement('td');
        let button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Fshij kuizin';
        button.addEventListener('click', function() {
            if (confirm('Ta fshij këtë kuiz demonstrues?')) {
                localStorage.setItem(key + 'deleted', 'yes');
                displayProfessorQuizzes();
            }
        });
        action.appendChild(button);
        row.appendChild(action);
        assessments.appendChild(row);

        let resultRow = document.createElement('tr');
        resultRow.className = 'publishedQuizRow';
        let resultValues = [course, title, '0', 'Pa rezultat'];
        for (let value of resultValues) {
            let cell = document.createElement('td');
            cell.textContent = value;
            resultRow.appendChild(cell);
        }
        resultsTable.appendChild(resultRow);
        allAttempts += professorQuizResult(resultRow, 'published-' + i);
    }

    let cards = document.querySelectorAll('.professorSummary .summaryCard p');
    if (cards.length >= 4) {
        cards[1].textContent = 3 + published;
        cards[2].textContent = allAttempts;
        cards[3].textContent = totalQuestions;
    }
}

if (professorForm && professorQuestionList && professorMessage) {
    document.getElementById('addQuestion').addEventListener('click', function() {
        let text = document.getElementById('questionText').value.trim();
        let a = document.getElementById('answerA').value.trim();
        let b = document.getElementById('answerB').value.trim();
        let c = document.getElementById('answerC').value.trim();
        let d = document.getElementById('answerD').value.trim();
        let correct = document.getElementById('correctAnswer').value;
        if (text === '' || a === '' || b === '' || c === '' || d === '') {
            professorMessage.textContent = 'Plotëso pyetjen dhe të katër alternativat.';
            return;
        }
        let correctNumber = 0;
        if (correct === 'b') {
            correctNumber = 1;
        } else if (correct === 'c') {
            correctNumber = 2;
        } else if (correct === 'd') {
            correctNumber = 3;
        }
        professorQuestions.push([text, a, b, c, d, correctNumber]);
        let ids = ['questionText', 'answerA', 'answerB', 'answerC', 'answerD'];
        for (let id of ids) {
            document.getElementById(id).value = '';
        }
        displayProfessorQuestions();
    });

    document.getElementById('publishQuiz').addEventListener('click', function() {
        let title = document.getElementById('quizTitle').value.trim();
        let lecture = document.getElementById('quizLecture').value.trim();
        let courseInput = document.getElementById('quizCourse');
        if (title === '' || lecture === '') {
            professorMessage.textContent = 'Shkruaj titullin dhe temën e ligjëratës.';
            return;
        }
        if (professorQuestions.length === 0) {
            professorMessage.textContent = 'Shto të paktën një pyetje para publikimit.';
            return;
        }
        let quizNumber = Number(localStorage.getItem('campusBasicQuizCount') || 0);
        let key = 'campusBasicQuiz_' + quizNumber + '_';
        localStorage.setItem(key + 'title', title);
        localStorage.setItem(key + 'lecture', lecture);
        localStorage.setItem(key + 'course', courseInput.value);
        localStorage.setItem(key + 'courseName', courseInput.options[courseInput.selectedIndex].textContent);
        localStorage.setItem(key + 'type', document.getElementById('quizType').value);
        localStorage.setItem(key + 'instructions', document.getElementById('quizInstructions').value.trim());
        localStorage.setItem(key + 'questionCount', professorQuestions.length);
        for (let i = 0; i < professorQuestions.length; i++) {
            for (let j = 0; j < 6; j++) {
                localStorage.setItem(key + 'question_' + i + '_' + j, professorQuestions[i][j]);
            }
        }
        localStorage.setItem('campusBasicQuizCount', quizNumber + 1);
        professorQuestions = [];
        professorForm.reset();
        displayProfessorQuestions();
        displayProfessorQuizzes();
        professorMessage.textContent = 'Kuizi u publikua në këtë shfletues dhe shfaqet te Studenti.';
    });

    let originalRows = document.querySelectorAll('#assessments .examTable tbody tr');
    for (let row of originalRows) {
        let cells = row.querySelectorAll('td');
        cells[2].textContent = '1 (demo)';
        let button = row.querySelector('button');
        button.textContent = 'Krijo version';
        button.addEventListener('click', function() {
            if (cells[0].textContent.indexOf('Algoritme') !== -1) {
                document.getElementById('quizCourse').value = 'algorithms';
            } else {
                document.getElementById('quizCourse').value = 'cs2';
            }
            document.getElementById('quizLecture').value = cells[1].textContent;
            document.getElementById('quizTitle').value = cells[1].textContent + ' (version i ri)';
            window.location.hash = 'createQuiz';
            professorMessage.textContent = 'Plotëso pyetjet dhe publiko versionin e ri.';
        });
    }
    displayProfessorQuestions();
    displayProfessorQuizzes();
}