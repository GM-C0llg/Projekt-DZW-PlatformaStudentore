let studentName = document.getElementById('studentProfileName');
let studentNotesForm = document.querySelector('.notesForm');
let studentSavedNotes = document.getElementById('savedNotes');
let studentQuizPanel = document.getElementById('quizPanel');
let studentExamRows = document.querySelectorAll('#exams .examTable tbody tr');

if (studentName) {
    let name = localStorage.getItem('campusName') || sessionStorage.getItem('campusName');
    studentName.textContent = name || 'Student demo';
    document.getElementById('studentProfileEmail').textContent = name ? 'Nuk ruhet në demo' : 'student@demo.edu';
    document.getElementById('studentProfileUniversity').textContent = localStorage.getItem('campusUniversity') || 'Nuk është caktuar';
    document.getElementById('studentProfileLevel').textContent = localStorage.getItem('campusLevel') || 'Nuk është caktuar';
}

function displayStudentNotes() {
    studentSavedNotes.textContent = '';
    let count = Number(localStorage.getItem('campusBasicNoteCount') || 0);
    let shown = 0;
    for (let i = 0; i < count; i++) {
        let key = 'campusBasicNote_' + i + '_';
        if (localStorage.getItem(key + 'deleted') === 'yes') {
            continue;
        }
        let titleText = localStorage.getItem(key + 'title');
        if (!titleText) {
            continue;
        }
        shown++;
        let card = document.createElement('article');
        card.className = 'noteCard';
        let heading = document.createElement('h3');
        heading.textContent = titleText;
        let course = document.createElement('p');
        course.textContent = localStorage.getItem(key + 'course');
        let body = document.createElement('p');
        body.textContent = localStorage.getItem(key + 'text');
        body.style.whiteSpace = 'pre-wrap';
        card.appendChild(heading);
        card.appendChild(course);
        card.appendChild(body);

        let fileName = localStorage.getItem(key + 'fileName');
        if (fileName) {
            let fileInfo = document.createElement('p');
            fileInfo.textContent = 'Skedari i zgjedhur: ' + fileName + ' (nuk është ruajtur në server)';
            card.appendChild(fileInfo);
        }
        let button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Fshij shënimin';
        button.addEventListener('click', function() {
            localStorage.setItem(key + 'deleted', 'yes');
            displayStudentNotes();
        });
        card.appendChild(button);
        studentSavedNotes.appendChild(card);
    }
    if (shown === 0) {
        studentSavedNotes.textContent = 'Ende nuk ke ruajtur shënime.';
    }
}

if (studentNotesForm && studentSavedNotes) {
    document.getElementById('saveNote').addEventListener('click', function() {
        let title = document.getElementById('noteTitle').value.trim();
        let text = document.getElementById('noteText').value.trim();
        let course = document.getElementById('noteCourse');
        let file = document.getElementById('noteFile').files[0];
        if (title === '' || text === '') {
            alert('Plotëso titullin dhe përmbajtjen e shënimit.');
            return;
        }
        let number = Number(localStorage.getItem('campusBasicNoteCount') || 0);
        let key = 'campusBasicNote_' + number + '_';
        localStorage.setItem(key + 'title', title);
        localStorage.setItem(key + 'text', text);
        localStorage.setItem(key + 'course', course.options[course.selectedIndex].textContent);
        if (file) {
            localStorage.setItem(key + 'fileName', file.name);
        }
        localStorage.setItem('campusBasicNoteCount', number + 1);
        studentNotesForm.reset();
        displayStudentNotes();
        if (file) {
            alert('Shënimi u ruajt, por dokumenti nuk u ngarkua. Vetëm emri i skedarit u shënua.');
        }
    });
    displayStudentNotes();
}

