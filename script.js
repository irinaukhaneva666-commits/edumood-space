const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
filterButtons.forEach(btn => {
btn.addEventListener('click', () => {
filterButtons.forEach(b => b.classList.remove('active'));
btn.classList.add('active');
const filter = btn.getAttribute('data-filter');
cards.forEach(card => {
if (filter === 'all' || card.getAttribute('data-category') === filter) {
card.classList.remove('hide');
} else {
card.classList.add('hide');
}
});
});
});
function openModal(imgSrc, captionText) {
const lightbox = document.getElementById('lightbox');
document.getElementById('lightbox-img').src = imgSrc;
document.getElementById('lightbox-caption').textContent = captionText;
lightbox.style.display = 'flex';
}
function closeModal() {
document.getElementById('lightbox').style.display = 'none';
}