// Данные системы LMS

// Пользователи системы
const users = {
    student: {
        id: 'usr_001',
        username: 'student',
        password: 'password',
        role: 'student',
        name: 'Иван Петров',
        email: 'ivan@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Ivan+Petrov&background=4f46e5&color=fff',
        points: 1250,
        level: 7,
        enrolledCourses: ['course_001', 'course_002', 'course_003'],
        completedCourses: ['course_004'],
        achievements: ['ach_001', 'ach_002', 'ach_004']
    },
    teacher: {
        id: 'usr_002',
        username: 'teacher',
        password: 'password',
        role: 'teacher',
        name: 'Мария Иванова',
        email: 'maria@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Maria+Ivanova&background=10b981&color=fff',
        points: 3500,
        level: 15,
        createdCourses: ['course_001', 'course_005'],
        students: 45
    },
    admin: {
        id: 'usr_003',
        username: 'admin',
        password: 'password',
        role: 'admin',
        name: 'Администратор',
        email: 'admin@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=ef4444&color=fff',
        points: 5000,
        level: 20
    }
};

// Курсы
const courses = [
    {
        id: 'course_001',
        title: 'Основы веб-разработки',
        description: 'Полный курс по HTML, CSS и JavaScript для начинающих. Изучите создание современных веб-сайтов с нуля.',
        category: 'Программирование',
        level: 'Начальный',
        duration: '40 часов',
        lessons: 25,
        students: 1234,
        rating: 4.8,
        reviews: 345,
        progress: 65,
        thumbnail: 'fas fa-code',
        instructor: 'Мария Иванова',
        price: 2999,
        published: '2024-01-15',
        tags: ['HTML', 'CSS', 'JavaScript', 'Frontend'],
        modules: [
            {
                id: 'mod_001',
                title: 'Введение в HTML',
                lessons: [
                    { id: 'lesson_001', title: 'Что такое HTML?', type: 'video', duration: '15 мин', completed: true },
                    { id: 'lesson_002', title: 'Структура HTML документа', type: 'video', duration: '20 мин', completed: true },
                    { id: 'lesson_003', title: 'Базовые теги', type: 'text', duration: '10 мин', completed: true },
                    { id: 'lesson_004', title: 'Практика: Первая страница', type: 'practice', duration: '30 мин', completed: false }
                ]
            },
            {
                id: 'mod_002',
                title: 'CSS и стилизация',
                lessons: [
                    { id: 'lesson_005', title: 'Введение в CSS', type: 'video', duration: '18 мин', completed: false },
                    { id: 'lesson_006', title: 'Селекторы и свойства', type: 'video', duration: '25 мин', completed: false },
                    { id: 'lesson_007', title: 'Flexbox и Grid', type: 'video', duration: '35 мин', completed: false }
                ]
            },
            {
                id: 'mod_003',
                title: 'JavaScript основы',
                lessons: [
                    { id: 'lesson_008', title: 'Переменные и типы данных', type: 'video', duration: '22 мин', completed: false },
                    { id: 'lesson_009', title: 'Функции и события', type: 'video', duration: '28 мин', completed: false },
                    { id: 'lesson_010', title: 'Работа с DOM', type: 'video', duration: '30 мин', completed: false }
                ]
            }
        ]
    },
    {
        id: 'course_002',
        title: 'Python для анализа данных',
        description: 'Изучите Python, pandas, NumPy и Matplotlib для работы с данными и создания визуализаций.',
        category: 'Анализ данных',
        level: 'Средний',
        duration: '50 часов',
        lessons: 30,
        students: 892,
        rating: 4.9,
        reviews: 221,
        progress: 40,
        thumbnail: 'fab fa-python',
        instructor: 'Алексей Смирнов',
        price: 3499,
        published: '2024-02-10',
        tags: ['Python', 'Data Science', 'Pandas', 'NumPy'],
        modules: []
    },
    {
        id: 'course_003',
        title: 'Дизайн UI/UX с Figma',
        description: 'Создавайте профессиональные дизайны интерфейсов и прототипы в Figma. От идеи до готового макета.',
        category: 'Дизайн',
        level: 'Начальный',
        duration: '30 часов',
        lessons: 20,
        students: 567,
        rating: 4.7,
        reviews: 189,
        progress: 15,
        thumbnail: 'fas fa-palette',
        instructor: 'Елена Коваленко',
        price: 2499,
        published: '2024-03-05',
        tags: ['Figma', 'UI', 'UX', 'Design'],
        modules: []
    },
    {
        id: 'course_004',
        title: 'Английский язык для IT',
        description: 'Профессиональный английский для IT-специалистов: техническая лексика, деловое общение, презентации.',
        category: 'Языки',
        level: 'Средний',
        duration: '35 часов',
        lessons: 28,
        students: 445,
        rating: 4.6,
        reviews: 134,
        progress: 100,
        thumbnail: 'fas fa-language',
        instructor: 'Джон Смит',
        price: 1999,
        published: '2023-12-20',
        tags: ['English', 'IT', 'Communication'],
        modules: []
    },
    {
        id: 'course_005',
        title: 'Мобильная разработка на Flutter',
        description: 'Создавайте кроссплатформенные мобильные приложения для iOS и Android с помощью Flutter и Dart.',
        category: 'Мобильная разработка',
        level: 'Продвинутый',
        duration: '60 часов',
        lessons: 35,
        students: 678,
        rating: 4.9,
        reviews: 267,
        progress: 0,
        thumbnail: 'fas fa-mobile-alt',
        instructor: 'Мария Иванова',
        price: 4999,
        published: '2024-03-15',
        tags: ['Flutter', 'Dart', 'Mobile', 'iOS', 'Android'],
        modules: []
    },
    {
        id: 'course_006',
        title: 'Машинное обучение с нуля',
        description: 'Комплексный курс по машинному обучению: от теории до практики с использованием Python и scikit-learn.',
        category: 'Искусственный интеллект',
        level: 'Продвинутый',
        duration: '70 часов',
        lessons: 42,
        students: 523,
        rating: 4.8,
        reviews: 198,
        progress: 0,
        thumbnail: 'fas fa-brain',
        instructor: 'Дмитрий Волков',
        price: 5999,
        published: '2024-02-25',
        tags: ['ML', 'AI', 'Python', 'Deep Learning'],
        modules: []
    }
];

