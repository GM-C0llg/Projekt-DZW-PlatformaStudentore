let librarySearch = document.getElementById('resourceSearch');
let libraryList = document.getElementById('resourceList');
let libraryCourse = document.getElementById('courseFilter');
let libraryReview = document.getElementById('reviewFilter');
let librarySort = document.getElementById('sortFilter');
let libraryCount = document.getElementById('resultCount');
let libraryEmpty = document.getElementById('emptyState');
let libraryClear = document.getElementById('clearSearch');
let libraryPdfDialog = document.getElementById('pdfDialog');
let libraryUploadDialog = document.getElementById('uploadDialog');
let libraryCards = [];

function updateLibrary() {
    for (let i = 0; i < libraryCards.length; i++) {
        for (let j = i + 1; j < libraryCards.length; j++) {
            let first = libraryCards[i];
            let second = libraryCards[j];
            let change = false;
            if (librarySort.value === 'recent') {
                change = first.getAttribute('data-date') < second.getAttribute('data-date');
            } else if (librarySort.value === 'helpful') {
                change = Number(first.getAttribute('data-helpful')) < Number(second.getAttribute('data-helpful'));
            } else if (librarySort.value === 'title') {
                change = first.getAttribute('data-title').toLowerCase() > second.getAttribute('data-title').toLowerCase();
            } else {
                change = Number(first.getAttribute('data-order')) > Number(second.getAttribute('data-order'));
            }
            if (change) {
                libraryCards[i] = second;
                libraryCards[j] = first;
            }
        }
    }

    let visible = 0;
    let searchText = librarySearch.value.trim().toLowerCase();
    for (let i = 0; i < libraryCards.length; i++) {
        let card = libraryCards[i];
        let title = card.getAttribute('data-title');
        let keywords = card.getAttribute('data-keywords');
        let subject = card.querySelector('.resourceMeta').textContent;
        let fullText = (title + ' ' + keywords + ' ' + subject).toLowerCase();
        let matchesText = fullText.indexOf(searchText) !== -1;
        let matchesCourse = libraryCourse.value === 'all' || card.getAttribute('data-course') === libraryCourse.value;
        let matchesReview = libraryReview.value === 'all' || card.getAttribute('data-reviewed') === libraryReview.value;
        card.hidden = !matchesText || !matchesCourse || !matchesReview;
        if (!card.hidden) {
            visible++;
        }
        libraryList.appendChild(card);
    }
    libraryCount.textContent = visible + (visible === 1 ? ' material' : ' materiale');
    libraryEmpty.hidden = visible > 0;
    libraryClear.hidden = librarySearch.value === '';
}

function resetLibraryFilters() {
    librarySearch.value = '';
    libraryCourse.value = 'all';
    libraryReview.value = 'all';
    librarySort.value = 'relevant';
    updateLibrary();
}

function setupLibraryCard(card) {
    let resourceId = card.getAttribute('data-resource-id');
    let button = card.querySelector('.helpfulBtn');
    let number = card.querySelector('.helpfulNumber');
    let viewButton = card.querySelector('.viewPdf');
    let originalNumber = Number(card.getAttribute('data-helpful'));
    let liked = localStorage.getItem('campusBasicHelpful_' + resourceId) === 'yes';

    function updateHelpfulButton() {
        let current = originalNumber;
        if (liked) {
            current++;
        }
        card.setAttribute('data-helpful', current);
        number.textContent = current;
        button.setAttribute('aria-pressed', String(liked));
    }

    if (button && number) {
        button.addEventListener('click', function() {
            liked = !liked;
            if (liked) {
                localStorage.setItem('campusBasicHelpful_' + resourceId, 'yes');
            } else {
                localStorage.removeItem('campusBasicHelpful_' + resourceId);
            }
            updateHelpfulButton();
            updateLibrary();
        });
        updateHelpfulButton();
    }

    if (viewButton && libraryPdfDialog) {
        viewButton.addEventListener('click', function() {
            let path = viewButton.getAttribute('data-pdf');
            document.getElementById('pdfViewer').src = path;
            document.getElementById('pdfDialogTitle').textContent = viewButton.getAttribute('data-title');
            document.getElementById('openPdfNewTab').href = path;
            libraryPdfDialog.showModal();
        });
    }
}

