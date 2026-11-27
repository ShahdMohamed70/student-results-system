// ============================================================
// الخطوة 2: الكبسلة وحماية البيانات (Classes & Encapsulation)
// ============================================================
class Student {
    // الحقول المخفية (Private Fields)
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // التحقق من صحة الرقم (الدرجة أو نسبة الحضور)
    #validateScore(value, fieldName) {
        if (value === "" || value === null || value === undefined) {
            throw new Error(`يرجى إدخال ${fieldName} وعدم ترك الحقل فارغاً.`);
        }

        const num = Number(value);

        if (Number.isNaN(num)) {
            throw new Error(`قيمة ${fieldName} يجب أن تكون رقماً صحيحاً.`);
        }

        if (num < 0 || num > 100) {
            throw new Error(`قيمة ${fieldName} يجب أن تكون بين 0 و 100.`);
        }

        return num;
    }

    // Setters (حارس الأمان)
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب وعدم ترك الحقل فارغاً.");
        }
        this.#name = value.trim();
    }

    set grade1(value) {
        this.#grade1 = this.#validateScore(value, "درجة المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.#validateScore(value, "درجة المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.#validateScore(value, "درجة المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.#validateScore(value, "نسبة الحضور");
    }

    // Getters لقراءة البيانات بأمان
    get name() {
        return this.#name;
    }

    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب متوسط درجات المواد الثلاث
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// ============================================================
// الخطوة 3: التفاعل مع الشاشة واصطياد الأخطاء (DOM & Try/Catch)
// ============================================================

// مصفوفة لحفظ جميع الطلاب المضافين
const studentsList = [];

// الإمساك بعناصر الشاشة باستخدام getElementById
const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyCommitteeBtn = document.getElementById("mercyCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

// دالة لعرض قائمة الطلاب على الشاشة
function renderStudentsList() {
    if (studentsList.length === 0) {
        studentsListBox.innerHTML = `<p class="text-muted mb-0">لم يتم إضافة أي طلاب حتى الآن.</p>`;
        return;
    }

    let htmlContent = "";
    studentsList.forEach((student, index) => {
        const avg = student.getAverage().toFixed(2);
        htmlContent += `
            <div class="student-item d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div>
                    <span class="badge bg-primary me-2">${index + 1}</span>
                    <strong>${student.name}</strong>
                </div>
                <div class="text-muted small">
                    المتوسط: <strong class="text-dark">${avg}</strong> |
                    الحضور: <strong class="text-dark">${student.attendance}%</strong>
                </div>
            </div>
        `;
    });

    studentsListBox.innerHTML = htmlContent;
}

// دالة لتفريغ حقول الإدخال بعد الإضافة الناجحة
function clearInputs() {
    studentNameInput.value = "";
    subject1Input.value = "";
    subject2Input.value = "";
    subject3Input.value = "";
    attendanceInput.value = "";
    studentNameInput.focus();
}

// عند الضغط على زر "إضافة طالب"
addStudentBtn.onclick = function () {
    // تفريغ رسالة الخطأ السابقة
    errorBox.textContent = "";

    try {
        // إنشاء كائن جديد من كلاس Student (حارس الأمان سيتحقق من البيانات)
        const newStudent = new Student(
            studentNameInput.value,
            subject1Input.value,
            subject2Input.value,
            subject3Input.value,
            attendanceInput.value
        );

        // إضافة الطالب إلى المصفوفة
        studentsList.push(newStudent);

        // تحديث قائمة الطلاب على الشاشة
        renderStudentsList();

        // تفريغ حقول الإدخال
        clearInputs();
    } catch (error) {
        // عرض رسالة الخطأ على الشاشة داخل الصندوق الأحمر
        errorBox.textContent = error.message;
    }
};

// ============================================================
// الخطوة 4: لجنة الرأفة (Array Methods & Template Literals)
// ============================================================
mercyCommitteeBtn.onclick = function () {
    errorBox.textContent = "";

    // 1. Filter: استخراج الطلاب الذين يقع متوسط درجاتهم بين 40 و 49
    const strugglingStudents = studentsList.filter((student) => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // التحقق من عدم وجود طلاب متعثرين (لمنع القسمة على صفر)
    if (strugglingStudents.length === 0) {
        mercyReportBox.innerHTML = `
            <div class="alert alert-info mb-0">
                لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
            </div>
        `;
        return;
    }

    // 2. Map: إضافة 5 درجات رأفة لمتوسط كل طالب متعثر
    const updatedStudents = strugglingStudents.map((student) => {
        return {
            name: student.name,
            oldAverage: student.getAverage(),
            newAverage: student.getAverage() + 5
        };
    });

    // 3. Reduce: جمع المتوسطات الجديدة ثم القسمة على العدد لحساب المتوسط العام بعد الرأفة
    const totalNewAverages = updatedStudents.reduce((sum, student) => {
        return sum + student.newAverage;
    }, 0);

    const overallAverageAfterMercy = totalNewAverages / updatedStudents.length;

    // تجهيز قائمة أسماء الطلاب المتعثرين
    const namesListHtml = updatedStudents
        .map(
            (student) => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>${student.name}</span>
                <span class="badge bg-success rounded-pill">
                    ${student.oldAverage.toFixed(2)} &larr; ${student.newAverage.toFixed(2)}
                </span>
            </li>`
        )
        .join("");

    // 4. الطباعة على الشاشة باستخدام قوالب النصوص (Template Literals)
    mercyReportBox.innerHTML = `
        <div class="report-box">
            <h6 class="fw-bold text-success mb-3">ملخص قرارات لجنة الرأفة</h6>
            <p class="mb-2">
                <strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length} طالب
            </p>
            <p class="mb-2">
                <strong>المتوسط العام لدرجاتهم بعد التعديل (+5 درجات):</strong>
                <span class="badge bg-primary fs-6">${overallAverageAfterMercy.toFixed(2)}</span>
            </p>
            <p class="mb-2"><strong>أسماء الطلاب المستفيدين من الرأفة:</strong></p>
            <ul class="list-group">
                ${namesListHtml}
            </ul>
        </div>
    `;
};
