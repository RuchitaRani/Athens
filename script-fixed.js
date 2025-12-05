// Global functions will be assigned at the end of the file

// Global Numeral Systems Data
const numeralSystems = {
    roman: {
        name: "Roman Numerals",
        icon: "🏛️",
        culture: "Ancient Rome",
        base: "Additive/Subtractive",
        description: "The numeral system used in ancient Rome, employing combinations of letters from the Latin alphabet.",
        context: "Developed in ancient Rome around the 3rd century BCE, Roman numerals were the standard way of writing numbers throughout the Roman Empire and continued to be used in Western Europe well into the Late Middle Ages.",
        rules: [
            "Basic symbols: I(1), V(5), X(10), L(50), C(100), D(500), M(1000)",
            "Numbers are formed by combining symbols and adding values",
            "Subtractive notation: IV(4), IX(9), XL(40), XC(90), CD(400), CM(900)",
            "No symbol can be repeated more than three times consecutively"
        ],
        examples: ["I = 1", "V = 5", "XIV = 14", "MMXXIV = 2024"],
        patterns: {
            1: "I", 2: "II", 3: "III", 4: "IV", 5: "V",
            6: "VI", 7: "VII", 8: "VIII", 9: "IX", 10: "X",
            20: "XX", 30: "XXX", 40: "XL", 50: "L",
            100: "C", 500: "D", 1000: "M"
        }
    },
    chinese: {
        name: "Chinese Numerals",
        icon: "🇨🇳",
        culture: "China",
        base: "Decimal (Base-10)",
        description: "Traditional Chinese number system using distinct characters for digits and place values.",
        context: "Chinese numerals have been used for over 3,000 years. The system is logically structured with separate characters for units, tens, hundreds, thousands, and ten-thousands.",
        rules: [
            "Basic digits: 一(1), 二(2), 三(3), 四(4), 五(5), 六(6), 七(7), 八(8), 九(9)",
            "Place value markers: 十(10), 百(100), 千(1000), 万(10,000)",
            "Numbers are built by combining digits with place values",
            "Zero is represented by 〇 in modern usage"
        ],
        examples: ["一 = 1", "十 = 10", "二十三 = 23", "一千二百三十四 = 1234"],
        patterns: {
            1: "一", 2: "二", 3: "三", 4: "四", 5: "五",
            6: "六", 7: "七", 8: "八", 9: "九", 10: "十",
            11: "十一", 20: "二十", 25: "二十五", 100: "一百"
        }
    },
    mayan: {
        name: "Mayan Numerals",
        icon: "🏺",
        culture: "Ancient Maya",
        base: "Vigesimal (Base-20)",
        description: "The vigesimal numeral system developed by the Maya civilization using dots, bars, and shell symbols.",
        context: "Developed by the Maya civilization around 4th century CE, this system was highly advanced for its time, including the concept of zero represented by a shell symbol.",
        rules: [
            "Base-20 system using three symbols: dot (1), bar (5), shell (0)",
            "Numbers 1-19 are represented by combinations of dots and bars",
            "Positional notation with the shell symbol representing zero",
            "Vertical arrangement with higher place values on top"
        ],
        examples: ["• = 1", "••• = 3", "▬ = 5", "▬••• = 8", "🐚 = 0"],
        patterns: {
            0: "🐚", 1: "•", 2: "••", 3: "•••", 4: "••••", 5: "▬",
            6: "▬•", 7: "▬••", 8: "▬•••", 9: "▬••••", 10: "▬▬",
            15: "▬▬▬", 19: "▬▬▬••••", 20: "•🐚"
        }
    },
    babylonian: {
        name: "Babylonian Numerals",
        icon: "🏺",
        culture: "Ancient Babylon",
        base: "Sexagesimal (Base-60)",
        description: "The base-60 numeral system used by ancient Babylonians, precursor to our time measurement system.",
        context: "Used in ancient Mesopotamia around 2000 BCE, this system influenced our modern division of hours (60 minutes) and minutes (60 seconds).",
        rules: [
            "Base-60 system using two symbols: 𒁹 (1) and 𒌋 (10)",
            "Numbers 1-59 are represented by combinations of these symbols",
            "Positional notation where position determines value",
            "No explicit zero symbol in early periods"
        ],
        examples: ["𒁹 = 1", "𒌋 = 10", "𒌋𒁹 = 11", "𒌋𒌋𒌋 = 30"],
        patterns: {
            1: "𒁹", 2: "𒁹𒁹", 3: "𒁹𒁹𒁹", 4: "𒁹𒁹𒁹𒁹", 5: "𒁹𒁹𒁹𒁹𒁹",
            10: "𒌋", 11: "𒌋𒁹", 20: "𒌋𒌋", 30: "𒌋𒌋𒌋",
            59: "𒌋𒌋𒌋𒌋𒌋𒁹𒁹𒁹𒁹𒁹𒁹𒁹𒁹𒁹"
        }
    },
    egyptian: {
        name: "Egyptian Hieroglyphs",
        icon: "𓂀",
        culture: "Ancient Egypt",
        base: "Decimal (Base-10)",
        description: "Ancient Egyptian numeral system using hieroglyphic symbols for powers of 10.",
        context: "Used in ancient Egypt from around 3000 BCE, this additive system employed distinct hieroglyphs for each power of 10.",
        rules: [
            "Symbols for powers of 10: 𓏺(1), 𓎆(10), 𓍢(100), 𓆼(1000), 𓂭(10000)",
            "Additive system - symbols are combined to represent numbers",
            "Symbols can be repeated up to 9 times",
            "Read from right to left or top to bottom"
        ],
        examples: ["𓏺 = 1", "𓎆 = 10", "𓍢𓎆𓎆𓏺𓏺𓏺 = 123"],
        patterns: {
            1: "𓏺", 2: "𓏺𓏺", 3: "𓏺𓏺𓏺", 10: "𓎆", 11: "𓎆𓏺",
            20: "𓎆𓎆", 100: "𓍢", 1000: "𓆼"
        }
    }
};

