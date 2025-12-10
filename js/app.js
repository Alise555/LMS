// Главный JavaScript файл приложения
let currentUser = null;
let currentView = 'dashboard';

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Обработчик формы входа
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Обработчик выхода
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Обработчик переключения меню
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }

    // Обработчики навигации
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const view = this.getAttribute('data-view');
            if (view) {
                switchView(view);
            }
        });
    });

    // Проверка сохраненной сессии
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showApp();
    }
}

// Обработка входа
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('userRole').value;

    // Проверка учетных данных
    const user = users[role];
    if (user && user.username === username && user.password === password) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        showApp();
    } else {
        alert('Неверные учетные данные. Попробуйте демо-доступы.');
    }
}

// Обработка выхода
function handleLogout(e) {
    e.preventDefault();
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    showLogin();
}

// Показать экран входа
function showLogin() {
    document.getElementById('loginScreen').classList.add('active');
    document.getElementById('appScreen').classList.remove('active');
}

// Показать приложение
function showApp() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');
    
    // Настройка интерфейса под роль
    setupRoleUI();
    
    // Показать главную страницу
    switchView('dashboard');
}

// Настройка интерфейса под роль пользователя
function setupRoleUI() {
    const userName = document.getElementById('currentUserName');
    if (userName && currentUser) {
        userName.textContent = currentUser.name;
    }

    // Показать разделы для преподавателей
    const teacherSections = document.querySelectorAll('.teacher-only');
    teacherSections.forEach(section => {
        if (currentUser.role === 'teacher' || currentUser.role === 'admin') {
            section.classList.remove('hidden');
        } else {
            section.classList.add('hidden');
        }
    });

    // Показать разделы для администраторов
    const adminSections = document.querySelectorAll('.admin-only');
    adminSections.forEach(section => {
        if (currentUser.role === 'admin') {
            section.classList.remove('hidden');
        } else {
            section.classList.add('hidden');
        }
    });
}

// Переключение боковой панели
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
}

// Переключение вида
function switchView(view) {
    currentView = view;
    
    // Обновление активного пункта меню
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-view') === view) {
            item.classList.add('active');
        }
    });

    // Загрузка контента
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';
    mainContent.classList.add('fade-in');

    switch(view) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'courses':
            loadMyCourses();
            break;
        case 'catalog':
            loadCourseCatalog();
            break;
        case 'tests':
            loadTests();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'achievements':
            loadAchievements();
            break;
        case 'messages':
            loadMessages();
            break;
        case 'course-builder':
            loadCourseBuilder();
            break;
        case 'assign-course':
            loadCourseAssignment();
            break;
        case 'course-statistics':
            loadCourseStatistics();
            break;
        case 'create-course':
            loadCreateCourse();
            break;
        case 'students':
            loadStudents();
            break;
        case 'users':
            loadUsers();
            break;
        case 'reports':
            loadReports();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Главная страница
function loadDashboard() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Добро пожаловать, ${currentUser.name}!</h1>
            <p>Продолжайте обучение и достигайте новых высот</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon primary">
                    <i class="fas fa-book"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.activeCourses}</h4>
                    <p>Активных курса</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon success">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.completedCourses}</h4>
                    <p>Завершено курсов</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon warning">
                    <i class="fas fa-star"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.points}</h4>
                    <p>Баллов получено</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon info">
                    <i class="fas fa-fire"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.streak} дней</h4>
                    <p>Подряд учитесь</p>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>Продолжить обучение</h3>
                <a href="#" class="btn-small" onclick="switchView('courses'); return false;">Все курсы</a>
            </div>
            <div class="courses-grid">
    `;

    // Показать активные курсы пользователя
    const userCourses = courses.filter(course => 
        currentUser.enrolledCourses && currentUser.enrolledCourses.includes(course.id)
    ).slice(0, 3);

    userCourses.forEach(course => {
        html += createCourseCard(course, true);
    });

    html += `
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>Предстоящие тесты</h3>
                <a href="#" class="btn-small" onclick="switchView('tests'); return false;">Все тесты</a>
            </div>
    `;

    const upcomingTests = tests.filter(t => !t.completed).slice(0, 3);
    upcomingTests.forEach(test => {
        const course = courses.find(c => c.id === test.courseId);
        html += `
            <div class="test-item">
                <div class="test-icon">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <div class="test-info">
                    <h3>${test.title}</h3>
                    <div class="test-meta">
                        <span><i class="fas fa-book"></i> ${course ? course.title : 'Курс'}</span>
                        <span><i class="fas fa-question-circle"></i> ${test.questions} вопросов</span>
                        <span><i class="fas fa-clock"></i> ${test.duration} минут</span>
                    </div>
                    <span class="test-status ${test.status}">${getTestStatusText(test.status)}</span>
                </div>
                <button class="btn-small" onclick="startTest('${test.id}')">
                    ${test.attempts > 0 ? 'Пройти снова' : 'Начать тест'}
                </button>
            </div>
        `;
    });

    html += `</div>`;
    
    mainContent.innerHTML = html;
}

// Мои курсы
function loadMyCourses() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Мои курсы</h1>
            <p>Курсы, на которые вы записаны</p>
        </div>

        <div class="courses-grid">
    `;

    const userCourses = courses.filter(course => 
        currentUser.enrolledCourses && currentUser.enrolledCourses.includes(course.id)
    );

    if (userCourses.length === 0) {
        html += `
            <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-book" style="font-size: 48px; color: var(--text-secondary); margin-bottom: 20px;"></i>
                <h3>У вас пока нет курсов</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Выберите курсы из каталога и начните обучение</p>
                <button class="btn-primary" onclick="switchView('catalog'); return false;">Перейти в каталог</button>
            </div>
        `;
    } else {
        userCourses.forEach(course => {
            html += createCourseCard(course, true);
        });
    }

    html += `</div>`;
    mainContent.innerHTML = html;
}

