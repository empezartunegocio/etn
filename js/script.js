// DATOS DEL TEST DE MENTALIDAD
const quizData = [
    {
        title: "Paso 1: La Urgencia Económica",
        question: "1. ¿Cuál de estas situaciones representa mejor tu *actual* deseo de mejorar tu situación económica?",
        options: [
            "Estoy cómoda con mis ingresos actuales y no busco activamente un cambio significativo.",
            "Quisiera ingresos adicionales, pero solo si el trabajo es fácil y no requiere aprender nada nuevo.",
            "Siento una necesidad **urgente** de generar ingresos sustanciales, estoy dispuesta a aprender el método y a esforzarme."
        ],
        correctAnswer: 2, 
        feedback: "La mentalidad de éxito requiere una urgencia real. La respuesta ideal (C) demuestra que estás lista para el esfuerzo y la inversión necesarios para el alto potencial." ,
        image: "images/module-1-investment.jpg"
    },
    {
        title: "Paso 2: La Frustración Correcta",
        question: "2. En tu día a día, ¿cuál es tu mayor frustración respecto a la manera en que obtienes o podrías obtener ingresos?",
        options: [
            "Que me obliga a salir de casa y desatender mis responsabilidades familiares.",
            "La creencia de que no puedo generar dinero porque no tengo títulos universitarios o inglés avanzado.",
            "Que las opciones de trabajo flexible no ofrecen salarios competitivos ni crecimiento."
        ],
        correctAnswer: 2, 
        feedback: "La frustración correcta se centra en el potencial de ingresos (respuesta C). Si buscas alto valor, debes frustrarte por la falta de salarios competitivos, no solo por la logística." ,
        image: "images/module-2-value.jpg"
    },
    {
        title: "Paso 3: La Confianza en el Aprendizaje",
        question: "3. ¿Cómo te sientes sobre la posibilidad de aprender una nueva habilidad altamente remunerada, como el *cierre de ventas digital*?",
        options: [
            "Con miedo e inseguridad; prefiero quedarme en lo que ya conozco aunque no sea suficiente.",
            "Intrigada y dispuesta a darle una oportunidad si veo resultados rápidos sin mucho esfuerzo.",
            "Emocionada y convencida de que **soy capaz** de adquirir esta nueva habilidad para cambiar mi futuro económico."
        ],
        correctAnswer: 2, 
        feedback: "La base de cualquier Closers de Venta es la autoconfianza (respuesta C). Si crees que eres capaz, ya tienes la mitad del camino recorrido. El sistema te da el resto." ,
        image: "images/module-3-rejection.jpg"
    }
];

// Estado y Elementos del DOM 
let currentModule = 0;
let selectedAnswer = null;
let isFeedbackMode = false;
let idealScore = 0; // Contador de respuestas ideales

const header = document.getElementById('header');
const quizModule = document.getElementById('quizModule');
const completion = document.getElementById('completion');
const quizTitle = document.getElementById('quizTitle');
const quizQuestion = document.getElementById('quizQuestion');
const optionsContainer = document.getElementById('options');
const feedbackMessage = document.getElementById('feedbackMessage');
const submitButton = document.getElementById('submitButton');
const moduleImage = document.getElementById('moduleImage');
// Referencias para actualizar el resultado dinámico
const completionTitle = completion.querySelector('h2');
const completionSubtitle = completion.querySelector('.subtitle');
const completionDescription = completion.querySelector('.description');


// Inicializar
function init() {
    loadModule(currentModule);
    quizModule.style.display = 'block';
}

// Cargar módulo
function loadModule(index) {
    const module = quizData[index];
    
    // Resetear estado
    isFeedbackMode = false;
    selectedAnswer = null;
    feedbackMessage.classList.remove('show');

    // Cargar contenido
    quizTitle.textContent = `Paso ${index + 1} de 3`;
    quizQuestion.textContent = module.question;
    moduleImage.src = module.image;
    moduleImage.alt = module.title;
    
    optionsContainer.innerHTML = '';
    submitButton.disabled = true;
    submitButton.textContent = 'Ver Retroalimentación y Continuar';
    
    // Crear opciones
    module.options.forEach((option, i) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = i;
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.id = `option-${i}`;
        radio.value = i;
        
        const label = document.createElement('label');
        label.htmlFor = `option-${i}`;
        label.textContent = option;
        
        optionDiv.appendChild(radio);
        optionDiv.appendChild(label);
        optionsContainer.appendChild(optionDiv);
        
        // Event listeners para la interacción
        radio.addEventListener('change', () => handleAnswerChange(i));
        optionDiv.addEventListener('click', () => {
            if (!isFeedbackMode) {
                 radio.checked = true;
                 handleAnswerChange(i);
            }
        });
    });

    // Ajustar texto del botón
    if (index === quizData.length - 1) {
        submitButton.textContent = 'Ver Retroalimentación y Resultado Final 🚀';
    }
}

