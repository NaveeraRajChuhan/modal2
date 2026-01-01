document.addEventListener('DOMContentLoaded', () => {
    const textToType = "Executing autonomous agentic AI analysis... Predicting predictive capabilities... github.com/naveera/chronos_READY_";
    const typedTextElement = document.getElementById('typed-text');
    const myModalEl = document.getElementById('terminalModal');
    let index = 0;

    function typeEffect() {
        if (index < textToType.length) {
            typedTextElement.textContent += textToType.charAt(index);
            index++;
            setTimeout(typeEffect, 50); // Speed of typing
        }
    }

    // Reset and start typing when modal opens
    myModalEl.addEventListener('shown.bs.modal', () => {
        typedTextElement.textContent = "";
        index = 0;
        typeEffect();
    });
});