// Каталог курсов
function loadCourseCatalog() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Каталог курсов</h1>
            <p>Выберите курсы для обучения</p>
        </div>

        <div class="courses-grid">
    `;

    courses.forEach(course => {
        const isEnrolled = currentUser.enrolledCourses && currentUser.enrolledCourses.includes(course.id);
        html += createCourseCard(course, isEnrolled);
    });

    html += `</div>`;
    mainContent.innerHTML = html;
}

// Создание карточки курса
function createCourseCard(course, showProgress = false) {
    const isEnrolled = currentUser.enrolledCourses && currentUser.enrolledCourses.includes(course.id);
    
    return `
        <div class="course-card" onclick="openCourse('${course.id}')">
            <div class="course-thumbnail">
                <i class="${course.thumbnail}"></i>
                <span class="course-badge">${course.level}</span>
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <div class="course-meta">
                    <span><i class="fas fa-book"></i> ${course.lessons} уроков</span>
                    <span><i class="fas fa-clock"></i> ${course.duration}</span>
                    <span><i class="fas fa-users"></i> ${course.students}</span>
                </div>
                <p class="course-description">${course.description}</p>
                ${showProgress && isEnrolled ? `
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                    <p style="font-size: 13px; color: var(--text-secondary);">Прогресс: ${course.progress}%</p>
                ` : ''}
                <div class="course-footer">
                    <div class="course-rating">
                        <span class="stars">
                            ${Array(5).fill(0).map((_, i) => 
                                `<i class="fas fa-star${i < Math.floor(course.rating) ? '' : '-half-alt'}"></i>`
                            ).join('')}
                        </span>
                        <span>${course.rating} (${course.reviews})</span>
                    </div>
                    <button class="btn-small" onclick="event.stopPropagation(); ${isEnrolled ? `openCourse('${course.id}')` : `enrollCourse('${course.id}')`}">
                        ${isEnrolled ? 'Продолжить' : 'Записаться'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Открыть курс
function openCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const isEnrolled = currentUser.enrolledCourses && currentUser.enrolledCourses.includes(courseId);
    
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <button class="btn-outline" onclick="switchView('courses')" style="margin-bottom: 20px;">
                <i class="fas fa-arrow-left"></i> Назад к курсам
            </button>
            <h1>${course.title}</h1>
            <p>${course.description}</p>
        </div>

        <div class="card">
            <div class="course-meta" style="margin-bottom: 20px;">
                <span><i class="fas fa-user"></i> ${course.instructor}</span>
                <span><i class="fas fa-book"></i> ${course.lessons} уроков</span>
                <span><i class="fas fa-clock"></i> ${course.duration}</span>
                <span><i class="fas fa-signal"></i> ${course.level}</span>
                <span class="stars">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="fas fa-star${i < Math.floor(course.rating) ? '' : '-half-alt'}"></i>`
                    ).join('')}
                    ${course.rating} (${course.reviews} отзывов)
                </span>
            </div>
            
            ${isEnrolled && course.progress > 0 ? `
                <div style="margin-bottom: 20px;">
                    <h4 style="margin-bottom: 10px;">Ваш прогресс: ${course.progress}%</h4>
                    <div class="progress-bar" style="height: 12px;">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                </div>
            ` : ''}

            ${!isEnrolled ? `
                <button class="btn-primary" onclick="enrollCourse('${course.id}')" style="margin-bottom: 20px;">
                    <i class="fas fa-plus"></i> Записаться на курс
                </button>
            ` : ''}
        </div>
    `;

    // Модули курса
    if (course.modules && course.modules.length > 0) {
        html += `<div class="card">
            <h3 style="margin-bottom: 20px;">Содержание курса</h3>
        `;

        course.modules.forEach((module, index) => {
            const completedLessons = module.lessons.filter(l => l.completed).length;
            const totalLessons = module.lessons.length;
            const moduleProgress = (completedLessons / totalLessons) * 100;

            html += `
                <div class="card" style="background: var(--bg-color); margin-bottom: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                        <h4>${index + 1}. ${module.title}</h4>
                        <span style="font-size: 13px; color: var(--text-secondary);">
                            ${completedLessons}/${totalLessons} уроков
                        </span>
                    </div>
                    <div class="progress-bar" style="margin-bottom: 16px;">
                        <div class="progress-fill" style="width: ${moduleProgress}%"></div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
            `;

            module.lessons.forEach((lesson, lessonIndex) => {
                const lessonIcon = {
                    video: 'fa-play-circle',
                    text: 'fa-file-alt',
                    practice: 'fa-code'
                }[lesson.type] || 'fa-book';

                html += `
                    <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--card-bg); border-radius: 8px;">
                        <i class="fas ${lessonIcon}" style="color: ${lesson.completed ? 'var(--secondary-color)' : 'var(--text-secondary)'};"></i>
                        <span style="flex: 1;">${lessonIndex + 1}. ${lesson.title}</span>
                        <span style="font-size: 12px; color: var(--text-secondary);">${lesson.duration}</span>
                        ${lesson.completed ? '<i class="fas fa-check-circle" style="color: var(--secondary-color);"></i>' : ''}
                        ${isEnrolled ? `<button class="btn-small" onclick="startLesson('${lesson.id}')">
                            ${lesson.completed ? 'Повторить' : 'Начать'}
                        </button>` : ''}
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        });

        html += `</div>`;
    }

    mainContent.innerHTML = html;
}

// Записаться на курс
function enrollCourse(courseId) {
    if (!currentUser.enrolledCourses) {
        currentUser.enrolledCourses = [];
    }
    
    if (!currentUser.enrolledCourses.includes(courseId)) {
        currentUser.enrolledCourses.push(courseId);
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        const course = courses.find(c => c.id === courseId);
        alert(`Вы успешно записались на курс "${course.title}"!`);
        
        openCourse(courseId);
    }
}

// Начать урок
function startLesson(lessonId) {
    alert(`Урок загружается... (демонстрационная версия)`);
}

// Тестирование
function loadTests() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Тестирование</h1>
            <p>Проверьте свои знания</p>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Доступные тесты</h3>
    `;

    tests.forEach(test => {
        const course = courses.find(c => c.id === test.courseId);
        html += `
            <div class="test-item">
                <div class="test-icon">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <div class="test-info">
                    <h3>${test.title}</h3>
                    <div class="test-meta">
                        <span><i class="fas fa-book"></i> ${course ? course.title : 'Курс'}</span>
                        <span><i class="fas fa-question-circle"></i> ${test.questions} вопросов</span>
                        <span><i class="fas fa-clock"></i> ${test.duration} минут</span>
                        <span><i class="fas fa-percentage"></i> Проходной балл: ${test.passingScore}%</span>
                    </div>
                    ${test.lastScore !== null ? `
                        <p style="margin-top: 8px; font-size: 13px;">
                            Последняя попытка: <strong>${test.lastScore}%</strong>
                        </p>
                    ` : ''}
                    <span class="test-status ${test.status}">${getTestStatusText(test.status)}</span>
                </div>
                <div style="text-align: right;">
                    <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px;">
                        Попыток: ${test.attempts}/${test.maxAttempts}
                    </p>
                    <button class="btn-small" onclick="startTest('${test.id}')" 
                        ${test.attempts >= test.maxAttempts ? 'disabled' : ''}>
                        ${test.attempts > 0 ? 'Пройти снова' : 'Начать тест'}
                    </button>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    mainContent.innerHTML = html;
}

// Начать тест
function startTest(testId) {
    const test = tests.find(t => t.id === testId);
    if (!test || !test.questions_data) {
        alert('Тест загружается... (демонстрационная версия)');
        return;
    }

    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>${test.title}</h1>
            <p>Время на выполнение: ${test.duration} минут | Вопросов: ${test.questions}</p>
        </div>

        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid var(--border-color);">
                <h3>Вопрос <span id="currentQuestion">1</span> из ${test.questions_data.length}</h3>
                <div style="display: flex; align-items: center; gap: 16px;">
                    <div style="font-size: 18px; font-weight: 600; color: var(--primary-color);">
                        <i class="fas fa-clock"></i>
                        <span id="timer">${test.duration}:00</span>
                    </div>
                </div>
            </div>

            <form id="testForm">
    `;

    test.questions_data.forEach((q, index) => {
        html += `
            <div class="question-block" data-question="${index}" style="display: ${index === 0 ? 'block' : 'none'}; margin-bottom: 30px;">
                <h4 style="margin-bottom: 20px; font-size: 18px;">${q.question}</h4>
                <div style="display: flex; flex-direction: column; gap: 12px;">
        `;

        q.options.forEach((option, optIndex) => {
            const inputType = q.type === 'multiple' ? 'checkbox' : 'radio';
            html += `
                <label style="display: flex; align-items: center; padding: 16px; background: var(--bg-color); border-radius: 8px; cursor: pointer; transition: all 0.3s;" 
                       onmouseover="this.style.background='rgba(79, 70, 229, 0.1)'" 
                       onmouseout="this.style.background='var(--bg-color)'">
                    <input type="${inputType}" name="question_${index}" value="${optIndex}" 
                           style="margin-right: 12px; width: 20px; height: 20px; cursor: pointer;">
                    <span style="flex: 1;">${option}</span>
                </label>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    html += `
                <div style="display: flex; justify-content: space-between; margin-top: 30px; padding-top: 20px; border-top: 2px solid var(--border-color);">
                    <button type="button" class="btn-outline" id="prevBtn" onclick="previousQuestion()" disabled>
                        <i class="fas fa-arrow-left"></i> Предыдущий вопрос
                    </button>
                    <button type="button" class="btn-primary" id="nextBtn" onclick="nextQuestion()">
                        Следующий вопрос <i class="fas fa-arrow-right"></i>
                    </button>
                    <button type="button" class="btn-success" id="submitBtn" onclick="submitTest('${testId}')" style="display: none;">
                        <i class="fas fa-check"></i> Завершить тест
                    </button>
                </div>
            </form>
        </div>
    `;

    mainContent.innerHTML = html;

    // Запуск таймера
    startTestTimer(test.duration);
}

let currentQuestionIndex = 0;
let timerInterval;

function startTestTimer(minutes) {
    let totalSeconds = minutes * 60;
    const timerDisplay = document.getElementById('timer');
    
    timerInterval = setInterval(() => {
        totalSeconds--;
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            alert('Время вышло!');
            // Автоматическая отправка теста
        }
    }, 1000);
}

function nextQuestion() {
    const questions = document.querySelectorAll('.question-block');
    if (currentQuestionIndex < questions.length - 1) {
        questions[currentQuestionIndex].style.display = 'none';
        currentQuestionIndex++;
        questions[currentQuestionIndex].style.display = 'block';
        
        document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
        document.getElementById('prevBtn').disabled = false;
        
        if (currentQuestionIndex === questions.length - 1) {
            document.getElementById('nextBtn').style.display = 'none';
            document.getElementById('submitBtn').style.display = 'inline-flex';
        }
    }
}

function previousQuestion() {
    const questions = document.querySelectorAll('.question-block');
    if (currentQuestionIndex > 0) {
        questions[currentQuestionIndex].style.display = 'none';
        currentQuestionIndex--;
        questions[currentQuestionIndex].style.display = 'block';
        
        document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
        
        if (currentQuestionIndex === 0) {
            document.getElementById('prevBtn').disabled = true;
        }
        
        document.getElementById('nextBtn').style.display = 'inline-flex';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

function submitTest(testId) {
    if (!confirm('Вы уверены, что хотите завершить тест?')) {
        return;
    }

    clearInterval(timerInterval);
    
    const test = tests.find(t => t.id === testId);
    const form = document.getElementById('testForm');
    let correctAnswers = 0;

    test.questions_data.forEach((q, index) => {
        const answers = form.querySelectorAll(`input[name="question_${index}"]:checked`);
        const userAnswers = Array.from(answers).map(a => parseInt(a.value));
        
        if (q.type === 'single') {
            if (userAnswers.length > 0 && userAnswers[0] === q.correct) {
                correctAnswers++;
            }
        } else if (q.type === 'multiple') {
            const correctSet = new Set(q.correct);
            const userSet = new Set(userAnswers);
            if (correctSet.size === userSet.size && 
                [...correctSet].every(v => userSet.has(v))) {
                correctAnswers++;
            }
        }
    });

    const score = Math.round((correctAnswers / test.questions_data.length) * 100);
    const passed = score >= test.passingScore;

    // Обновление данных теста
    test.attempts++;
    test.lastScore = score;
    test.status = passed ? 'completed' : 'failed';
    test.completed = passed;

    // Показать результаты
    showTestResults(test, score, correctAnswers, passed);
}

function showTestResults(test, score, correctAnswers, passed) {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Результаты теста</h1>
            <p>${test.title}</p>
        </div>

        <div class="card" style="text-align: center; padding: 60px;">
            <div style="font-size: 72px; margin-bottom: 20px;">
                ${passed ? '🎉' : '😔'}
            </div>
            <h2 style="font-size: 36px; margin-bottom: 16px; color: ${passed ? 'var(--secondary-color)' : 'var(--danger-color)'};">
                ${passed ? 'Поздравляем!' : 'К сожалению, не сдано'}
            </h2>
            <p style="font-size: 24px; margin-bottom: 40px; color: var(--text-secondary);">
                Ваш результат: <strong style="color: var(--text-primary);">${score}%</strong>
            </p>
            
            <div style="display: flex; justify-content: center; gap: 40px; margin-bottom: 40px;">
                <div>
                    <div style="font-size: 32px; font-weight: 600; color: var(--secondary-color);">
                        ${correctAnswers}
                    </div>
                    <div style="color: var(--text-secondary);">Правильных ответов</div>
                </div>
                <div>
                    <div style="font-size: 32px; font-weight: 600; color: var(--danger-color);">
                        ${test.questions_data.length - correctAnswers}
                    </div>
                    <div style="color: var(--text-secondary);">Неправильных ответов</div>
                </div>
                <div>
                    <div style="font-size: 32px; font-weight: 600; color: var(--text-secondary);">
                        ${test.passingScore}%
                    </div>
                    <div style="color: var(--text-secondary);">Проходной балл</div>
                </div>
            </div>

            ${passed ? `
                <div style="padding: 20px; background: rgba(16, 185, 129, 0.1); border-radius: 12px; margin-bottom: 30px;">
                    <p style="color: var(--secondary-color); font-weight: 600;">
                        <i class="fas fa-trophy"></i> Вы успешно прошли тест и получили +${Math.round(score * 2)} баллов!
                    </p>
                </div>
            ` : `
                <div style="padding: 20px; background: rgba(239, 68, 68, 0.1); border-radius: 12px; margin-bottom: 30px;">
                    <p style="color: var(--danger-color); font-weight: 600;">
                        Для прохождения теста необходимо набрать минимум ${test.passingScore}%
                    </p>
                    <p style="color: var(--text-secondary); margin-top: 8px; font-size: 14px;">
                        Осталось попыток: ${test.maxAttempts - test.attempts}
                    </p>
                </div>
            `}

            <div style="display: flex; gap: 16px; justify-content: center;">
                <button class="btn-outline" onclick="switchView('tests')">
                    <i class="fas fa-arrow-left"></i> К списку тестов
                </button>
                ${!passed && test.attempts < test.maxAttempts ? `
                    <button class="btn-primary" onclick="startTest('${test.id}')">
                        <i class="fas fa-redo"></i> Попробовать снова
                    </button>
                ` : ''}
            </div>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Аналитика
function loadAnalytics() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Аналитика обучения</h1>
            <p>Статистика вашего прогресса</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon primary">
                    <i class="fas fa-book-open"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.totalHours}</h4>
                    <p>Часов обучения</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon success">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.testsCompleted}</h4>
                    <p>Тестов пройдено</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon warning">
                    <i class="fas fa-percentage"></i>
                </div>
                <div class="stat-info">
                    <h4>${userStats.averageScore}%</h4>
                    <p>Средний балл</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon info">
                    <i class="fas fa-level-up-alt"></i>
                </div>
                <div class="stat-info">
                    <h4>Уровень ${userStats.level}</h4>
                    <p>${userStats.nextLevelPoints - userStats.points} до следующего</p>
                </div>
            </div>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Прогресс по курсам</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Курс</th>
                        <th>Прогресс</th>
                        <th>Пройдено уроков</th>
                        <th>Время</th>
                        <th>Средний балл</th>
                    </tr>
                </thead>
                <tbody>
    `;

    const userCourses = courses.filter(course => 
        currentUser.enrolledCourses && currentUser.enrolledCourses.includes(course.id)
    );

    userCourses.forEach(course => {
        const completedLessons = Math.floor(course.lessons * (course.progress / 100));
        const avgScore = 75 + Math.floor(Math.random() * 20);
        const html_row = `
                    <tr>
                        <td><strong>${course.title}</strong></td>
                        <td>
                            <div class="progress-bar" style="width: 200px;">
                                <div class="progress-fill" style="width: ${course.progress}%"></div>
                            </div>
                            <span style="font-size: 12px; color: var(--text-secondary);">${course.progress}%</span>
                        </td>
                        <td>${completedLessons} / ${course.lessons}</td>
                        <td>${course.duration}</td>
                        <td><strong>${avgScore}%</strong></td>
                    </tr>
        `;
        mainContent.querySelector('tbody').insertAdjacentHTML('beforeend', html_row);
    });

    const html_end = `
                </tbody>
            </table>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Активность по дням недели</h3>
            <div style="display: flex; gap: 20px; justify-content: space-between;">
                ${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day, i) => {
                    const height = 50 + Math.random() * 150;
                    return `
                        <div style="flex: 1; text-align: center;">
                            <div style="height: 200px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 12px;">
                                <div style="width: 100%; height: ${height}px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;"></div>
                            </div>
                            <div style="font-weight: 600; color: var(--text-secondary);">${day}</div>
                            <div style="font-size: 12px; color: var(--text-secondary);">${Math.floor(height / 10)}ч</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    mainContent.innerHTML += html_end;
}

// Достижения
function loadAchievements() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Достижения</h1>
            <p>Ваши награды и успехи</p>
        </div>

        <div class="card">
            <div style="text-align: center; padding: 20px 0; margin-bottom: 30px;">
                <h2 style="font-size: 48px; margin-bottom: 10px;">${currentUser.points}</h2>
                <p style="color: var(--text-secondary);">Всего баллов заработано</p>
            </div>
        </div>

        <div class="achievements-grid">
    `;

    achievements.forEach(ach => {
        const unlocked = currentUser.achievements && currentUser.achievements.includes(ach.id);
        html += `
            <div class="achievement-card ${unlocked ? '' : 'locked'}">
                <div class="achievement-icon">${ach.icon}</div>
                <h4>${ach.title}</h4>
                <p>${ach.description}</p>
                <p style="margin-top: 12px; font-weight: 600; color: var(--primary-color);">
                    ${unlocked ? `+${ach.points} баллов` : `🔒 ${ach.points} баллов`}
                </p>
            </div>
        `;
    });

    html += `</div>`;
    mainContent.innerHTML = html;
}

// Сообщения
function loadMessages() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Сообщения</h1>
            <p>Уведомления и сообщения от преподавателей</p>
        </div>

        <div class="card">
    `;

    messages.forEach(msg => {
        html += `
            <div style="padding: 20px; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: background 0.3s;"
                 onmouseover="this.style.background='var(--bg-color)'" 
                 onmouseout="this.style.background='transparent'">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        ${!msg.read ? '<div style="width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%;"></div>' : ''}
                        <strong style="font-size: 16px;">${msg.subject}</strong>
                    </div>
                    <span style="font-size: 13px; color: var(--text-secondary);">${msg.timestamp}</span>
                </div>
                <div style="margin-left: ${!msg.read ? '20px' : '0'};">
                    <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 8px;">${msg.preview}</p>
                    <p style="font-size: 13px; color: var(--text-secondary);">
                        <i class="fas fa-user"></i> ${msg.from}
                    </p>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    mainContent.innerHTML = html;
}

// Студенты (для преподавателей)
function loadStudents() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Мои студенты</h1>
            <p>Управление студентами и их прогрессом</p>
        </div>

        <div class="card">
            <table class="table">
                <thead>
                    <tr>
                        <th>Студент</th>
                        <th>Email</th>
                        <th>Курсов</th>
                        <th>Средний балл</th>
                        <th>Прогресс</th>
                        <th>Последняя активность</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    ${students.map(student => `
                        <tr>
                            <td>
                                <div style="display: flex; align-items: center; gap: 12px;">
                                    <img src="${student.avatar}" alt="${student.name}" 
                                         style="width: 36px; height: 36px; border-radius: 50%;">
                                    <strong>${student.name}</strong>
                                </div>
                            </td>
                            <td>${student.email}</td>
                            <td>${student.courses}</td>
                            <td><strong>${student.avgScore}%</strong></td>
                            <td>
                                <div class="progress-bar" style="width: 100px;">
                                    <div class="progress-fill" style="width: ${student.progress}%"></div>
                                </div>
                            </td>
                            <td>${student.lastActive}</td>
                            <td>
                                <button class="btn-small">Подробнее</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Создание курса
function loadCreateCourse() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Создать новый курс</h1>
            <p>Разработайте обучающий курс для студентов</p>
        </div>

        <div class="card">
            <form>
                <div class="form-group">
                    <label>Название курса</label>
                    <input type="text" placeholder="Введите название курса" required>
                </div>
                
                <div class="form-group">
                    <label>Описание</label>
                    <textarea rows="4" placeholder="Опишите курс и его содержание"></textarea>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group">
                        <label>Категория</label>
                        <select>
                            <option>Программирование</option>
                            <option>Дизайн</option>
                            <option>Анализ данных</option>
                            <option>Языки</option>
                            <option>Бизнес</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Уровень сложности</label>
                        <select>
                            <option>Начальный</option>
                            <option>Средний</option>
                            <option>Продвинутый</option>
                        </select>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group">
                        <label>Длительность (часы)</label>
                        <input type="number" placeholder="40" min="1">
                    </div>

                    <div class="form-group">
                        <label>Количество уроков</label>
                        <input type="number" placeholder="25" min="1">
                    </div>
                </div>

                <div class="form-group">
                    <label>Теги (через запятую)</label>
                    <input type="text" placeholder="HTML, CSS, JavaScript">
                </div>

                <div style="display: flex; gap: 16px; margin-top: 30px;">
                    <button type="submit" class="btn-success">
                        <i class="fas fa-plus"></i> Создать курс
                    </button>
                    <button type="button" class="btn-outline" onclick="switchView('courses')">
                        Отмена
                    </button>
                </div>
            </form>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Управление пользователями (для администраторов)
function loadUsers() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Управление пользователями</h1>
            <p>Администрирование пользователей системы</p>
        </div>

        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>Все пользователи</h3>
                <button class="btn-primary">
                    <i class="fas fa-user-plus"></i> Добавить пользователя
                </button>
            </div>

            <table class="table">
                <thead>
                    <tr>
                        <th>Пользователь</th>
                        <th>Email</th>
                        <th>Роль</th>
                        <th>Статус</th>
                        <th>Дата регистрации</th>
                        <th>Последняя активность</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    ${allUsers.map(user => `
                        <tr>
                            <td><strong>${user.name}</strong></td>
                            <td>${user.email}</td>
                            <td>${user.role}</td>
                            <td>
                                <span class="test-status completed">${user.status}</span>
                            </td>
                            <td>${user.registered}</td>
                            <td>${user.lastActive}</td>
                            <td>
                                <button class="btn-small">Редактировать</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Отчеты
function loadReports() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Отчеты и статистика</h1>
            <p>Системная аналитика и отчетность</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon primary">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <h4>4,567</h4>
                    <p>Всего пользователей</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon success">
                    <i class="fas fa-book"></i>
                </div>
                <div class="stat-info">
                    <h4>156</h4>
                    <p>Активных курсов</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon warning">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="stat-info">
                    <h4>12,345</h4>
                    <p>Завершенных курсов</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon info">
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="stat-info">
                    <h4>87%</h4>
                    <p>Средняя успеваемость</p>
                </div>
            </div>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Популярные курсы</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Курс</th>
                        <th>Студентов</th>
                        <th>Завершений</th>
                        <th>Рейтинг</th>
                        <th>Доход</th>
                    </tr>
                </thead>
                <tbody>
                    ${courses.slice(0, 5).map(course => `
                        <tr>
                            <td><strong>${course.title}</strong></td>
                            <td>${course.students}</td>
                            <td>${Math.floor(course.students * 0.65)}</td>
                            <td>
                                <span class="stars">
                                    ${Array(Math.floor(course.rating)).fill(0).map(() => '<i class="fas fa-star"></i>').join('')}
                                </span>
                                ${course.rating}
                            </td>
                            <td><strong>${(course.students * course.price).toLocaleString()} ₽</strong></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Настройки
function loadSettings() {
    const mainContent = document.getElementById('mainContent');
    
    const html = `
        <div class="page-header">
            <h1>Настройки системы</h1>
            <p>Конфигурация платформы</p>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Общие настройки</h3>
            
            <div class="form-group">
                <label>Название платформы</label>
                <input type="text" value="iSpring LMS">
            </div>

            <div class="form-group">
                <label>Email администратора</label>
                <input type="email" value="admin@ispring-lms.com">
            </div>

            <div class="form-group">
                <label>Язык по умолчанию</label>
                <select>
                    <option selected>Русский</option>
                    <option>English</option>
                    <option>Español</option>
                </select>
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" checked>
                    Разрешить регистрацию новых пользователей
                </label>
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" checked>
                    Отправлять email-уведомления
                </label>
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox">
                    Режим обслуживания
                </label>
            </div>

            <button class="btn-success" style="margin-top: 20px;">
                <i class="fas fa-save"></i> Сохранить настройки
            </button>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Безопасность</h3>
            
            <div class="form-group">
                <label>Минимальная длина пароля</label>
                <input type="number" value="8" min="6">
            </div>

            <div class="form-group">
                <label>Срок действия сессии (минуты)</label>
                <input type="number" value="60" min="15">
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" checked>
                    Требовать подтверждение email
                </label>
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox">
                    Включить двухфакторную аутентификацию
                </label>
            </div>

            <button class="btn-success" style="margin-top: 20px;">
                <i class="fas fa-save"></i> Сохранить настройки
            </button>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Вспомогательные функции
function getTestStatusText(status) {
    const statusMap = {
        'completed': 'Завершен',
        'pending': 'Доступен',
        'failed': 'Не сдано'
    };
    return statusMap[status] || status;
}

// Глобальные переменные для конструктора курсов
let currentCourse = {
    title: '',
    description: '',
    category: 'Программирование',
    level: 'Начальный',
    duration: '',
    lessons: 0,
    tags: [],
    modules: []
};

// Полноценный конструктор курсов
function loadCourseBuilder() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Конструктор курсов</h1>
            <p>Создайте интерактивный обучающий курс с модулями и уроками</p>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 24px;"><i class="fas fa-info-circle"></i> Основная информация</h3>
            <form id="courseBuilderForm">
                <div class="form-group">
                    <label>Название курса *</label>
                    <input type="text" id="courseTitle" placeholder="Введите название курса" required>
                </div>
                
                <div class="form-group">
                    <label>Описание курса *</label>
                    <textarea id="courseDescription" rows="4" placeholder="Опишите, чему научатся студенты" required></textarea>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group">
                        <label>Категория</label>
                        <select id="courseCategory">
                            <option>Программирование</option>
                            <option>Дизайн</option>
                            <option>Анализ данных</option>
                            <option>Языки</option>
                            <option>Бизнес</option>
                            <option>Маркетинг</option>
                            <option>Искусственный интеллект</option>
                            <option>Мобильная разработка</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Уровень сложности</label>
                        <select id="courseLevel">
                            <option>Начальный</option>
                            <option>Средний</option>
                            <option>Продвинутый</option>
                        </select>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group">
                        <label>Длительность (часы)</label>
                        <input type="number" id="courseDuration" placeholder="40" min="1">
                    </div>

                    <div class="form-group">
                        <label>Цена (₽)</label>
                        <input type="number" id="coursePrice" placeholder="2999" min="0">
                    </div>
                </div>

                <div class="form-group">
                    <label>Теги (через запятую)</label>
                    <input type="text" id="courseTags" placeholder="HTML, CSS, JavaScript">
                </div>
            </form>
        </div>

        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <h3><i class="fas fa-book-open"></i> Модули и уроки</h3>
                <button class="btn-primary" onclick="addModule()">
                    <i class="fas fa-plus"></i> Добавить модуль
                </button>
            </div>
            <div id="modulesList">
                <p style="text-align: center; color: var(--text-secondary); padding: 40px;">
                    Пока нет модулей. Нажмите "Добавить модуль" чтобы начать
                </p>
            </div>
        </div>

        <div style="position: sticky; bottom: 0; background: var(--card-bg); padding: 20px; border-radius: 12px; box-shadow: var(--shadow-lg); display: flex; gap: 16px; justify-content: flex-end;">
            <button class="btn-outline" onclick="switchView('courses')">
                <i class="fas fa-times"></i> Отменить
            </button>
            <button class="btn-primary" onclick="previewCourse()">
                <i class="fas fa-eye"></i> Предпросмотр
            </button>
            <button class="btn-success" onclick="saveCourse()">
                <i class="fas fa-save"></i> Сохранить курс
            </button>
        </div>
    `;

    mainContent.innerHTML = html;
}

// Добавить модуль
function addModule() {
    const modulesList = document.getElementById('modulesList');
    const moduleIndex = currentCourse.modules.length;
    
    currentCourse.modules.push({
        title: '',
        lessons: []
    });

    if (modulesList.querySelector('p')) {
        modulesList.innerHTML = '';
    }

    const moduleHtml = `
        <div class="card" style="background: var(--bg-color); margin-bottom: 20px;" data-module="${moduleIndex}">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
                <div style="flex: 1; margin-right: 20px;">
                    <input type="text" class="module-title" placeholder="Название модуля ${moduleIndex + 1}" 
                           style="width: 100%; font-size: 18px; font-weight: 600; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px;"
                           onchange="updateModuleTitle(${moduleIndex}, this.value)">
                </div>
                <button class="btn-danger" onclick="removeModule(${moduleIndex})" style="padding: 12px 20px;">
                    <i class="fas fa-trash"></i> Удалить модуль
                </button>
            </div>
            
            <div class="lessons-list" data-module="${moduleIndex}" style="margin-bottom: 16px;">
                <p style="text-align: center; color: var(--text-secondary); padding: 20px;">
                    Нет уроков в этом модуле
                </p>
            </div>

            <button class="btn-small" onclick="addLesson(${moduleIndex})">
                <i class="fas fa-plus"></i> Добавить урок
            </button>
        </div>
    `;

    modulesList.insertAdjacentHTML('beforeend', moduleHtml);
}

// Обновить название модуля
function updateModuleTitle(moduleIndex, title) {
    if (currentCourse.modules[moduleIndex]) {
        currentCourse.modules[moduleIndex].title = title;
    }
}

// Удалить модуль
function removeModule(moduleIndex) {
    if (confirm('Вы уверены, что хотите удалить этот модуль?')) {
        currentCourse.modules.splice(moduleIndex, 1);
        loadCourseBuilder();
        
        // Восстановить данные формы
        document.getElementById('courseTitle').value = currentCourse.title;
        document.getElementById('courseDescription').value = currentCourse.description;
        document.getElementById('courseCategory').value = currentCourse.category;
        document.getElementById('courseLevel').value = currentCourse.level;
        document.getElementById('courseDuration').value = currentCourse.duration;
        
        // Перерисовать модули
        const modulesList = document.getElementById('modulesList');
        modulesList.innerHTML = '';
        currentCourse.modules.forEach((module, index) => {
            addModuleWithData(module, index);
        });
    }
}

// Добавить урок
function addLesson(moduleIndex) {
    const lessonsList = document.querySelector(`.lessons-list[data-module="${moduleIndex}"]`);
    const lessonIndex = currentCourse.modules[moduleIndex].lessons.length;
    
    currentCourse.modules[moduleIndex].lessons.push({
        title: '',
        type: 'video',
        duration: '',
        content: ''
    });

    if (lessonsList.querySelector('p')) {
        lessonsList.innerHTML = '';
    }

    const lessonHtml = `
        <div style="display: flex; align-items: start; gap: 12px; padding: 16px; background: var(--card-bg); border-radius: 8px; margin-bottom: 12px;">
            <div style="flex: 1; display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px;">
                <input type="text" placeholder="Название урока ${lessonIndex + 1}" 
                       style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px;"
                       onchange="updateLesson(${moduleIndex}, ${lessonIndex}, 'title', this.value)">
                
                <select style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px;"
                        onchange="updateLesson(${moduleIndex}, ${lessonIndex}, 'type', this.value)">
                    <option value="video">Видео</option>
                    <option value="text">Текст</option>
                    <option value="practice">Практика</option>
                    <option value="quiz">Тест</option>
                </select>

                <input type="text" placeholder="15 мин" 
                       style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px;"
                       onchange="updateLesson(${moduleIndex}, ${lessonIndex}, 'duration', this.value)">
            </div>
            <button class="btn-icon" onclick="removeLesson(${moduleIndex}, ${lessonIndex})" 
                    style="color: var(--danger-color);">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;

    lessonsList.insertAdjacentHTML('beforeend', lessonHtml);
}

// Обновить урок
function updateLesson(moduleIndex, lessonIndex, field, value) {
    if (currentCourse.modules[moduleIndex] && currentCourse.modules[moduleIndex].lessons[lessonIndex]) {
        currentCourse.modules[moduleIndex].lessons[lessonIndex][field] = value;
    }
}

// Удалить урок
function removeLesson(moduleIndex, lessonIndex) {
    if (confirm('Удалить этот урок?')) {
        currentCourse.modules[moduleIndex].lessons.splice(lessonIndex, 1);
        
        // Перерисовать уроки модуля
        const lessonsList = document.querySelector(`.lessons-list[data-module="${moduleIndex}"]`);
        lessonsList.innerHTML = '';
        
        if (currentCourse.modules[moduleIndex].lessons.length === 0) {
            lessonsList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px;">Нет уроков в этом модуле</p>';
        } else {
            currentCourse.modules[moduleIndex].lessons.forEach((lesson, index) => {
                addLessonWithData(moduleIndex, lesson, index);
            });
        }
    }
}

// Предпросмотр курса
function previewCourse() {
    collectCourseData();
    
    if (!currentCourse.title) {
        alert('Пожалуйста, укажите название курса');
        return;
    }

    const modalHtml = `
        <div class="modal active" id="previewModal" onclick="if(event.target === this) closePreview()">
            <div class="modal-content" style="max-width: 900px;" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2><i class="fas fa-eye"></i> Предпросмотр курса</h2>
                    <button class="modal-close" onclick="closePreview()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div style="margin-bottom: 24px;">
                    <h3 style="font-size: 24px; margin-bottom: 12px;">${currentCourse.title}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 16px;">${currentCourse.description}</p>
                    
                    <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 16px;">
                        <span><i class="fas fa-tag"></i> ${currentCourse.category}</span>
                        <span><i class="fas fa-signal"></i> ${currentCourse.level}</span>
                        <span><i class="fas fa-clock"></i> ${currentCourse.duration || '0'} часов</span>
                        <span><i class="fas fa-book"></i> ${currentCourse.modules.length} модулей</span>
                        <span><i class="fas fa-play-circle"></i> ${countTotalLessons()} уроков</span>
                    </div>

                    ${currentCourse.tags.length > 0 ? `
                        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                            ${currentCourse.tags.map(tag => `
                                <span style="padding: 6px 12px; background: rgba(79, 70, 229, 0.1); color: var(--primary-color); border-radius: 20px; font-size: 13px;">
                                    ${tag}
                                </span>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>

                ${currentCourse.modules.length > 0 ? `
                    <h4 style="margin-bottom: 16px;">Содержание курса:</h4>
                    ${currentCourse.modules.map((module, mIndex) => `
                        <div style="background: var(--bg-color); padding: 20px; border-radius: 12px; margin-bottom: 16px;">
                            <h5 style="margin-bottom: 12px;">${mIndex + 1}. ${module.title || 'Модуль без названия'}</h5>
                            ${module.lessons.length > 0 ? `
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    ${module.lessons.map((lesson, lIndex) => `
                                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: var(--card-bg); border-radius: 8px;">
                                            <i class="fas ${getLessonIcon(lesson.type)}" style="color: var(--primary-color);"></i>
                                            <span style="flex: 1;">${lIndex + 1}. ${lesson.title || 'Урок без названия'}</span>
                                            <span style="font-size: 12px; color: var(--text-secondary);">${lesson.duration || '—'}</span>
                                            <span style="padding: 4px 8px; background: rgba(79, 70, 229, 0.1); color: var(--primary-color); border-radius: 12px; font-size: 11px;">
                                                ${getLessonTypeName(lesson.type)}
                                            </span>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : '<p style="color: var(--text-secondary); font-size: 14px;">Нет уроков</p>'}
                        </div>
                    `).join('')}
                ` : '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">Нет модулей</p>'}

                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border-color);">
                    <button class="btn-outline" onclick="closePreview()">Закрыть</button>
                    <button class="btn-success" onclick="closePreview(); saveCourse();">
                        <i class="fas fa-save"></i> Сохранить курс
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function closePreview() {
    const modal = document.getElementById('previewModal');
    if (modal) modal.remove();
}

function getLessonIcon(type) {
    const icons = {
        video: 'fa-play-circle',
        text: 'fa-file-alt',
        practice: 'fa-code',
        quiz: 'fa-question-circle'
    };
    return icons[type] || 'fa-book';
}

function getLessonTypeName(type) {
    const names = {
        video: 'Видео',
        text: 'Текст',
        practice: 'Практика',
        quiz: 'Тест'
    };
    return names[type] || type;
}

function countTotalLessons() {
    return currentCourse.modules.reduce((total, module) => total + module.lessons.length, 0);
}

// Собрать данные курса
function collectCourseData() {
    currentCourse.title = document.getElementById('courseTitle').value;
    currentCourse.description = document.getElementById('courseDescription').value;
    currentCourse.category = document.getElementById('courseCategory').value;
    currentCourse.level = document.getElementById('courseLevel').value;
    currentCourse.duration = document.getElementById('courseDuration').value;
    currentCourse.price = document.getElementById('coursePrice')?.value || 0;
    
    const tagsInput = document.getElementById('courseTags').value;
    currentCourse.tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()) : [];
}

// Сохранить курс
function saveCourse() {
    collectCourseData();
    
    if (!currentCourse.title) {
        alert('Пожалуйста, укажите название курса');
        return;
    }

    if (currentCourse.modules.length === 0) {
        if (!confirm('Курс не содержит модулей. Сохранить?')) {
            return;
        }
    }

    // Создать новый курс
    const newCourse = {
        id: 'course_' + Date.now(),
        title: currentCourse.title,
        description: currentCourse.description,
        category: currentCourse.category,
        level: currentCourse.level,
        duration: currentCourse.duration + ' часов',
        lessons: countTotalLessons(),
        students: 0,
        rating: 5.0,
        reviews: 0,
        progress: 0,
        thumbnail: 'fas fa-graduation-cap',
        instructor: currentUser.name,
        price: parseInt(currentCourse.price) || 0,
        published: new Date().toISOString().split('T')[0],
        tags: currentCourse.tags,
        modules: currentCourse.modules
    };

    courses.unshift(newCourse);
    
    alert('✅ Курс успешно создан!');
    
    // Очистить форму
    currentCourse = {
        title: '',
        description: '',
        category: 'Программирование',
        level: 'Начальный',
        duration: '',
        lessons: 0,
        tags: [],
        modules: []
    };
    
    switchView('courses');
}

// Назначение курсов пользователям
function loadCourseAssignment() {
    const mainContent = document.getElementById('mainContent');
    
    let html = `
        <div class="page-header">
            <h1>Назначение курсов</h1>
            <p>Назначьте курсы пользователям для обучения</p>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Выберите курс для назначения</h3>
            <select id="assignCourseSelect" style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px; font-size: 16px; margin-bottom: 24px;">
                <option value="">-- Выберите курс --</option>
                ${courses.map(course => `
                    <option value="${course.id}">${course.title} (${course.category})</option>
                `).join('')}
            </select>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 20px;">Выберите пользователей</h3>
            <div style="margin-bottom: 16px;">
                <button class="btn-small" onclick="selectAllUsers()">Выбрать всех</button>
                <button class="btn-small" onclick="deselectAllUsers()">Снять выбор</button>
            </div>
            
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 50px;">
                            <input type="checkbox" id="selectAllCheckbox" onchange="toggleAllUsers(this.checked)">
                        </th>
                        <th>Пользователь</th>
                        <th>Email</th>
                        <th>Роль</th>
                        <th>Текущих курсов</th>
                    </tr>
                </thead>
                <tbody>
                    ${allUsers.map(user => `
                        <tr>
                            <td>
                                <input type="checkbox" class="user-checkbox" value="${user.id}">
                            </td>
                            <td><strong>${user.name}</strong></td>
                            <td>${user.email}</td>
                            <td>${user.role}</td>
                            <td>${Math.floor(Math.random() * 5)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <div style="position: sticky; bottom: 0; background: var(--card-bg); padding: 20px; border-radius: 12px; box-shadow: var(--shadow-lg); display: flex; gap: 16px; justify-content: flex-end;">
            <button class="btn-outline" onclick="switchView('courses')">Отменить</button>
            <button class="btn-success" onclick="assignCourseToUsers()">
                <i class="fas fa-check"></i> Назначить курс
            </button>
        </div>
    `;

    mainContent.innerHTML = html;
}

function toggleAllUsers(checked) {
    document.querySelectorAll('.user-checkbox').forEach(cb => cb.checked = checked);
}

function selectAllUsers() {
    document.getElementById('selectAllCheckbox').checked = true;
    toggleAllUsers(true);
}

function deselectAllUsers() {
    document.getElementById('selectAllCheckbox').checked = false;
    toggleAllUsers(false);
}

function assignCourseToUsers() {
    const courseId = document.getElementById('assignCourseSelect').value;
    const selectedUsers = Array.from(document.querySelectorAll('.user-checkbox:checked')).map(cb => cb.value);

    if (!courseId) {
        alert('Пожалуйста, выберите курс');
        return;
    }

    if (selectedUsers.length === 0) {
        alert('Пожалуйста, выберите хотя бы одного пользователя');
        return;
    }

    const course = courses.find(c => c.id === courseId);
    
    alert(`✅ Курс "${course.title}" успешно назначен ${selectedUsers.length} пользователям!`);
    switchView('courses');
}

// Статистика прохождения по всем пользователям
function loadCourseStatistics() {
    const mainContent = document.getElementById('mainContent');
    
    // Генерация случайных данных для демонстрации
    const statisticsData = allUsers.map(user => {
        const userCourses = courses.slice(0, Math.floor(Math.random() * 4) + 1);
        return {
            user: user,
            courses: userCourses.map(course => ({
                course: course,
                progress: Math.floor(Math.random() * 100),
                lessonsCompleted: Math.floor(Math.random() * course.lessons),
                avgScore: 60 + Math.floor(Math.random() * 40),
                timeSpent: Math.floor(Math.random() * 50) + 10,
                lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('ru-RU')
            }))
        };
    });

    let html = `
        <div class="page-header">
            <h1>Статистика прохождения курсов</h1>
            <p>Детальная аналитика по всем пользователям</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon primary">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <h4>${allUsers.length}</h4>
                    <p>Всего учащихся</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon success">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="stat-info">
                    <h4>${statisticsData.reduce((sum, user) => sum + user.courses.length, 0)}</h4>
                    <p>Активных записей</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon warning">
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="stat-info">
                    <h4>${Math.floor(statisticsData.reduce((sum, user) => sum + user.courses.reduce((s, c) => s + c.progress, 0), 0) / statisticsData.reduce((sum, user) => sum + user.courses.length, 0))}%</h4>
                    <p>Средний прогресс</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon info">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="stat-info">
                    <h4>${Math.floor(statisticsData.reduce((sum, user) => sum + user.courses.reduce((s, c) => s + c.timeSpent, 0), 0) / allUsers.length)}</h4>
                    <p>Часов на пользователя</p>
                </div>
            </div>
        </div>

        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>Детальная статистика</h3>
                <div style="display: flex; gap: 12px;">
                    <select id="filterCourse" style="padding: 8px 16px; border: 1px solid var(--border-color); border-radius: 6px;" onchange="filterStatistics()">
                        <option value="">Все курсы</option>
                        ${courses.map(course => `<option value="${course.id}">${course.title}</option>`).join('')}
                    </select>
                    <button class="btn-small" onclick="exportStatistics()">
                        <i class="fas fa-download"></i> Экспорт
                    </button>
                </div>
            </div>

            <div style="overflow-x: auto;">
                <table class="table" id="statisticsTable">
                    <thead>
                        <tr>
                            <th>Пользователь</th>
                            <th>Курс</th>
                            <th>Прогресс</th>
                            <th>Уроков пройдено</th>
                            <th>Средний балл</th>
                            <th>Время обучения</th>
                            <th>Последняя активность</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    statisticsData.forEach(userData => {
        userData.courses.forEach(courseData => {
            html += `
                <tr>
                    <td>
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(userData.user.name)}&background=random&color=fff" 
                                 style="width: 32px; height: 32px; border-radius: 50%;">
                            <strong>${userData.user.name}</strong>
                        </div>
                    </td>
                    <td>${courseData.course.title}</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div class="progress-bar" style="width: 100px;">
                                <div class="progress-fill" style="width: ${courseData.progress}%"></div>
                            </div>
                            <span style="font-weight: 600;">${courseData.progress}%</span>
                        </div>
                    </td>
                    <td>${courseData.lessonsCompleted} / ${courseData.course.lessons}</td>
                    <td>
                        <span style="color: ${courseData.avgScore >= 80 ? 'var(--secondary-color)' : courseData.avgScore >= 60 ? 'var(--warning-color)' : 'var(--danger-color)'}; font-weight: 600;">
                            ${courseData.avgScore}%
                        </span>
                    </td>
                    <td>${courseData.timeSpent}ч</td>
                    <td>${courseData.lastActivity}</td>
                    <td>
                        <button class="btn-small" onclick="viewUserDetails('${userData.user.id}', '${courseData.course.id}')">
                            Подробнее
                        </button>
                    </td>
                </tr>
            `;
        });
    });

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    mainContent.innerHTML = html;
}

function filterStatistics() {
    const selectedCourse = document.getElementById('filterCourse').value;
    const rows = document.querySelectorAll('#statisticsTable tbody tr');
    
    rows.forEach(row => {
        if (!selectedCourse) {
            row.style.display = '';
        } else {
            const courseCell = row.cells[1].textContent;
            const course = courses.find(c => c.id === selectedCourse);
            row.style.display = courseCell === course.title ? '' : 'none';
        }
    });
}

function exportStatistics() {
    alert('📊 Экспорт статистики в формате CSV (функция демонстрации)');
}

function viewUserDetails(userId, courseId) {
    alert(`Детальная информация о прохождении курса пользователем\n(функция демонстрации)`);
}
