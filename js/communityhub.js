let postFeed = document.querySelector('.discussionFeed');
let postSort = document.getElementById('sort');
let postCourse = document.getElementById('course');
let postCount = document.getElementById('postCount');
let noPosts = document.getElementById('noPosts');
let postDialog = document.getElementById('postDialog');
let postForm = document.getElementById('postForm');
let compactPosts = false;
let postCards = [];

function communityCourseName(value) {
    let options = postCourse.options;
    for (let i = 0; i < options.length; i++) {
        if (options[i].value === value) {
            return options[i].textContent;
        }
    }
    return 'Lëndë tjetër';
}

function addCommunityPost(titleText, bodyText, courseValue, postId, order) {
    let card = document.createElement('article');
    card.className = 'postCard';
    card.setAttribute('data-id', postId);
    card.setAttribute('data-course', courseValue);
    card.setAttribute('data-order', order);
    card.setAttribute('data-comments', 0);

    let title = document.createElement('h3');
    title.textContent = titleText;
    let body = document.createElement('p');
    body.className = 'postDescription';
    body.textContent = bodyText;
    let info = document.createElement('p');
    info.className = 'postInfo';

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(info);
    postFeed.appendChild(card);
    prepareCommunityPost(card);
    postCards.push(card);
}

function prepareCommunityPost(card) {
    let postId = card.getAttribute('data-id');
    let count = Number(card.getAttribute('data-comments'));
    let extraCount = Number(localStorage.getItem('campusBasicComments_' + postId) || 0);
    let info = card.querySelector('.postInfo');
    let text = card.querySelector('p');
    if (text) {
        text.className = 'postDescription';
    }

    let commentButton = document.createElement('button');
    commentButton.type = 'button';
    commentButton.textContent = 'Komento';

    function updateInfo() {
        info.textContent = communityCourseName(card.getAttribute('data-course')) + ' | ' + count + ' komente';
        card.setAttribute('data-comments', count);
    }

    for (let i = 0; i < extraCount; i++) {
        let saved = localStorage.getItem('campusBasicComment_' + postId + '_' + i);
        if (saved !== null) {
            let paragraph = document.createElement('p');
            paragraph.className = 'postComment';
            paragraph.textContent = 'Komenti: ' + saved;
            card.appendChild(paragraph);
        }
    }
    count += extraCount;
    updateInfo();
    card.appendChild(commentButton);

    commentButton.addEventListener('click', function() {
        let answer = prompt('Shkruaj komentin tënd:');
        if (answer === null || answer.trim() === '') {
            return;
        }
        answer = answer.trim();
        if (answer.length > 500) {
            alert('Komenti mund të ketë deri në 500 karaktere.');
            return;
        }
        localStorage.setItem('campusBasicComment_' + postId + '_' + extraCount, answer);
        extraCount++;
        localStorage.setItem('campusBasicComments_' + postId, extraCount);
        let paragraph = document.createElement('p');
        paragraph.className = 'postComment';
        paragraph.textContent = 'Komenti: ' + answer;
        card.insertBefore(paragraph, commentButton);
        count++;
        updateInfo();
        updateCommunityPosts();
    });
}

function updateCommunityPosts() {
    for (let i = 0; i < postCards.length; i++) {
        for (let j = i + 1; j < postCards.length; j++) {
            let first = postCards[i];
            let second = postCards[j];
            let swap = false;
            if (postSort.value === 'popular') {
                swap = Number(first.getAttribute('data-comments')) < Number(second.getAttribute('data-comments'));
            } else {
                swap = Number(first.getAttribute('data-order')) < Number(second.getAttribute('data-order'));
            }
            if (swap) {
                postCards[i] = second;
                postCards[j] = first;
            }
        }
    }

    let visible = 0;
    for (let i = 0; i < postCards.length; i++) {
        let card = postCards[i];
        let matchesCourse = postCourse.value === 'all' || card.getAttribute('data-course') === postCourse.value;
        let matchesUnanswered = postSort.value !== 'unanswered' || Number(card.getAttribute('data-comments')) === 0;
        card.hidden = !matchesCourse || !matchesUnanswered;
        if (!card.hidden) {
            visible++;
        }
        let description = card.querySelector('.postDescription');
        if (description) {
            description.hidden = compactPosts;
        }
        postFeed.appendChild(card);
    }
    if (postCount) {
        postCount.textContent = visible + ' diskutime';
    }
    if (noPosts) {
        noPosts.hidden = visible !== 0;
    }
}

if (postFeed && postSort && postCourse) {
    let originalPosts = postFeed.querySelectorAll('.postCard');
    let originalCourses = ['cs2', 'algo', 'design'];
    let originalComments = [5, 3, 8];
    for (let i = 0; i < originalPosts.length; i++) {
        let card = originalPosts[i];
        card.setAttribute('data-id', 'original-' + i);
        card.setAttribute('data-course', originalCourses[i]);
        card.setAttribute('data-order', originalPosts.length - i);
        card.setAttribute('data-comments', originalComments[i]);
        prepareCommunityPost(card);
        postCards.push(card);
    }

    let savedPostCount = Number(localStorage.getItem('campusBasicPostCount') || 0);
    for (let i = 0; i < savedPostCount; i++) {
        let key = 'campusBasicPost_' + i + '_';
        let title = localStorage.getItem(key + 'title');
        let body = localStorage.getItem(key + 'text');
        let course = localStorage.getItem(key + 'course');
        if (title && body && course) {
            addCommunityPost(title, body, course, 'new-' + i, originalPosts.length + i + 1);
        }
    }

    postSort.addEventListener('change', updateCommunityPosts);
    postCourse.addEventListener('change', updateCommunityPosts);

    let sidebarFilters = document.querySelectorAll('.sidebarComunity a[href^="#"]');
    for (let link of sidebarFilters) {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            let name = link.getAttribute('href');
            if (name === '#discussions' || name === '#recent') {
                postSort.value = 'recent';
                postCourse.value = 'all';
            } else if (name === '#popualr') {
                postSort.value = 'popular';
            } else if (name === '#unanswered') {
                postSort.value = 'unanswered';
            }
            updateCommunityPosts();
        });
    }

    let listViewButton = document.getElementById('listView');
    if (listViewButton) {
        listViewButton.addEventListener('click', function() {
            compactPosts = !compactPosts;
            updateCommunityPosts();
        });
    }

    let createPostButton = document.getElementById('createPost');
    let cancelPostButton = document.getElementById('cancelPost');
    if (createPostButton && postDialog && postForm && cancelPostButton) {
        createPostButton.addEventListener('click', function() {
            postDialog.showModal();
        });
        cancelPostButton.addEventListener('click', function() {
            postDialog.close();
        });
        postForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let title = document.getElementById('postTitle').value.trim();
            let body = document.getElementById('postText').value.trim();
            let course = document.getElementById('postCourse').value;
            if (title === '' || body === '' || course === '') {
                alert('Plotëso titullin, lëndën dhe përmbajtjen.');
                return;
            }
            let number = Number(localStorage.getItem('campusBasicPostCount') || 0);
            let key = 'campusBasicPost_' + number + '_';
            localStorage.setItem(key + 'title', title);
            localStorage.setItem(key + 'text', body);
            localStorage.setItem(key + 'course', course);
            localStorage.setItem('campusBasicPostCount', number + 1);
            addCommunityPost(title, body, course, 'new-' + number, originalPosts.length + number + 1);
            postForm.reset();
            postDialog.close();
            postSort.value = 'recent';
            postCourse.value = 'all';
            updateCommunityPosts();
        });
    }
    updateCommunityPosts();
}