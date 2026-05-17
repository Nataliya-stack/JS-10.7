function result() {
    const inputElement = document.getElementById('input');
    const resultadoElement = document.getElementById('resultado');
  
    const text = inputElement.value.trim();
    
    if (!text) {
        resultadoElement.innerHTML = "<span class='text-red-300'>Por favor, ingrese números.</span>";
        return;
    }
    
    const arrayDeNumeros = text.split(',');
    const resultadosHTML = []; // Коробка для хранения готовых карточек
    
    arrayDeNumeros.forEach(item => {
        const numeroLimpio = item.trim();
        if (numeroLimpio === "") return; // Пропускаем пустые запятые
        
        // 1. Переворачиваем число
        const reverso = numeroLimpio.split('').reverse().join('');        
        
        // 2. СОЗДАЕМ переменную esCapicua (правда или ложь)
        const esCapicua = (numeroLimpio === reverso);
        
        // 3. Собираем красивую карточку для КАЖДОГО числа
        const card = `
            <div class="p-4 bg-cyan-900/60 rounded-lg border border-cyan-800 text-left text-base md:text-xl w-full box-border mb-4">
                <div class="mb-1"><strong>Original:</strong> <span class="text-white">${numeroLimpio}</span></div>
                <div class="mb-1"><strong>Al revés:</strong> <span class="text-cyan-200">${reverso}</span></div>
                
                <!-- Блок с вашими новыми иконками, который красится сам -->
                <div class="font-bold ${esCapicua ? 'text-fuchsia-300' : 'text-cyan-300'} mt-3 tracking-wide text-lg md:text-2xl flex items-center justify-center gap-2">
                    ${esCapicua 
                        ? `<svg class="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                           <span>Capicúa</span>`
                        : `<svg class="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                           <span>No capicúa</span>`
                    }
                </div>
            </div>
        `;
        
        // Кладём готовую карточку в коробку
        resultadosHTML.push(card);
    });

    // 4. Выводим ВСЕ карточки на экран вместе
    resultadoElement.innerHTML = resultadosHTML.join('');

    // 5. Наводим порядок в инпуте
    inputElement.value = "";
    inputElement.focus();
}