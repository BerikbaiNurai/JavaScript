const IslandRegistry = {
    'counter': (container) => {
        console.log('[Island Engine] Initializing Counter Island', container);
        
        let count = 0;
        const display = container.querySelector('.count-display');
        const cartTotal = container.querySelector('.cart-total');
        const btnInc = container.querySelector('.btn-increase');
        const btnDec = container.querySelector('.btn-decrease');
        
        function updateDisplay() {
            if (display) display.textContent = count;
            if (cartTotal) cartTotal.textContent = count;
            showToast(`Cart updated: ${count} item${count !== 1 ? 's' : ''}`);
        }
        
        if (btnInc) {
            btnInc.addEventListener('click', () => {
                count++;
                updateDisplay();
                console.log('[Counter Island] Increased to:', count);
            });
        }
        
        if (btnDec) {
            btnDec.addEventListener('click', () => {
                if (count > 0) {
                    count--;
                    updateDisplay();
                    console.log('[Counter Island] Decreased to:', count);
                }
            });
        }
        
        updateDisplay();
        console.log('[Counter Island] Ready');
    },
    
    'color-picker': (container) => {
        console.log('[Island Engine] Initializing Color Picker Island', container);
        
        const colorBtns = container.querySelectorAll('.color-btn');
        const selectedSpan = container.querySelector('.selected-color-value');
        let selectedColor = 'None';
        
        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                colorBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedColor = btn.getAttribute('data-color');
                if (selectedSpan) selectedSpan.textContent = selectedColor;
                showToast(`Color changed to ${selectedColor}`);
                console.log('[Color Picker] Selected:', selectedColor);
            });
        });
        
        console.log('[Color Picker] Ready');
    },
    
    'reviews': (container) => {
        console.log('[Island Engine] Initializing Reviews Island', container);
        
        const reviewList = container.querySelector('.review-list');
        const reviewInput = container.querySelector('.review-input');
        const addBtn = container.querySelector('.btn-add-review');
        
        function addReview(author, text) {
            if (!text.trim()) return;
            
            const reviewDiv = document.createElement('div');
            reviewDiv.className = 'review-item';
            reviewDiv.innerHTML = `
                <div class="review-author">${author}</div>
                <div class="review-text">${escapeHtml(text)}</div>
            `;
            
            if (reviewList) {
                reviewList.insertBefore(reviewDiv, reviewList.firstChild);
            }
            
            showToast('Review posted!');
            console.log('[Reviews Island] New review:', text);
        }
        
        if (addBtn && reviewInput) {
            addBtn.addEventListener('click', () => {
                const text = reviewInput.value;
                if (text) {
                    addReview('You', text);
                    reviewInput.value = '';
                }
            });
            
            reviewInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addBtn.click();
                }
            });
        }
        
        console.log('[Reviews Island] Ready');
    }
};

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('[Island Engine] Scanning for islands...');
    
    const islands = document.querySelectorAll('[data-island-type]');
    console.log(`[Island Engine] Found ${islands.length} islands`);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const type = entry.target.getAttribute('data-island-type');
                if (IslandRegistry[type]) {
                    console.log(`[Island Engine] Hydrating island: ${type}`);
                    IslandRegistry[type](entry.target);
                    observer.unobserve(entry.target);
                } else {
                    console.warn(`[Island Engine] Unknown island type: ${type}`);
                }
            }
        });
    }, { threshold: 0.1 });
    
    islands.forEach(island => observer.observe(island));
    
    console.log('[Island Engine] Watching for islands to scroll into view');
});