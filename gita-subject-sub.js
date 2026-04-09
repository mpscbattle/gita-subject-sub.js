// Load More Function
function loadMore(button, slotId, itemsToLoad) {
    const slot = document.getElementById(slotId);
    const hiddenItems = slot.querySelectorAll('.test-list .hidden-item');
    
    let count = 0;
    for (let i = 0; i < hiddenItems.length; i++) {
        if (count < itemsToLoad) {
            hiddenItems[i].classList.remove('hidden-item');
            count++;
        }
    }
    
    const remainingHidden = slot.querySelectorAll('.test-list .hidden-item').length;
    const showLessButton = slot.querySelector('.show-less-btn');

    // Agar sab load ho gaya to button hide kar do
    if (remainingHidden === 0) {
        button.classList.add('hide-btn');
    }
    
    // Show Less button ko dikhao
    showLessButton.classList.remove('hide-btn');
}

// Show Less Function
function showLess(button, slotId, initialCount) {
    const slot = document.getElementById(slotId);
    const allItems = slot.querySelectorAll('.test-list .test-item-row');
    const loadMoreButton = slot.querySelector('.load-more-btn');
    
    // Pehle initialCount items chhod kar baki sab hide kar do
    allItems.forEach((item, index) => {
        if (index >= initialCount) {
            item.classList.add('hidden-item');
        }
    });

    // Load More button wapas dikhao aur Show Less hide kar do
    loadMoreButton.classList.remove('hide-btn');
    button.classList.add('hide-btn');
}

// Check on page load if buttons are needed
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.subject-slot').forEach(slot => {
        const hiddenCount = slot.querySelectorAll('.test-list .hidden-item').length;
        const loadBtn = slot.querySelector('.load-more-btn');
        
        if (hiddenCount === 0 && loadBtn) {
            loadBtn.classList.add('hide-btn');
        }
    });
});