// Practice Problems Database
const practiceProblems = {
    pattern: [
        {
            title: "Roman Numeral Sequence",
            difficulty: "easy",
            question: "Look at this sequence of Roman numerals: I, II, III, IV, V, VI, ?, VIII. What comes next?",
            examples: "I=1, II=2, III=3, IV=4, V=5, VI=6, VIII=8",
            answer: "VII",
            explanation: "The sequence follows consecutive numbers. VII represents 7, which comes between VI (6) and VIII (8).",
            type: "sequence"
        },
        {
            title: "Chinese Number Pattern",
            difficulty: "medium",
            question: "Observe this pattern: 十, 二十, 三十, 四十, ?. What's the next number?",
            examples: "十=10, 二十=20, 三十=30, 四十=40",
            answer: "五十",
            explanation: "This is counting by tens in Chinese. 五十 (wǔshí) means 50, following the pattern of multiples of 10.",
            type: "sequence"
        },
        {
            title: "Mayan Dot-Bar Pattern",
            difficulty: "hard",
            question: "In Mayan numerals, if • = 1 and ▬ = 5, what number does ▬▬• represent?",
            examples: "• = 1, •• = 2, ▬ = 5, ▬• = 6",
            answer: "11",
            explanation: "▬▬• = 5 + 5 + 1 = 11. Mayan numerals use additive notation with bars (5) and dots (1).",
            type: "conversion"
        }
    ],
    construction: [
        {
            title: "Build Roman XCIX",
            difficulty: "medium",
            question: "What decimal number does the Roman numeral XCIX represent? Explain your reasoning.",
            examples: "X=10, C=100, I=1, XC=90 (100-10), IX=9 (10-1)",
            answer: "99",
            explanation: "XCIX = XC + IX = 90 + 9 = 99. XC uses subtractive notation (100-10=90), and IX uses subtractive notation (10-1=9).",
            type: "conversion"
        },
        {
            title: "Chinese Number Construction",
            difficulty: "hard",
            question: "How would you write 4,567 in traditional Chinese numerals? Break down your construction.",
            examples: "千=1000, 百=100, 十=10, 四=4, 五=5, 六=6, 七=7",
            answer: "四千五百六十七",
            explanation: "4567 = 四千五百六十七 (sì qiān wǔ bǎi liù shí qī). Break down: 四千(4×1000) + 五百(5×100) + 六十(6×10) + 七(7).",
            type: "construction"
        }
    ],
    olympiad: [
        {
            title: "Mystery Numeral System",
            difficulty: "hard",
            question: "In an unknown numeral system, observe these equivalences:\\n◊ = 1\\n◊◊ = 2\\n◊◊◊ = 3\\n♦ = 4\\n♦◊ = 5\\n\\nWhat base is this system using, and what would 23 (decimal) look like?",
            examples: "Pattern suggests base-4 with ◊=1, ♦=4",
            answer: "Base 4; 23 = ♦♦♦◊◊◊",
            explanation: "This is base-4. 23₁₀ = 1×16 + 1×4 + 3×1 = 113₄. Using the symbols: ♦♦♦◊◊◊ (where ♦=4 and ◊=1).",
            type: "analysis"
        }
    ]
};

