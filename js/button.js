const selectedPapersButton = document.getElementById('trueButton');
const allPapersButton = document.getElementById('falseButton');

selectedPapersButton.addEventListener('click', function() {
    showPapers(true);
});

allPapersButton.addEventListener('click', function() {
    showPapers(false);
});

function showPapers(showOnlySelected) {
    selectedPapersButton.classList.toggle('active', showOnlySelected);
    allPapersButton.classList.toggle('active', !showOnlySelected);
    selectedPapersButton.setAttribute('aria-pressed', String(showOnlySelected));
    allPapersButton.setAttribute('aria-pressed', String(!showOnlySelected));
    renderPapers(showOnlySelected);
}

showPapers(true);
