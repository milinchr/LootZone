function showToast(message) {
    let wrap = document.querySelector('.lootzone-toast-wrap');
    if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'lootzone-toast-wrap';
        document.body.appendChild(wrap);
    }

    const toast = document.createElement('div');
    toast.className = 'lootzone-toast is-success';
    toast.textContent = message;
    wrap.appendChild(toast);

    setTimeout(() => toast.classList.add('fade-out'), 1900);
    setTimeout(() => toast.remove(), 2200);
}

function spawnSubmitBurst(target) {
    const rect = target.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const colors = ['#53E6D4', '#6045F4', '#ff4b4b'];

    for (let i = 0; i < 16; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'contact-submit-burst';
        dot.style.left = `${originX}px`;
        dot.style.top = `${originY}px`;
        dot.style.backgroundColor = colors[i % colors.length];

        const angle = (Math.PI * 2 * i) / 16;
        const distance = 28 + Math.random() * 40;
        dot.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
        dot.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 700);
    }
}

function setButtonState(btn, label, state) {
    if (!btn || !label) return;

    btn.classList.remove('is-loading', 'is-success');

    if (state === 'loading') {
        btn.classList.add('is-loading');
        label.textContent = 'SE TRIMITE...';
        return;
    }

    if (state === 'success') {
        btn.classList.add('is-success');
        label.textContent = 'TRIMIS CU SUCCES';
        return;
    }

    label.textContent = 'TRANSMITE SEMNAL';
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');
    const submitLabel = document.getElementById('contact-submit-label');

    if (window.LootCart) LootCart.updateNavbarCounters();
    if (window.lucide) window.lucide.createIcons();
    if (!form || !submitBtn || !submitLabel) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        setButtonState(submitBtn, submitLabel, 'loading');

        setTimeout(() => {
            setButtonState(submitBtn, submitLabel, 'success');
            spawnSubmitBurst(submitBtn);
            showToast('Mesaj trimis. Echipa LootZone revine în curând.');
            form.reset();

            setTimeout(() => {
                setButtonState(submitBtn, submitLabel, 'idle');
            }, 1700);
        }, 700);
    });
});
