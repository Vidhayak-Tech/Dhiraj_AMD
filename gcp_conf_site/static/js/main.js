document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const talkCards = document.querySelectorAll('.talk-card');
    const noResults = document.getElementById('noResults');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        let visibleCount = 0;

        talkCards.forEach(card => {
            // Ignore lunch break for search unless they specifically search 'lunch' or 'break'
            const isBreak = card.classList.contains('break');
            
            const title = card.getAttribute('data-title') || '';
            const category = card.getAttribute('data-category') || '';
            const speakers = card.getAttribute('data-speakers') || '';

            if (searchTerm === '') {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                if (title.includes(searchTerm) || 
                    category.includes(searchTerm) || 
                    speakers.includes(searchTerm)) {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            }
        });

        if (visibleCount === 0) {
            noResults.classList.remove('hidden');
        } else {
            noResults.classList.add('hidden');
        }
    });
});