if (libraryList && librarySearch && libraryCourse && librarySort) {
    let originalCards = libraryList.querySelectorAll('.resourceCard');
    for (let i = 0; i < originalCards.length; i++) {
        originalCards[i].setAttribute('data-order', i);
        setupLibraryCard(originalCards[i]);
        libraryCards.push(originalCards[i]);
    }

    librarySearch.addEventListener('input', updateLibrary);
    libraryCourse.addEventListener('change', updateLibrary);
    libraryReview.addEventListener('change', updateLibrary);
    librarySort.addEventListener('change', updateLibrary);
    libraryClear.addEventListener('click', function() {
        librarySearch.value = '';
        updateLibrary();
        librarySearch.focus();
    });
    document.getElementById('resetFilters').addEventListener('click', resetLibraryFilters);
    document.getElementById('emptyReset').addEventListener('click', resetLibraryFilters);

    if (libraryPdfDialog) {
        document.getElementById('closePdf').addEventListener('click', function() {
            libraryPdfDialog.close();
        });
        libraryPdfDialog.addEventListener('close', function() {
            document.getElementById('pdfViewer').removeAttribute('src');
        });
    }

    let uploadForm = document.getElementById('uploadForm');
    if (uploadForm && libraryUploadDialog) {
        document.getElementById('openUpload').addEventListener('click', function() {
            libraryUploadDialog.showModal();
        });
        function closeLibraryUpload() {
            libraryUploadDialog.close();
            document.getElementById('uploadMessage').textContent = '';
        }
        document.getElementById('closeUpload').addEventListener('click', closeLibraryUpload);
        document.getElementById('cancelUpload').addEventListener('click', closeLibraryUpload);

        uploadForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let title = document.getElementById('uploadTitle').value.trim();
            let description = document.getElementById('uploadDescription').value.trim();
            let courseInput = document.getElementById('uploadCourse');
            let file = document.getElementById('uploadFile').files[0];
            let message = document.getElementById('uploadMessage');

            if (title === '' || courseInput.value === '' || !file) {
                message.textContent = 'Plotëso titullin, lëndën dhe zgjidh një PDF.';
                return;
            }
            if (file.size > 10 * 1024 * 1024 || file.name.toLowerCase().indexOf('.pdf') !== file.name.length - 4) {
                message.textContent = 'Lejohet vetëm PDF deri në 10 MB.';
                return;
            }

            let card = document.createElement('article');
            card.className = 'resourceCard';
            card.setAttribute('data-resource-id', 'demo-' + libraryCards.length);
            card.setAttribute('data-course', courseInput.value);
            card.setAttribute('data-reviewed', 'unreviewed');
            card.setAttribute('data-helpful', '0');
            card.setAttribute('data-date', '9999-01-01');
            card.setAttribute('data-title', title);
            card.setAttribute('data-keywords', description);
            card.setAttribute('data-order', libraryCards.length);
            let details = document.createElement('div');
            details.className = 'resourceDetails';
            let heading = document.createElement('h3');
            heading.textContent = title;
            let meta = document.createElement('p');
            meta.className = 'resourceMeta';
            meta.textContent = courseInput.options[courseInput.selectedIndex].textContent + ' | Demo';
            let info = document.createElement('p');
            info.className = 'resourceDescription';
            info.textContent = description + ' (Emri i skedarit: ' + file.name + '. PDF nuk është ngarkuar në server.)';
            details.appendChild(heading);
            details.appendChild(meta);
            details.appendChild(info);
            card.appendChild(details);
            libraryList.appendChild(card);
            libraryCards.push(card);
            uploadForm.reset();
            closeLibraryUpload();
            resetLibraryFilters();
            alert('Materiali u shfaq vetëm si demonstrim. PDF-ja nuk është ruajtur ose ngarkuar.');
        });
    }
    updateLibrary();
  }