// Manejar cambio de respuesta: activa el botón
function handleAnswerChange(index) {
    selectedAnswer = index;
    submitButton.disabled = false;
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('user-selected', 'correct-answer', 'incorrect-selected', 'shake-effect'));
    document.querySelector(`.option[data-index="${index}"]`).classList.add('user-selected');
}

// Mostrar Retroalimentación y Avance
function handleQuizAction() {
    if (selectedAnswer === null) return;

    if (!isFeedbackMode) {
        // FASE 1: Mostrar retroalimentación
        showFeedback();
        isFeedbackMode = true;
        submitButton.textContent = (currentModule < quizData.length - 1) ? 'Continuar al Siguiente Paso ➡️' : 'Ver Resultado Final 🚀';
        submitButton.disabled = false;
    } else {
        // FASE 2: Avanzar al siguiente módulo/resultado
        advanceModule();
    }
}

function showFeedback() {
    const module = quizData[currentModule];
    
    // 1. Marcar respuesta del usuario
    const userSelectedOption = document.querySelector(`.option[data-index="${selectedAnswer}"]`);

    // 2. Marcar la respuesta correcta (ideal)
    const correctOptionDiv = document.querySelector(`.option[data-index="${module.correctAnswer}"]`);
    correctOptionDiv.classList.add('correct-answer');

    // 3. Deshabilitar todos los radios
    document.querySelectorAll('.option input[type="radio"]').forEach(radio => radio.disabled = true);
    
    // 4. Mostrar el mensaje de retroalimentación
    feedbackMessage.innerHTML = `**Respuesta Ideal:** ${module.options[module.correctAnswer]}<br><br> ${module.feedback}`;
    feedbackMessage.classList.add('show');
    
    // 5. Lógica para Confeti y Efecto de Temblor
    if (selectedAnswer === module.correctAnswer) {
         idealScore++; // INCREMENTA EL PUNTAJE IDEAL
         triggerConfetti();
    } else {
        // Si la respuesta es incorrecta, aplicar el temblor y marcar
        userSelectedOption.classList.add('incorrect-selected', 'shake-effect');
        setTimeout(() => {
            userSelectedOption.classList.remove('shake-effect');
        }, 300);
    }
}

// Generación Dinámica del Mensaje Final
function generateFinalMessage(score) {
    let title, subtitle, description;

    if (score === 3) {
        title = "🎉 ¡Felicidades! 🚀";
        subtitle = "¡Tu Mentalidad es de Éxito Digital! (3/3)";
        description = "¡Excelente! Demostraste la **Urgencia, la Ambición y la Confianza** necesarias. Tu perfil es ideal para aprovechar la oportunidad del Closer de Ventas Digital. El siguiente artículo te mostrará cómo potenciar estas habilidades y conocimientos para empezar a generar altos ingresos.";
    } else if (score >= 1) { // 1 o 2 respuestas ideales
        title = "💡 ¡Buen Intento! Sigue el Camino. 🚀";
        subtitle = "Tu Mentalidad está en Desarrollo. (1-2/3)";
        description = `Demostraste tener una base, pero hay aspectos clave por mejorar: te faltaron ${3 - score} respuestas 'ideales'. No te preocupes, esto indica que necesitas alinear tu enfoque en **Urgencia, Frustración o Confianza**. El siguiente artículo te guiará para mejorar estos aspectos y te mostrará el camino exacto para adquirir las habilidades que te faltan.`;
    } else { // 0 respuestas ideales
        title = "🤔 ¡Momento de Reflexión! 💡";
        subtitle = "Tu Mentalidad Necesita un Cambio Profundo. (0/3)";
        description = "Tus respuestas sugieren que actualmente te sientes cómoda o insegura ante el cambio. Para acceder a oportunidades de alto valor como el Closer de Ventas, es vital desarrollar una mentalidad de **Urgencia, Ambición y Confianza**. El siguiente artículo te enseñará exactamente qué aspectos de tu mentalidad debes mejorar y cómo hacerlo para que la próxima vez tu resultado sea diferente.";
    }

    completionTitle.textContent = title;
    completionSubtitle.textContent = subtitle;
    completionDescription.textContent = description;
}


function advanceModule() {
    if (currentModule < quizData.length - 1) {
        // Siguiente módulo
        setTimeout(() => {
            currentModule++;
            loadModule(currentModule);
            quizModule.scrollIntoView({ behavior: 'smooth' });
        }, 1000);
    } else {
        // Completado: Generar mensaje dinámico antes de mostrar
        generateFinalMessage(idealScore); 
        
        setTimeout(() => {
            quizModule.style.display = 'none';
            completion.classList.add('show');
            header.classList.add('hidden');
            triggerBigConfetti();
            completion.scrollIntoView({ behavior: 'smooth' });
        }, 1000);
    }
}

// Confeti (sin cambios)
function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e60000', '#ff3333', '#10b981', '#3b82f6']
    });
}

function triggerBigConfetti() {
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#e60000', '#ff3333', '#10b981', '#3b82f6']
    });
}

// Event listeners
submitButton.addEventListener('click', handleQuizAction);

// Iniciar
init();