// Тесты
const tests = [
    {
        id: 'test_001',
        title: 'HTML и CSS: Базовый тест',
        courseId: 'course_001',
        questions: 20,
        duration: 30,
        passingScore: 70,
        attempts: 2,
        maxAttempts: 3,
        lastScore: 85,
        status: 'completed',
        completed: true,
        questions_data: [
            {
                id: 'q1',
                question: 'Что означает HTML?',
                type: 'single',
                options: [
                    'HyperText Markup Language',
                    'HighTech Modern Language',
                    'Home Tool Markup Language',
                    'Hyper Transfer Markup Language'
                ],
                correct: 0
            },
            {
                id: 'q2',
                question: 'Какой тег используется для создания ссылки?',
                type: 'single',
                options: ['<link>', '<a>', '<href>', '<url>'],
                correct: 1
            },
            {
                id: 'q3',
                question: 'Выберите все блочные элементы HTML:',
                type: 'multiple',
                options: ['<div>', '<span>', '<p>', '<a>', '<h1>'],
                correct: [0, 2, 4]
            },
            {
                id: 'q4',
                question: 'Какое свойство CSS используется для изменения цвета текста?',
                type: 'single',
                options: ['text-color', 'color', 'font-color', 'text-style'],
                correct: 1
            },
            {
                id: 'q5',
                question: 'Что делает свойство display: flex?',
                type: 'single',
                options: [
                    'Делает элемент гибким контейнером',
                    'Скрывает элемент',
                    'Делает элемент прозрачным',
                    'Изменяет размер шрифта'
                ],
                correct: 0
            }
        ]
    },
    {
        id: 'test_002',
        title: 'JavaScript: Основы программирования',
        courseId: 'course_001',
        questions: 25,
        duration: 45,
        passingScore: 75,
        attempts: 1,
        maxAttempts: 3,
        lastScore: 92,
        status: 'completed',
        completed: true
    },
    {
        id: 'test_003',
        title: 'Python: Структуры данных',
        courseId: 'course_002',
        questions: 30,
        duration: 60,
        passingScore: 70,
        attempts: 0,
        maxAttempts: 3,
        lastScore: null,
        status: 'pending',
        completed: false
    },
    {
        id: 'test_004',
        title: 'UX Исследования и методы',
        courseId: 'course_003',
        questions: 15,
        duration: 25,
        passingScore: 80,
        attempts: 1,
        maxAttempts: 2,
        lastScore: 65,
        status: 'failed',
        completed: false
    }
];

