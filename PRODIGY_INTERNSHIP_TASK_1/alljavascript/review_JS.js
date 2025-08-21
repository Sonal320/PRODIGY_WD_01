const reviewForm = document.getElementById('reviewForm');
const reviewInput = document.getElementById('reviewInput');
const reviewList = document.getElementById('reviewList');

let editMode = false;
let currentEditElement = null;

reviewForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const text = reviewInput.value.trim();
    if (text === '') return;

    if (editMode) {
        currentEditElement.querySelector('.review-text').innerText = text;
        editMode = false;
        currentEditElement = null;
        reviewForm.querySelector('button').innerText = 'Submit Review';
    } else {
        addReview(text);
    }

    reviewInput.value = '';
});

function addReview(text) {
    const li = document.createElement('li');
    li.className = 'review-item';

    const p = document.createElement('p');
    p.className = 'review-text';
    p.innerText = text;

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-button';
    editBtn.innerText = 'Edit';
    editBtn.addEventListener('click', () => editReview(li));

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-button';
    deleteBtn.innerText = 'Delete';
    deleteBtn.addEventListener('click', () => deleteReview(li));

    li.appendChild(p);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    reviewList.appendChild(li);
}

function editReview(reviewElement) {
    const text = reviewElement.querySelector('.review-text').innerText;
    reviewInput.value = text;
    editMode = true;
    currentEditElement = reviewElement;
    reviewForm.querySelector('button').innerText = 'Update Review';
}

function deleteReview(reviewElement) {
    if (editMode && reviewElement === currentEditElement) {
        reviewInput.value = '';
        editMode = false;
        currentEditElement = null;
        reviewForm.querySelector('button').innerText = 'Submit Review';
    }
    reviewList.removeChild(reviewElement);
}