// Global state
let currentSection = 'hero';
let currentProblemIndex = 0;
let currentCategory = null;
let currentLanguage = null;
let currentProblems = [];

// Core functions
function showSection(sectionName) {
    console.log('showSection called:', sectionName);

    // Hide all sections - both hero and content sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    document.querySelectorAll('.hero-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    if (sectionName === 'hero') {
        const heroSection = document.getElementById('hero');
        if (heroSection) {
            heroSection.classList.add('active');
        }
    } else {
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    currentSection = sectionName;

    // Update navigation
    updateNavigation(sectionName);

    // Initialize section-specific content
    if (sectionName === 'converter') {
        initializeConverter();
    } else if (sectionName === 'practice') {
        initializePractice();
    } else if (sectionName === 'library') {
        // Ensure library content is populated
        populateSystemsGrid();
    }
}

function updateNavigation(sectionName) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionName) {
            link.classList.add('active');
        }
    });
}

function openSystemModal(systemKey) {
    const system = numeralSystems[systemKey];
    if (!system) return;

    const modal = document.getElementById('systemModal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');

    title.textContent = system.name;
    body.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
            <span style="font-size: 3rem;">${system.icon}</span>
            <div>
                <h4 style="margin: 0; color: var(--text-primary);">Culture: ${system.culture}</h4>
                <p style="margin: 0.5rem 0 0 0; color: var(--text-secondary);">Base: ${system.base}</p>
            </div>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 1rem; color: var(--text-primary);">Historical Context</h4>
            <p style="line-height: 1.6; color: var(--text-secondary);">${system.context}</p>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 1rem; color: var(--text-primary);">Construction Rules</h4>
            <ul style="padding-left: 1.5rem; color: var(--text-secondary);">
                ${system.rules.map(rule => `<li style="margin-bottom: 0.5rem;">${rule}</li>`).join('')}
            </ul>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 1rem; color: var(--text-primary);">Examples</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem;">
                ${system.examples.map(example =>
                    `<div style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; text-align: center; font-family: 'Courier New', monospace; font-weight: 600; color: var(--accent-color);">${example}</div>`
                ).join('')}
            </div>
        </div>

        <div style="text-align: center;">
            <button class="btn btn-primary" onclick="closeModal(); showSection('converter'); setTimeout(() => { const select = document.getElementById('systemSelect'); if (select) select.value='${systemKey}'; }, 100);">
                <i class="fas fa-exchange-alt"></i>
                Try Converter
            </button>
        </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('systemModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function convertNumber() {
    const input = document.getElementById('numberInput');
    const select = document.getElementById('systemSelect');
    const result = document.getElementById('converterResult');
    const explanation = document.getElementById('converterExplanation');

    if (!input || !select || !result) return;

    const number = parseInt(input.value);
    const system = select.value;

    if (isNaN(number) || number < 0) {
        result.innerHTML = '<div style="color: var(--text-secondary);">Please enter a valid positive number</div>';
        if (explanation) explanation.classList.remove('show');
        return;
    }

    const converted = convertToSystem(number, system);

    result.innerHTML = `
        <div class="result-display">${converted.result}</div>
    `;
    result.classList.add('has-result');

    if (explanation) {
        explanation.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: var(--text-primary);">
                <i class="fas fa-lightbulb"></i> Conversion Steps
            </h4>
            ${converted.steps.map(step => `
                <div class="explanation-step">${step}</div>
            `).join('')}
        `;
        explanation.classList.add('show');
    }
}

function convertToSystem(number, system) {
    switch (system) {
        case 'roman':
            return convertToRoman(number);
        case 'chinese':
            return convertToChinese(number);
        case 'mayan':
            return convertToMayan(number);
        case 'babylonian':
            return convertToBabylonian(number);
        case 'egyptian':
            return convertToEgyptian(number);
        default:
            return { result: 'Conversion not implemented', steps: [] };
    }
}

function convertToRoman(num) {
    const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];

    let result = '';
    let steps = [`Converting ${num} to Roman numerals:`];
    let remaining = num;

    for (let i = 0; i < values.length && remaining > 0; i++) {
        const count = Math.floor(remaining / values[i]);
        if (count > 0) {
            const addition = symbols[i].repeat(count);
            result += addition;
            steps.push(`${remaining} ÷ ${values[i]} = ${count} → Add "${addition}"`);
            remaining -= values[i] * count;
            if (remaining > 0) steps.push(`Remaining: ${remaining}`);
        }
    }

    return { result: result || 'N', steps };
}

function convertToChinese(num) {
    const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    const units = ['', '十', '百', '千', '万'];

    let result = '';
    let steps = [`Converting ${num} to Chinese numerals:`];

    if (num === 0) return { result: '零', steps: ['0 = 零'] };

    const numStr = num.toString();
    const len = numStr.length;

    for (let i = 0; i < len; i++) {
        const digit = parseInt(numStr[i]);
        const position = len - i - 1;

        if (digit !== 0) {
            if (digit === 1 && position === 1 && len === 2) {
                result += units[position];
                steps.push(`Position ${position}: "十" (special case for tens)`);
            } else {
                result += digits[digit];
                if (position > 0) result += units[position];
                steps.push(`Position ${position}: ${digit} → "${digits[digit]}${units[position] || ''}"`);
            }
        }
    }

    return { result, steps };
}

function convertToMayan(num) {
    let result = '';
    let steps = [`Converting ${num} to Mayan numerals (base-20):`];

    if (num === 0) return { result: '🐚', steps: ['0 = 🐚 (shell symbol)'] };

    let digits = [];
    let temp = num;
    while (temp > 0) {
        digits.unshift(temp % 20);
        temp = Math.floor(temp / 20);
    }

    steps.push(`Base-20 breakdown: ${digits.join(', ')}`);

    for (let i = 0; i < digits.length; i++) {
        const digit = digits[i];
        let symbol = '';

        if (digit === 0) {
            symbol = '🐚';
        } else {
            const bars = Math.floor(digit / 5);
            const dots = digit % 5;
            symbol = '▬'.repeat(bars) + '•'.repeat(dots);
        }

        if (i > 0) result += ' | ';
        result += symbol;
        steps.push(`Position ${digits.length - i - 1}: ${digit} → ${symbol}`);
    }

    return { result, steps };
}

function convertToBabylonian(num) {
    let result = '';
    let steps = [`Converting ${num} to Babylonian numerals (base-60):`];

    if (num === 0) return { result: '[empty]', steps: ['0 had no symbol in early Babylonian'] };

    let digits = [];
    let temp = num;
    while (temp > 0) {
        digits.unshift(temp % 60);
        temp = Math.floor(temp / 60);
    }

    steps.push(`Base-60 breakdown: ${digits.join(', ')}`);

    for (let i = 0; i < digits.length; i++) {
        const digit = digits[i];
        const tens = Math.floor(digit / 10);
        const ones = digit % 10;
        const symbol = '𒌋'.repeat(tens) + '𒁹'.repeat(ones);

        if (i > 0) result += ' ';
        result += symbol;
        steps.push(`Position ${digits.length - i - 1}: ${digit} → ${symbol}`);
    }

    return { result, steps };
}

function convertToEgyptian(num) {
    const values = [10000, 1000, 100, 10, 1];
    const symbols = ['𓂭', '𓆼', '𓍢', '𓎆', '𓏺'];

    let result = '';
    let steps = [`Converting ${num} to Egyptian hieroglyphs:`];
    let remaining = num;

    for (let i = 0; i < values.length && remaining > 0; i++) {
        const count = Math.floor(remaining / values[i]);
        if (count > 0) {
            const addition = symbols[i].repeat(count);
            result += addition;
            steps.push(`${remaining} ÷ ${values[i]} = ${count} → Add "${addition}"`);
            remaining -= values[i] * count;
        }
    }

    return { result: result || '𓏺', steps };
}

function startPractice(category) {
    currentCategory = category;
    currentProblemIndex = 0;
    const practiceArea = document.getElementById('practiceArea');

    // Show language selection interface first
    practiceArea.innerHTML = `
        <div class="language-selection">
            <div class="selection-header">
                <h3>Choose Your Practice Language</h3>
                <p>Select which numeral system you'd like to practice with:</p>
            </div>

            <div class="language-grid">
                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'roman')">
                    <div class="language-icon">🏛️</div>
                    <div class="language-name">Roman Numerals</div>
                    <div class="language-desc">I, V, X, L, C, D, M</div>
                </div>

                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'chinese')">
                    <div class="language-icon">🇨🇳</div>
                    <div class="language-name">Chinese Numerals</div>
                    <div class="language-desc">一, 二, 三, 四, 五</div>
                </div>

                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'mayan')">
                    <div class="language-icon">🏺</div>
                    <div class="language-name">Mayan Numerals</div>
                    <div class="language-desc">•, ▬, 🐚 (Base-20)</div>
                </div>

                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'babylonian')">
                    <div class="language-icon">🏛️</div>
                    <div class="language-name">Babylonian</div>
                    <div class="language-desc">𒁹, 𒌋 (Base-60)</div>
                </div>

                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'egyptian')">
                    <div class="language-icon">𓂀</div>
                    <div class="language-name">Egyptian</div>
                    <div class="language-desc">𓏺, 𓎆, 𓍢, 𓆼</div>
                </div>

                ${category === 'olympiad' ? `
                <div class="language-card" onclick="startCategoryWithLanguage('${category}', 'mixed')">
                    <div class="language-icon">🧩</div>
                    <div class="language-name">Mixed Challenge</div>
                    <div class="language-desc">Original Olympiad puzzles</div>
                </div>
                ` : ''}
            </div>

            <div class="selection-actions">
                <button class="btn btn-secondary" onclick="showSection('practice')">
                    <i class="fas fa-arrow-left"></i>
                    Back to Categories
                </button>
            </div>
        </div>
    `;
}

function startCategoryWithLanguage(category, language) {
    currentCategory = category;
    currentLanguage = language;
    currentProblemIndex = 0;

    // Generate problems for the selected language and category
    const problems = generateProblemsForLanguage(category, language);

    if (!problems || problems.length === 0) {
        const practiceArea = document.getElementById('practiceArea');
        practiceArea.innerHTML = '<div class="practice-placeholder">No problems available for this combination yet</div>';
        return;
    }

    // Store generated problems temporarily
    currentProblems = problems;
    displayProblem(problems[currentProblemIndex]);
}

function generateProblemsForLanguage(category, language) {
    if (language === 'mixed') {
        // Return original olympiad problems
        return practiceProblems['olympiad'] || [];
    }

    const systemData = numeralSystems[language];
    if (!systemData) return [];

    const problemTemplates = {
        pattern: [
            {
                title: `${systemData.name} Sequence`,
                difficulty: "easy",
                type: "sequence"
            },
            {
                title: `${systemData.name} Pattern Recognition`,
                difficulty: "medium",
                type: "pattern"
            }
        ],
        construction: [
            {
                title: `Build ${systemData.name}`,
                difficulty: "medium",
                type: "conversion"
            },
            {
                title: `${systemData.name} Construction`,
                difficulty: "hard",
                type: "construction"
            }
        ],
        olympiad: [
            {
                title: `Advanced ${systemData.name} Challenge`,
                difficulty: "hard",
                type: "analysis"
            }
        ]
    };

    const templates = problemTemplates[category] || [];
    return templates.map(template => generateSpecificProblem(template, language, systemData));
}

function generateSpecificProblem(template, language, systemData) {
    const problems = {
        roman: {
            sequence: {
                question: "Look at this sequence: I, II, III, ?, V. What comes next?",
                examples: "I=1, II=2, III=3, V=5",
                answer: "IV",
                explanation: "IV represents 4, which comes between III (3) and V (5) using subtractive notation."
            },
            conversion: {
                question: "Convert the number 24 to Roman numerals.",
                examples: "X=10, V=5, I=1",
                answer: "XXIV",
                explanation: "24 = 20 + 4 = XX + IV = XXIV"
            },
            construction: {
                question: "What decimal number does XLIV represent?",
                examples: "X=10, L=50, I=1, V=5, XL=40, IV=4",
                answer: "44",
                explanation: "XLIV = XL + IV = 40 + 4 = 44"
            }
        },
        chinese: {
            sequence: {
                question: "Complete this sequence: 一, 二, 三, ?, 五",
                examples: "一=1, 二=2, 三=3, 五=5",
                answer: "四",
                explanation: "四 (sì) means 4, completing the sequence 1,2,3,4,5."
            },
            conversion: {
                question: "Write the number 23 in Chinese numerals.",
                examples: "二=2, 三=3, 十=10",
                answer: "二十三",
                explanation: "23 = 二十三 (èrshísān) = 2×10 + 3"
            },
            construction: {
                question: "What number does 四十五 represent?",
                examples: "四=4, 十=10, 五=5",
                answer: "45",
                explanation: "四十五 = 4×10 + 5 = 45"
            }
        },
        mayan: {
            sequence: {
                question: "Complete this Mayan sequence: •, ••, •••, ••••, ?",
                examples: "• = 1, •• = 2, ••• = 3, •••• = 4",
                answer: "▬",
                explanation: "▬ represents 5 in Mayan numerals, following the dot sequence."
            },
            conversion: {
                question: "Write 13 in Mayan numerals.",
                examples: "▬ = 5, ••• = 3",
                answer: "▬▬•••",
                explanation: "13 = 5 + 5 + 3 = ▬▬•••"
            },
            construction: {
                question: "What number does ▬••• represent?",
                examples: "▬ = 5, ••• = 3",
                answer: "8",
                explanation: "▬••• = 5 + 3 = 8"
            }
        },
        babylonian: {
            sequence: {
                question: "Complete: 𒁹, 𒁹𒁹, 𒁹𒁹𒁹, ?",
                examples: "𒁹 = 1",
                answer: "𒁹𒁹𒁹𒁹",
                explanation: "Following the pattern, 4 is represented by four 𒁹 symbols."
            },
            conversion: {
                question: "Write 15 in Babylonian numerals.",
                examples: "𒌋 = 10, 𒁹 = 1",
                answer: "𒌋𒁹𒁹𒁹𒁹𒁹",
                explanation: "15 = 10 + 5 = 𒌋𒁹𒁹𒁹𒁹𒁹"
            },
            construction: {
                question: "What number does 𒌋𒌋𒁹 represent?",
                examples: "𒌋 = 10, 𒁹 = 1",
                answer: "21",
                explanation: "𒌋𒌋𒁹 = 10 + 10 + 1 = 21"
            }
        },
        egyptian: {
            sequence: {
                question: "Complete: 𓏺, 𓏺𓏺, 𓏺𓏺𓏺, ?",
                examples: "𓏺 = 1",
                answer: "𓏺𓏺𓏺𓏺",
                explanation: "Following the pattern, 4 is 𓏺𓏺𓏺𓏺."
            },
            conversion: {
                question: "Write 23 in Egyptian hieroglyphs.",
                examples: "𓎆 = 10, 𓏺 = 1",
                answer: "𓎆𓎆𓏺𓏺𓏺",
                explanation: "23 = 20 + 3 = 𓎆𓎆𓏺𓏺𓏺"
            },
            construction: {
                question: "What number does 𓍢𓎆𓏺𓏺 represent?",
                examples: "𓍢 = 100, 𓎆 = 10, 𓏺 = 1",
                answer: "112",
                explanation: "𓍢𓎆𓏺𓏺 = 100 + 10 + 2 = 112"
            }
        }
    };

    const languageProblems = problems[language] || {};
    const problemType = template.type === 'pattern' ? 'sequence' : template.type;
    const problemData = languageProblems[problemType] || languageProblems['sequence'];

    return {
        title: template.title,
        difficulty: template.difficulty,
        question: problemData?.question || "Practice problem for " + systemData.name,
        examples: problemData?.examples || "Practice with " + systemData.name,
        answer: problemData?.answer || "Answer",
        explanation: problemData?.explanation || "Explanation for " + systemData.name,
        type: template.type
    };
}

function displayProblem(problem) {
    const practiceArea = document.getElementById('practiceArea');

    // Determine which virtual keyboard to show based on problem content
    const keyboardType = getKeyboardType(problem);

    practiceArea.innerHTML = `
        <div class="problem-container">
            <div class="problem-header">
                <div class="problem-title">${problem.title}</div>
                <div class="problem-difficulty">
                    <span class="difficulty ${problem.difficulty}">${problem.difficulty}</span>
                </div>
            </div>

            <div class="problem-content">
                <div class="problem-question">${problem.question.replace(/\\n/g, '<br>')}</div>
                ${problem.examples ? `
                    <div class="problem-examples">
                        <strong>Given information:</strong><br>
                        ${problem.examples.replace(/\\n/g, '<br>')}
                    </div>
                ` : ''}
            </div>

            <div class="problem-input">
                <label for="userAnswer">Your Answer:</label>
                ${problem.type === 'analysis' ?
                    '<textarea id="userAnswer" placeholder="Explain your reasoning..."></textarea>' :
                    '<input type="text" id="userAnswer" placeholder="Enter your answer...">'
                }

                ${keyboardType ? `
                    <div class="virtual-keyboard" id="virtualKeyboard">
                        <div class="keyboard-label">Virtual Keyboard - ${keyboardType}:</div>
                        <div class="keyboard-buttons" id="keyboardButtons">
                            ${generateKeyboardButtons(keyboardType)}
                        </div>
                        <button class="btn btn-secondary keyboard-clear" onclick="clearAnswer()">
                            <i class="fas fa-eraser"></i>
                            Clear
                        </button>
                    </div>
                ` : ''}
            </div>

            <div class="problem-actions">
                <button class="btn btn-primary" onclick="checkAnswer()">
                    <i class="fas fa-check"></i>
                    Submit Answer
                </button>
                <button class="btn btn-secondary" onclick="showHint()">
                    <i class="fas fa-lightbulb"></i>
                    Hint
                </button>
                <button class="btn btn-secondary" onclick="nextProblem()">
                    <i class="fas fa-forward"></i>
                    Next Problem
                </button>
                <button class="btn btn-outline change-language-btn" onclick="startPractice('${currentCategory}')">
                    <i class="fas fa-language"></i>
                    Change Language
                </button>
            </div>

            <div id="problemFeedback"></div>
        </div>
    `;
}

function getKeyboardType(problem) {
    const title = problem.title.toLowerCase();
    const question = problem.question.toLowerCase();
    const examples = problem.examples?.toLowerCase() || '';

    if (title.includes('roman') || question.includes('roman') || examples.includes('roman')) {
        return 'Roman';
    } else if (title.includes('chinese') || question.includes('chinese') || examples.includes('chinese')) {
        return 'Chinese';
    } else if (title.includes('mayan') || question.includes('mayan') || examples.includes('mayan')) {
        return 'Mayan';
    } else if (title.includes('babylonian') || question.includes('babylonian') || examples.includes('babylonian')) {
        return 'Babylonian';
    } else if (title.includes('egyptian') || question.includes('egyptian') || examples.includes('egyptian')) {
        return 'Egyptian';
    }
    // Special handling for Olympiad puzzles
    else if (title.includes('mystery') || title.includes('olympiad') || title.includes('linguistic')) {
        // Check for specific symbols in the question
        if (question.includes('◊') || question.includes('♦')) {
            return 'Mystery';
        } else if (question.includes('aba') || question.includes('bab')) {
            return 'Linguistic';
        } else if (question.includes('base') && (question.includes('4') || question.includes('binary'))) {
            return 'Mystery';
        }
        // Default to a general symbol keyboard for complex puzzles
        return 'General';
    }
    return null;
}

function generateKeyboardButtons(keyboardType) {
    const keyboards = {
        'Roman': ['I', 'V', 'X', 'L', 'C', 'D', 'M'],
        'Chinese': ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万', '零'],
        'Mayan': ['•', '••', '•••', '••••', '▬', '▬•', '▬••', '▬•••', '▬••••', '▬▬', '▬▬▬', '🐚', '|'],
        'Babylonian': ['𒁹', '𒁹𒁹', '𒁹𒁹𒁹', '𒌋', '𒌋𒁹', '𒌋𒌋', '𒌋𒌋𒌋'],
        'Egyptian': ['𓏺', '𓎆', '𓍢', '𓆼', '𓂭'],
        'Mystery': ['◊', '◊◊', '◊◊◊', '♦', '♦◊', '♦♦', '♦♦♦', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
        'Linguistic': ['aba', 'bab', 'aba-aba', 'bab-aba', 'aba-bab', 'bab-bab', '-', '1', '2', '3', '4', '5', '6', '7'],
        'General': ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '×', '÷', '=', '(', ')', 'Base', '₁₀', '₂', '₄', '₈', '₁₆']
    };

    const symbols = keyboards[keyboardType] || [];

    return symbols.map(symbol =>
        `<button class="keyboard-btn" onclick="addToAnswer('${symbol}')" title="Add ${symbol}">
            ${symbol}
        </button>`
    ).join('');
}

function addToAnswer(symbol) {
    const answerInput = document.getElementById('userAnswer');
    if (answerInput) {
        const currentValue = answerInput.value;
        const cursorPos = answerInput.selectionStart;

        // Insert symbol at cursor position
        const newValue = currentValue.slice(0, cursorPos) + symbol + currentValue.slice(cursorPos);
        answerInput.value = newValue;

        // Move cursor after inserted symbol
        answerInput.focus();
        answerInput.setSelectionRange(cursorPos + symbol.length, cursorPos + symbol.length);
    }
}

function clearAnswer() {
    const answerInput = document.getElementById('userAnswer');
    if (answerInput) {
        answerInput.value = '';
        answerInput.focus();
    }
}

function checkAnswer() {
    const userAnswer = document.getElementById('userAnswer')?.value.trim();
    const feedback = document.getElementById('problemFeedback');
    if (!currentProblems || currentProblems.length === 0 || !feedback) return;

    const currentProblem = currentProblems[currentProblemIndex];

    if (!userAnswer) {
        feedback.innerHTML = '<div class="feedback incorrect">Please enter an answer before submitting.</div>';
        return;
    }

    const isCorrect = userAnswer.toLowerCase().includes(currentProblem.answer.toLowerCase()) ||
                      currentProblem.answer.toLowerCase().includes(userAnswer.toLowerCase());

    if (isCorrect) {
        feedback.innerHTML = `
            <div class="feedback correct">
                <h4><i class="fas fa-check-circle"></i> Correct!</h4>
                <p><strong>Explanation:</strong> ${currentProblem.explanation}</p>
            </div>
        `;
    } else {
        feedback.innerHTML = `
            <div class="feedback incorrect">
                <h4><i class="fas fa-times-circle"></i> Not quite right</h4>
                <p><strong>The correct answer is:</strong> ${currentProblem.answer}</p>
                <p><strong>Explanation:</strong> ${currentProblem.explanation}</p>
            </div>
        `;
    }
}

function showHint() {
    const feedback = document.getElementById('problemFeedback');
    if (!currentProblems || currentProblems.length === 0 || !feedback) return;

    const currentProblem = currentProblems[currentProblemIndex];

    let hint = '';
    switch (currentProblem.type) {
        case 'sequence':
            hint = 'Look for patterns in how each number relates to the previous one.';
            break;
        case 'conversion':
            hint = 'Break down the symbols into their individual values and add them up.';
            break;
        case 'construction':
            hint = 'Think about place values and how each digit contributes to the total.';
            break;
        case 'analysis':
            hint = 'Try to identify the base of the number system and the pattern of symbol assignment.';
            break;
        default:
            hint = 'Consider the rules and patterns of the numeral system being used.';
    }

    feedback.innerHTML = `
        <div class="feedback" style="background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1)); border: 1px solid #f59e0b; color: #92400e;">
            <h4><i class="fas fa-lightbulb"></i> Hint</h4>
            <p>${hint}</p>
        </div>
    `;
}

function nextProblem() {
    if (!currentProblems || currentProblems.length === 0) return;

    currentProblemIndex = (currentProblemIndex + 1) % currentProblems.length;
    displayProblem(currentProblems[currentProblemIndex]);

    const feedback = document.getElementById('problemFeedback');
    if (feedback) feedback.innerHTML = '';
}

function initializeConverter() {
    const result = document.getElementById('converterResult');
    if (result && !result.innerHTML.trim()) {
        result.innerHTML = '<div class="practice-placeholder">Enter a number and click Convert to see results</div>';
    }
}

function initializePractice() {
    const practiceArea = document.getElementById('practiceArea');
    if (practiceArea && !practiceArea.innerHTML.trim()) {
        practiceArea.innerHTML = '<div class="practice-placeholder">Select a practice category above to begin solving puzzles</div>';
    }
}

function populateSystemsGrid() {
    const grid = document.getElementById('systemsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    Object.entries(numeralSystems).forEach(([key, system]) => {
        const card = createSystemCard(key, system);
        grid.appendChild(card);
    });
}

function createSystemCard(key, system) {
    const card = document.createElement('div');
    card.className = 'system-card';
    card.onclick = () => openSystemModal(key);

    card.innerHTML = `
        <div class="system-header">
            <div class="system-icon">${system.icon}</div>
            <div class="system-name">${system.name}</div>
        </div>
        <div class="system-description">${system.description}</div>
        <div class="system-examples">
            ${system.examples.slice(0, 3).map(example =>
                `<div class="example">${example}</div>`
            ).join('')}
        </div>
    `;

    return card;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');

    // Set up navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);
        });
    });

    // Initialize library
    populateSystemsGrid();

    // Show hero section by default
    showSection('hero');

    // Modal close on background click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('system-modal')) {
            closeModal();
        }
    });

    console.log('Initialization complete');
});

// Theme switching functionality
function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);

    // Update active theme button
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === themeName) {
            btn.classList.add('active');
        }
    });

    // Save theme preference
    localStorage.setItem('athenas-theme', themeName);
}

// Load saved theme on initialization
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('athenas-theme') || 'yellow';
    setTheme(savedTheme);
}

// Call loadSavedTheme when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadSavedTheme();
});

// Make functions global for onclick handlers
window.showSection = showSection;
window.closeModal = closeModal;
window.convertNumber = convertNumber;
window.startPractice = startPractice;
window.checkAnswer = checkAnswer;
window.showHint = showHint;
window.nextProblem = nextProblem;
window.openSystemModal = openSystemModal;
window.setTheme = setTheme;
window.addToAnswer = addToAnswer;
window.clearAnswer = clearAnswer;
window.startCategoryWithLanguage = startCategoryWithLanguage;