let studentExampleQuestions = [
    ['Cila fjalë në Java krijon një objekt të ri?', 'class', 'new', 'static', 'final', 1],
    ['Cila fjalë në Java përdoret për trashëgimi?', 'extends', 'private', 'return', 'void', 0],
    ['Kur është e vërtetë P AND Q?', 'Vetëm kur P është e vërtetë', 'Kur të dyja janë të vërteta', 'Kur të dyja janë false', 'Gjithmonë', 1],
    ['Çfarë nënkupton LIFO te Stack?', 'I fundit hyn, i pari del', 'I pari hyn, i pari del', 'Renditje alfabetike', 'Fshirje rastësore', 0],
    ['Sa bitë ka një adresë IPv4?', '8', '16', '32', '64', 2],
    ['Për çfarë shërben Primary Key?', 'Identifikon unikisht një rresht', 'Ndryshon ngjyrën e tabelës', 'Fshin tabelën', 'Ruhet vetëm në HTML', 0],
    ['Me cilin atribut të label lidhet id e input-it?', 'class', 'name', 'for', 'src', 2]
];

function studentSaveScore(quizId, score) {
    let key = 'campusBasicAttempts_' + quizId;
    let attempts = Number(localStorage.getItem(key) || 0);
    let total = Number(localStorage.getItem('campusBasicTotal_' + quizId) || 0);
    let best = Number(localStorage.getItem('campusBasicBest_' + quizId) || 0);
    localStorage.setItem(key, attempts + 1);
    localStorage.setItem('campusBasicTotal_' + quizId, total + score);
    if (score > best) {
        localStorage.setItem('campusBasicBest_' + quizId, score);
    }
}

function updateStudentProgress() {
    let progressRows = document.querySelectorAll('#progress .progressTable tbody tr');
    let totalAttempts = 0;
    let allPoints = 0;
    for (let row of progressRows) {
        let cells = row.querySelectorAll('td');
        let course = cells[0].textContent.trim();
        let attempts = 0;
        let best = 0;
        let points = 0;

        for (let i = 0; i < studentExamRows.length; i++) {
            let examCells = studentExamRows[i].querySelectorAll('td');
            if (examCells[0].textContent.trim() === course) {
                let id = 'example-' + i;
                attempts += Number(localStorage.getItem('campusBasicAttempts_' + id) || 0);
                points += Number(localStorage.getItem('campusBasicTotal_' + id) || 0);
                let quizBest = Number(localStorage.getItem('campusBasicBest_' + id) || 0);
                if (quizBest > best) {
                    best = quizBest;
                }
            }
        }

        let quizCount = Number(localStorage.getItem('campusBasicQuizCount') || 0);
        for (let i = 0; i < quizCount; i++) {
            let key = 'campusBasicQuiz_' + i + '_';
            if (localStorage.getItem(key + 'courseName') === course && localStorage.getItem(key + 'deleted') !== 'yes') {
                let id = 'published-' + i;
                attempts += Number(localStorage.getItem('campusBasicAttempts_' + id) || 0);
                points += Number(localStorage.getItem('campusBasicTotal_' + id) || 0);
                let quizBest = Number(localStorage.getItem('campusBasicBest_' + id) || 0);
                if (quizBest > best) {
                    best = quizBest;
                }
            }
        }
        cells[1].textContent = attempts;
        cells[2].textContent = attempts > 0 ? best + '%' : 'Pa rezultat';
        cells[3].textContent = points;
        totalAttempts += attempts;
        allPoints += points;
    }
    let cards = document.querySelectorAll('.studentSummary .summaryCard p');
    if (cards.length >= 4) {
        cards[2].textContent = totalAttempts;
        cards[3].textContent = allPoints;
    }
}