// Достижения
const achievements = [
    {
        id: 'ach_001',
        title: 'Первые шаги',
        description: 'Завершите первый урок',
        icon: '🎯',
        points: 50,
        unlocked: true
    },
    {
        id: 'ach_002',
        title: 'Ученик',
        description: 'Завершите 5 уроков',
        icon: '📚',
        points: 100,
        unlocked: true
    },
    {
        id: 'ach_003',
        title: 'Студент',
        description: 'Завершите первый курс',
        icon: '🎓',
        points: 250,
        unlocked: false
    },
    {
        id: 'ach_004',
        title: 'Тестировщик',
        description: 'Пройдите 3 теста на 80%+',
        icon: '✅',
        points: 150,
        unlocked: true
    },
    {
        id: 'ach_005',
        title: 'Мастер',
        description: 'Получите 1000 баллов',
        icon: '⭐',
        points: 300,
        unlocked: false
    },
    {
        id: 'ach_006',
        title: 'Полиглот',
        description: 'Изучите 5 разных курсов',
        icon: '🌍',
        points: 500,
        unlocked: false
    },
    {
        id: 'ach_007',
        title: 'Непрерывное обучение',
        description: 'Учитесь 7 дней подряд',
        icon: '🔥',
        points: 200,
        unlocked: false
    },
    {
        id: 'ach_008',
        title: 'Эксперт',
        description: 'Завершите 10 курсов',
        icon: '🏆',
        points: 1000,
        unlocked: false
    }
];

// Сообщения
const messages = [
    {
        id: 'msg_001',
        from: 'Мария Иванова',
        subject: 'Новое задание по курсу',
        preview: 'Добавлено практическое задание к модулю "JavaScript основы"',
        timestamp: '2024-03-20 14:30',
        read: false
    },
    {
        id: 'msg_002',
        from: 'Система',
        subject: 'Поздравляем! Новое достижение',
        preview: 'Вы получили достижение "Тестировщик" и 150 баллов',
        timestamp: '2024-03-19 10:15',
        read: false
    },
    {
        id: 'msg_003',
        from: 'Алексей Смирнов',
        subject: 'Начало нового модуля',
        preview: 'Открыт доступ к модулю "Визуализация данных с Matplotlib"',
        timestamp: '2024-03-18 16:45',
        read: true
    }
];

// Статистика пользователя
const userStats = {
    totalCourses: 4,
    completedCourses: 1,
    activeCourses: 3,
    totalHours: 156,
    testsCompleted: 8,
    averageScore: 87,
    streak: 5,
    points: 1250,
    level: 7,
    nextLevelPoints: 1500
};

// Студенты (для преподавателей)
const students = [
    {
        id: 'std_001',
        name: 'Иван Петров',
        email: 'ivan@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Ivan+Petrov&background=4f46e5&color=fff',
        courses: 3,
        avgScore: 87,
        lastActive: '2024-03-20',
        progress: 65
    },
    {
        id: 'std_002',
        name: 'Анна Сидорова',
        email: 'anna@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Anna+Sidorova&background=10b981&color=fff',
        courses: 5,
        avgScore: 92,
        lastActive: '2024-03-21',
        progress: 78
    },
    {
        id: 'std_003',
        name: 'Петр Козлов',
        email: 'petr@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Petr+Kozlov&background=f59e0b&color=fff',
        courses: 2,
        avgScore: 75,
        lastActive: '2024-03-19',
        progress: 45
    }
];

// Все пользователи системы (для администратора)
const allUsers = [
    {
        id: 'usr_001',
        name: 'Иван Петров',
        email: 'ivan@example.com',
        role: 'Студент',
        status: 'Активен',
        registered: '2024-01-10',
        lastActive: '2024-03-20'
    },
    {
        id: 'usr_002',
        name: 'Мария Иванова',
        email: 'maria@example.com',
        role: 'Преподаватель',
        status: 'Активен',
        registered: '2023-11-15',
        lastActive: '2024-03-21'
    },
    {
        id: 'usr_004',
        name: 'Анна Сидорова',
        email: 'anna@example.com',
        role: 'Студент',
        status: 'Активен',
        registered: '2024-02-05',
        lastActive: '2024-03-21'
    },
    {
        id: 'usr_005',
        name: 'Дмитрий Волков',
        email: 'dmitry@example.com',
        role: 'Преподаватель',
        status: 'Активен',
        registered: '2024-01-20',
        lastActive: '2024-03-20'
    }
];

// Экспорт данных
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { users, courses, tests, achievements, messages, userStats, students, allUsers };
}
