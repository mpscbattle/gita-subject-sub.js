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

    if (remainingHidden === 0) {
        button.classList.add('hide-btn');
    }
    
    showLessButton.classList.remove('hide-btn');
}

// Show Less Function
function showLess(button, slotId, initialCount) {
    const slot = document.getElementById(slotId);
    const allItems = slot.querySelectorAll('.test-list .test-item-row');
    const loadMoreButton = slot.querySelector('.load-more-btn');
    
    // वापस शुरुआती 10 टेस्ट दिखाकर बाकी सबको हाइड कर देगा
    allItems.forEach((item, index) => {
        if (index >= initialCount) {
            item.classList.add('hidden-item');
        }
    });

    loadMoreButton.classList.remove('hide-btn');
    button.classList.add('hide-btn');
}

// ऑटोमैटिकली 10 टेस्ट छोड़कर बाकी सब छुपाने का लॉजिक (पेज लोड होते ही)
function initializeTestSlots() {
    document.querySelectorAll('.subject-slot').forEach(slot => {
        const allItems = slot.querySelectorAll('.test-list .test-item-row');
        const loadBtn = slot.querySelector('.load-more-btn');
        const initialCount = 10; // शुरुआत में सिर्फ 10 टेस्ट दिखाने हैं

        // ऊपर के 10 टेस्ट छोड़कर बाकी सब पर ऑटोमैटिक .hidden-item लगाओ
        allItems.forEach((item, index) => {
            if (index >= initialCount) {
                item.classList.add('hidden-item');
            }
        });

        // अगर कुल टेस्ट 10 या उससे कम हैं, तो Load More बटन छुपा दो
        if (allItems.length <= initialCount && loadBtn) {
            loadBtn.classList.add('hide-btn');
        }
    });
}

// पेज लोड होने पर इनिशियलाइज फंक्शन रन करें
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTestSlots);
} else {
    initializeTestSlots();
}