function startStudentQuiz(quizId, quizTitle, questionCount, exampleNumber) {
    studentQuizPanel.hidden = false;
    let questionIndex = 0;
    let correctCount = 0;

    function showStudentQuestion() {
        studentQuizPanel.textContent = '';
        let question = [];
        if (exampleNumber >= 0) {
            question = studentExampleQuestions[exampleNumber];
        } else {
            let quizNumber = Number(quizId.replace('published-', ''));
            let key = 'campusBasicQuiz_' + quizNumber + '_question_' + questionIndex + '_';
            for (let i = 0; i < 6; i++) {
                question.push(localStorage.getItem(key + i));
            }
        }
        let heading = document.createElement('h3');
        heading.textContent = quizTitle + ' (' + (questionIndex + 1) + '/' + questionCount + ')';
        let form = document.createElement('form');
        let promptText = document.createElement('p');
        promptText.textContent = question[0];
        form.appendChild(promptText);

        for (let i = 1; i <= 4; i++) {
            let label = document.createElement('label');
            label.style.display = 'block';
            let radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'studentQuizAnswer';
            radio.value = i - 1;
            label.appendChild(radio);
            label.appendChild(document.createTextNode(' ' + question[i]));
            form.appendChild(label);
        }
        let submitButton = document.createElement('button');
        submitButton.type = 'submit';
        if (questionIndex === questionCount - 1) {
            submitButton.textContent = 'Përfundo';
        } else {
            submitButton.textContent = 'Pyetja tjetër';
        }
        form.appendChild(submitButton);
        let cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.textContent = 'Anulo';
        cancelButton.addEventListener('click', function() {
            studentQuizPanel.hidden = true;
        });
        form.appendChild(cancelButton);

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            let selected = form.querySelector('input[name="studentQuizAnswer"]:checked');
            if (!selected) {
                alert('Zgjidh një alternativë.');
                return;
            }
            if (Number(selected.value) === Number(question[5])) {
                correctCount++;
            }
            questionIndex++;
            if (questionIndex < questionCount) {
                showStudentQuestion();
            } else {
                let score = Math.round(correctCount * 100 / questionCount);
                studentSaveScore(quizId, score);
                studentQuizPanel.hidden = true;
                updateStudentProgress();
                alert('Kuizi përfundoi! Rezultati: ' + score + '% (' + correctCount + '/' + questionCount + ').');
            }
        });
        studentQuizPanel.appendChild(heading);
        studentQuizPanel.appendChild(form);
    }
    showStudentQuestion();
}

if (studentQuizPanel && studentExamRows.length > 0) {
    for (let i = 0; i < studentExamRows.length; i++) {
        let cells = studentExamRows[i].querySelectorAll('td');
        cells[2].textContent = '1 (demo)';
        let button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Provo';
        button.addEventListener('click', function() {
            startStudentQuiz('example-' + i, cells[1].textContent, 1, i);
        });
        cells[3].appendChild(document.createTextNode(' '));
        cells[3].appendChild(button);
    }

    let publishedCount = Number(localStorage.getItem('campusBasicQuizCount') || 0);
    let tableBody = document.querySelector('#exams .examTable tbody');
    for (let i = 0; i < publishedCount; i++) {
        let key = 'campusBasicQuiz_' + i + '_';
        if (localStorage.getItem(key + 'deleted') === 'yes') {
            continue;
        }
        let title = localStorage.getItem(key + 'title');
        let count = Number(localStorage.getItem(key + 'questionCount') || 0);
        if (!title || count === 0) {
            continue;
        }
        let row = document.createElement('tr');
        let course = document.createElement('td');
        let titleCell = document.createElement('td');
        let number = document.createElement('td');
        let action = document.createElement('td');
        course.textContent = localStorage.getItem(key + 'courseName');
        titleCell.textContent = title;
        number.textContent = count;
        action.textContent = 'I publikuar ';
        let button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Provo';
        button.addEventListener('click', function() {
            startStudentQuiz('published-' + i, title, count, -1);
        });
        action.appendChild(button);
        row.appendChild(course);
        row.appendChild(titleCell);
        row.appendChild(number);
        row.appendChild(action);
        tableBody.appendChild(row);
    }
    updateStudentProgress();
}