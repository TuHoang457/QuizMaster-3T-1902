/* =====================================================
   QuizMaster - script.js
   Toàn bộ logic JavaScript thuần + jQuery (không Back-end thật)
===================================================== */

/* -----------------------------------------------------
   0. VỊ TRÍ DÀNH CHO MOCKAPI (nếu có)
   Nếu bạn có link MockAPI, chỉ cần điền vào biến bên dưới
   và bỏ comment các hàm fetchTopicsFromAPI() / fetchQuestionsFromAPI()
   ở cuối file. Mặc định hệ thống dùng dữ liệu mẫu có sẵn.
----------------------------------------------------- */
const MOCKAPI_BASE_URL = "https://REPLACE_WITH_YOUR_MOCKAPI_URL"; // ví dụ: https://64xxxx.mockapi.io/api/v1

/* -----------------------------------------------------
   1. DỮ LIỆU MẪU
----------------------------------------------------- */

// Danh sách chủ đề
let topics = [
  { id: 1, name: "JavaScript", description: "Kiến thức nền tảng về ngôn ngữ JavaScript." },
  { id: 2, name: "HTML DOM", description: "Cấu trúc tài liệu HTML và cách thao tác DOM." },
  { id: 3, name: "Bootstrap", description: "Framework CSS giúp xây dựng giao diện nhanh chóng." },
];

// Danh sách câu hỏi trắc nghiệm
let questions = [
  // ----- Chủ đề 1: JavaScript -----
  {
    id: 1,
    topicId: 1,
    content: "Từ khóa nào dùng để khai báo biến không thể gán lại giá trị trong JavaScript?",
    A: "var",
    B: "let",
    C: "const",
    D: "static",
    correct: "C",
    difficulty: "De",
  },
  {
    id: 2,
    topicId: 1,
    content: "Phương thức nào dùng để chuyển một chuỗi thành số nguyên?",
    A: "parseInt()",
    B: "toString()",
    C: "String()",
    D: "isNaN()",
    correct: "A",
    difficulty: "De",
  },
  {
    id: 3,
    topicId: 1,
    content: "Toán tử nào dùng để so sánh bằng cả giá trị và kiểu dữ liệu?",
    A: "==",
    B: "=",
    C: "===",
    D: "!=",
    correct: "C",
    difficulty: "TrungBinh",
  },
  {
    id: 4,
    topicId: 1,
    content: "Hàm nào dùng để lặp qua từng phần tử của một mảng và trả về mảng mới?",
    A: "forEach()",
    B: "map()",
    C: "filter()",
    D: "reduce()",
    correct: "B",
    difficulty: "TrungBinh",
  },
  {
    id: 5,
    topicId: 1,
    content: "Từ khóa nào dùng để bắt lỗi (exception) trong JavaScript?",
    A: "try...catch",
    B: "if...else",
    C: "switch...case",
    D: "for...in",
    correct: "A",
    difficulty: "Kho",
  },
  {
    id: 6,
    topicId: 1,
    content: "Giá trị nào sau đây được coi là falsy trong JavaScript?",
    A: '"0"',
    B: "[]",
    C: "0",
    D: "{}",
    correct: "C",
    difficulty: "Kho",
  },

  // ----- Chủ đề 2: HTML DOM -----
  {
    id: 7,
    topicId: 2,
    content: "Phương thức nào dùng để lấy phần tử theo id trong DOM?",
    A: "getElementById()",
    B: "getElementByClass()",
    C: "querySelectorId()",
    D: "findElementById()",
    correct: "A",
    difficulty: "De",
  },
  {
    id: 8,
    topicId: 2,
    content: "Thuộc tính nào dùng để thay đổi nội dung HTML bên trong một phần tử?",
    A: "innerText",
    B: "innerHTML",
    C: "textContent",
    D: "value",
    correct: "B",
    difficulty: "De",
  },
  {
    id: 9,
    topicId: 2,
    content: "Phương thức nào dùng để thêm một phần tử con vào cuối một node cha?",
    A: "appendChild()",
    B: "removeChild()",
    C: "insertBefore()",
    D: "replaceChild()",
    correct: "A",
    difficulty: "TrungBinh",
  },
  {
    id: 10,
    topicId: 2,
    content: "Sự kiện nào được kích hoạt khi người dùng nhấp chuột vào một phần tử?",
    A: "onchange",
    B: "onclick",
    C: "onload",
    D: "onhover",
    correct: "B",
    difficulty: "De",
  },
  {
    id: 11,
    topicId: 2,
    content: "Phương thức nào dùng để chọn nhiều phần tử theo class trong DOM?",
    A: "querySelector()",
    B: "getElementById()",
    C: "querySelectorAll()",
    D: "getElementByTag()",
    correct: "C",
    difficulty: "TrungBinh",
  },
  {
    id: 12,
    topicId: 2,
    content: "Thuộc tính nào cho biết phần tử cha trực tiếp của một node?",
    A: "parentNode",
    B: "childNodes",
    C: "nextSibling",
    D: "ownerDocument",
    correct: "A",
    difficulty: "Kho",
  },

  // ----- Chủ đề 3: Bootstrap -----
  {
    id: 13,
    topicId: 3,
    content: "Bootstrap là gì?",
    A: "Ngôn ngữ lập trình",
    B: "Framework CSS/JS xây dựng giao diện",
    C: "Cơ sở dữ liệu",
    D: "Trình duyệt web",
    correct: "B",
    difficulty: "De",
  },
  {
    id: 14,
    topicId: 3,
    content: "Bootstrap chia bố cục lưới (grid) thành bao nhiêu cột?",
    A: "10",
    B: "16",
    C: "12",
    D: "8",
    correct: "C",
    difficulty: "De",
  },
  {
    id: 15,
    topicId: 3,
    content: "Class nào dùng để tạo một nút bấm màu chính (primary) trong Bootstrap?",
    A: "btn btn-primary",
    B: "button-main",
    C: "btn-color-blue",
    D: "btn active",
    correct: "A",
    difficulty: "De",
  },
  {
    id: 16,
    topicId: 3,
    content: "Class nào dùng để căn giữa nội dung theo chiều ngang trong Bootstrap?",
    A: "text-middle",
    B: "text-center",
    C: "align-center",
    D: "center-block",
    correct: "B",
    difficulty: "TrungBinh",
  },
  {
    id: 17,
    topicId: 3,
    content: "Thành phần nào của Bootstrap dùng để hiển thị hộp thoại nổi lên trên trang?",
    A: "Card",
    B: "Modal",
    C: "Navbar",
    D: "Toast",
    correct: "B",
    difficulty: "TrungBinh",
  },
  {
    id: 18,
    topicId: 3,
    content: "Breakpoint nào của Bootstrap 5 áp dụng cho màn hình có chiều rộng từ 992px trở lên?",
    A: "sm",
    B: "md",
    C: "lg",
    D: "xl",
    correct: "C",
    difficulty: "Kho",
  },
];

// Lịch sử kết quả làm bài (ban đầu rỗng, sẽ được thêm khi người dùng nộp bài)
let results = [];

/* -----------------------------------------------------
   2. BIẾN TRẠNG THÁI (STATE) DÙNG CHUNG
----------------------------------------------------- */
let currentTopicId = null; // chủ đề đang làm bài
let currentQuestions = []; // danh sách câu hỏi của chủ đề hiện tại
let userAnswers = {}; // lưu đáp án người dùng chọn: { questionId: "A" }
let nextQuestionId = 19; // id tự tăng khi thêm câu hỏi mới
let nextTopicId = topics.length > 0
  ? Math.max(...topics.map((t) => t.id)) + 1
  : 1; // id tự tăng khi thêm chủ đề mới

/* -----------------------------------------------------
   3. ĐIỀU HƯỚNG GIỮA CÁC SECTION
----------------------------------------------------- */
function showSection(sectionName) {
  // Ẩn tất cả section
  $(".qm-section").addClass("d-none");

  // Hiện section được chọn + render dữ liệu tương ứng
  if (sectionName === "home") {
    $("#home-section").removeClass("d-none");
  } else if (sectionName === "topics") {
    $("#topics-section").removeClass("d-none");
    renderTopics();
  } else if (sectionName === "quiz") {
    $("#quiz-section").removeClass("d-none");
  } else if (sectionName === "result") {
    $("#result-section").removeClass("d-none");
  } else if (sectionName === "results") {
    $("#results-section").removeClass("d-none");
    renderResultsHistory();
  } else if (sectionName === "admin") {
  $("#admin-section").removeClass("d-none");
  populateTopicSelects();
  populateAdminTopicFilter();
  renderAdminQuestions();
  renderAdminTopics();
}

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* -----------------------------------------------------
   4. PHÍA HỌC SINH: CHỌN CHỦ ĐỀ & HIỂN THỊ CÂU HỎI
----------------------------------------------------- */

// Hiển thị danh sách chủ đề dạng card
function renderTopics() {
  const $list = $("#topics-list");
  $list.empty();

  topics.forEach((topic) => {
    const soCauHoi = questions.filter((q) => q.topicId === topic.id).length;

    const cardHtml = `
      <div class="col-md-4">
        <div class="qm-topic-card" onclick="startQuiz(${topic.id})">
          <span class="badge rounded-pill mb-2">${soCauHoi} câu hỏi</span>
          <h5>${topic.name}</h5>
          <p class="text-muted">${topic.description}</p>
          <button class="btn qm-btn-primary btn-sm mt-2">
            <i class="bi bi-play-fill"></i> Bắt đầu
          </button>
        </div>
      </div>
    `;
    $list.append(cardHtml);
  });
}

// Bắt đầu làm bài theo chủ đề đã chọn
function startQuiz(topicId) {
  currentTopicId = topicId;
  currentQuestions = questions.filter((q) => q.topicId === topicId);
  userAnswers = {};

  const topic = topics.find((t) => t.id === topicId);
  $("#quiz-topic-name").text("Luyện thi: " + topic.name);

  renderQuizQuestions();
  showSection("quiz");
}

// Nhãn hiển thị độ khó
function getDifficultyLabel(difficulty) {
  if (difficulty === "De") return '<span class="badge badge-easy">Dễ</span>';
  if (difficulty === "TrungBinh") return '<span class="badge badge-medium">Trung bình</span>';
  return '<span class="badge badge-hard">Khó</span>';
}

// Render danh sách câu hỏi trắc nghiệm để làm bài
function renderQuizQuestions() {
  const $container = $("#quiz-questions");
  $container.empty();

  currentQuestions.forEach((q, index) => {
    const options = ["A", "B", "C", "D"];
    let optionsHtml = "";

    options.forEach((opt) => {
      optionsHtml += `
        <label class="qm-option-label" id="label-${q.id}-${opt}">
          <input
            type="radio"
            name="question-${q.id}"
            value="${opt}"
            onchange="selectAnswer(${q.id}, '${opt}')"
          />
          <strong>${opt}.</strong> ${q[opt]}
        </label>
      `;
    });

    const cardHtml = `
      <div class="qm-question-card">
        <div class="qm-question-title">
          Câu ${index + 1}: ${q.content} ${getDifficultyLabel(q.difficulty)}
        </div>
        ${optionsHtml}
      </div>
    `;
    $container.append(cardHtml);
  });
}

// Lưu lại đáp án người dùng chọn + tô sáng đáp án đang chọn
function selectAnswer(questionId, answer) {
  userAnswers[questionId] = answer;

  // Bỏ highlight tất cả các đáp án của câu hỏi này rồi highlight lại đáp án vừa chọn
  ["A", "B", "C", "D"].forEach((opt) => {
    $(`#label-${questionId}-${opt}`).removeClass("selected");
  });
  $(`#label-${questionId}-${answer}`).addClass("selected");
}

/* -----------------------------------------------------
   5. NỘP BÀI & CHẤM ĐIỂM
----------------------------------------------------- */
function submitQuiz() {
  // Kiểm tra người dùng đã trả lời hết chưa (nhắc nhở nhưng vẫn cho nộp)
  const chuaTraLoi = currentQuestions.filter((q) => !userAnswers[q.id]);
  if (chuaTraLoi.length > 0) {
    const xacNhan = confirm(
      `Bạn còn ${chuaTraLoi.length} câu chưa trả lời. Bạn có chắc muốn nộp bài không?`
    );
    if (!xacNhan) return;
  }

  let soCauDung = 0;

  currentQuestions.forEach((q) => {
    if (userAnswers[q.id] === q.correct) {
      soCauDung++;
    }
  });

  const tongSoCau = currentQuestions.length;
  const soCauSai = tongSoCau - soCauDung;
  const diem = tongSoCau > 0 ? ((soCauDung / tongSoCau) * 10).toFixed(1) : 0;

  // Lưu kết quả vào lịch sử
  const topic = topics.find((t) => t.id === currentTopicId);
  results.push({
    id: results.length + 1,
    topicId: currentTopicId,
    topicName: topic.name,
    correct: soCauDung,
    total: tongSoCau,
    score: diem,
    date: new Date().toLocaleString("vi-VN"),
  });

  renderResultSummary(tongSoCau, soCauDung, soCauSai, diem);
  renderResultDetail();
  showSection("result");
}

// Hiển thị 4 chỉ số tổng quan: tổng câu, đúng, sai, điểm
function renderResultSummary(tong, dung, sai, diem) {
  $("#stat-total").text(tong);
  $("#stat-correct").text(dung);
  $("#stat-wrong").text(sai);
  $("#stat-score").text(diem);
}

// Hiển thị chi tiết từng câu: đáp án đúng và đáp án người dùng đã chọn
function renderResultDetail() {
  const $detail = $("#result-detail");
  $detail.empty();

  currentQuestions.forEach((q, index) => {
    const dapAnUser = userAnswers[q.id] || "Chưa chọn";
    const dung = dapAnUser === q.correct;

    let optionsHtml = "";
    ["A", "B", "C", "D"].forEach((opt) => {
      let cssClass = "qm-option-label";
      if (opt === q.correct) cssClass += " qm-option-correct";
      if (opt === dapAnUser && !dung) cssClass += " qm-option-wrong";

      optionsHtml += `<div class="${cssClass}"><strong>${opt}.</strong> ${q[opt]}</div>`;
    });

    const bieuTuong = dung
      ? '<i class="bi bi-check-circle-fill text-success"></i>'
      : '<i class="bi bi-x-circle-fill text-danger"></i>';

    const itemHtml = `
      <div class="qm-result-item">
        <div class="qm-question-title">${bieuTuong} Câu ${index + 1}: ${q.content}</div>
        ${optionsHtml}
        <p class="mt-2 mb-0 text-muted">
          Đáp án của bạn: <strong>${dapAnUser}</strong> &nbsp;|&nbsp; Đáp án đúng: <strong>${q.correct}</strong>
        </p>
      </div>
    `;
    $detail.append(itemHtml);
  });
}

// Làm lại bài (giữ nguyên chủ đề, xóa đáp án đã chọn)
function retakeQuiz() {
  userAnswers = {};
  renderQuizQuestions();
  showSection("quiz");
}

/* -----------------------------------------------------
   6. LỊCH SỬ KẾT QUẢ
----------------------------------------------------- */
function renderResultsHistory() {
  const $body = $("#results-history-body");
  $body.empty();

  if (results.length === 0) {
    $("#no-results-msg").removeClass("d-none");
    return;
  }
  $("#no-results-msg").addClass("d-none");

  results.forEach((r, index) => {
    $body.append(`
      <tr>
        <td>${index + 1}</td>
        <td>${r.topicName}</td>
        <td>${r.correct}</td>
        <td>${r.total}</td>
        <td><strong>${r.score}</strong></td>
        <td>${r.date}</td>
      </tr>
    `);
  });
}

/* -----------------------------------------------------
   7. PHÍA QUẢN TRỊ VIÊN: QUẢN LÝ CÂU HỎI (CRUD)
----------------------------------------------------- */

// Đổ dữ liệu chủ đề vào các thẻ <select> (form thêm/sửa + bộ lọc)
function populateTopicSelects() {
  const $selectForm = $("#q-topic");
  $selectForm.empty();

  if (topics.length === 0) {
    $selectForm.append(`<option value="">Chưa có chủ đề</option>`);
    return;
  }

  topics.forEach((t) => {
    $selectForm.append(`<option value="${t.id}">${t.name}</option>`);
  });
}

function populateAdminTopicFilter() {
  const $filter = $("#admin-filter-topic");
  const giaTriDangChon = $filter.val() || "all";

  $filter.empty();
  $filter.append(`<option value="all">Tất cả chủ đề</option>`);

  topics.forEach((t) => {
    $filter.append(`<option value="${t.id}">${t.name}</option>`);
  });

  const vanConTonTai =
    giaTriDangChon === "all" ||
    topics.some((t) => t.id === parseInt(giaTriDangChon));

  $filter.val(vanConTonTai ? giaTriDangChon : "all");
}

// Hiển thị bảng danh sách câu hỏi (có thể lọc theo chủ đề)
function renderAdminQuestions() {
  const $body = $("#admin-questions-body");
  $body.empty();

  const topicLoc = $("#admin-filter-topic").val() || "all";
  const danhSach =
    topicLoc === "all" ? questions : questions.filter((q) => q.topicId == topicLoc);

  danhSach.forEach((q) => {
    const topic = topics.find((t) => t.id === q.topicId);
    $body.append(`
      <tr>
        <td>${q.id}</td>
        <td>${topic ? topic.name : "N/A"}</td>
        <td>${q.content}</td>
        <td>${getDifficultyLabel(q.difficulty)}</td>
        <td>${q.correct}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="openEditQuestionForm(${q.id})">
            <i class="bi bi-pencil-square"></i> Sửa
          </button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteQuestion(${q.id})">
            <i class="bi bi-trash"></i> Xóa
          </button>
        </td>
      </tr>
    `);
  });
}

// Mở form (modal) để thêm câu hỏi mới
function openAddQuestionForm() {
  $("#questionModalTitle").text("Thêm câu hỏi mới");
  $("#question-form")[0].reset();
  $("#q-id").val("");
  populateTopicSelects();

  const modal = new bootstrap.Modal(document.getElementById("questionModal"));
  modal.show();
}

// Mở form (modal) để sửa câu hỏi đã có, đổ sẵn dữ liệu cũ
function openEditQuestionForm(id) {
  const q = questions.find((item) => item.id === id);
  if (!q) return;

  $("#questionModalTitle").text("Sửa câu hỏi");
  populateTopicSelects();

  $("#q-id").val(q.id);
  $("#q-topic").val(q.topicId);
  $("#q-content").val(q.content);
  $("#q-a").val(q.A);
  $("#q-b").val(q.B);
  $("#q-c").val(q.C);
  $("#q-d").val(q.D);
  $("#q-correct").val(q.correct);
  $("#q-difficulty").val(q.difficulty);

  const modal = new bootstrap.Modal(document.getElementById("questionModal"));
  modal.show();
}

// Lưu câu hỏi (thêm mới hoặc cập nhật câu hỏi đã sửa)
function saveQuestion() {
  const id = $("#q-id").val();
  const topicId = parseInt($("#q-topic").val());
  const content = $("#q-content").val().trim();
  const A = $("#q-a").val().trim();
  const B = $("#q-b").val().trim();
  const C = $("#q-c").val().trim();
  const D = $("#q-d").val().trim();
  const correct = $("#q-correct").val();
  const difficulty = $("#q-difficulty").val();

  // Kiểm tra dữ liệu bắt buộc
  if (!content || !A || !B || !C || !D) {
    alert("Vui lòng nhập đầy đủ nội dung câu hỏi và 4 đáp án!");
    return;
  }

  if (id) {
    // Cập nhật câu hỏi đã tồn tại
    const index = questions.findIndex((q) => q.id === parseInt(id));
    if (index !== -1) {
      questions[index] = { id: parseInt(id), topicId, content, A, B, C, D, correct, difficulty };
    }
  } else {
    // Thêm câu hỏi mới
    questions.push({
      id: nextQuestionId++,
      topicId,
      content,
      A,
      B,
      C,
      D,
      correct,
      difficulty,
    });
  }

  // Cập nhật lại giao diện ngay lập tức
renderAdminQuestions();
renderAdminTopics();
renderTopics();
populateTopicSelects();
populateAdminTopicFilter();

  // Đóng modal
  const modalEl = document.getElementById("questionModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();
}

// Xóa câu hỏi
function deleteQuestion(id) {
  const xacNhan = confirm("Bạn có chắc chắn muốn xóa câu hỏi này không?");
  if (!xacNhan) return;

  questions = questions.filter((q) => q.id !== id);
renderAdminQuestions();
renderAdminTopics();
renderTopics();
populateTopicSelects();
populateAdminTopicFilter();
}

/* -----------------------------------------------------
   8. PHÍA QUẢN TRỊ VIÊN: QUẢN LÝ CHỦ ĐỀ (CRUD)
----------------------------------------------------- */

// Hiển thị danh sách chủ đề trong tab quản lý chủ đề
function renderAdminTopics() {
  const $body = $("#admin-topics-body");
  $body.empty();

  if (topics.length === 0) {
    $body.append(`
      <tr>
        <td colspan="5" class="text-center text-muted">
          Chưa có chủ đề nào.
        </td>
      </tr>
    `);
    return;
  }

  topics.forEach((topic) => {
    const soCauHoi = questions.filter((q) => q.topicId === topic.id).length;

    $body.append(`
      <tr>
        <td>${topic.id}</td>
        <td><strong>${topic.name}</strong></td>
        <td>${topic.description}</td>
        <td>
          <span class="badge bg-primary">${soCauHoi} câu hỏi</span>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="openEditTopicForm(${topic.id})">
            <i class="bi bi-pencil-square"></i> Sửa
          </button>

          <button class="btn btn-sm btn-outline-danger" onclick="deleteTopic(${topic.id})">
            <i class="bi bi-trash"></i> Xóa
          </button>
        </td>
      </tr>
    `);
  });
}

// Mở modal thêm chủ đề
function openAddTopicForm() {
  $("#topicModalTitle").text("Thêm chủ đề mới");
  $("#topic-form")[0].reset();
  $("#topic-id").val("");

  const modal = new bootstrap.Modal(document.getElementById("topicModal"));
  modal.show();
}

// Mở modal sửa chủ đề
function openEditTopicForm(id) {
  const topic = topics.find((t) => t.id === id);
  if (!topic) return;

  $("#topicModalTitle").text("Sửa chủ đề");
  $("#topic-id").val(topic.id);
  $("#topic-name").val(topic.name);
  $("#topic-description").val(topic.description);

  const modal = new bootstrap.Modal(document.getElementById("topicModal"));
  modal.show();
}

// Lưu chủ đề mới hoặc cập nhật chủ đề cũ
function saveTopic() {
  const id = $("#topic-id").val();
  const name = $("#topic-name").val().trim();
  const description = $("#topic-description").val().trim();

  if (!name || !description) {
    alert("Vui lòng nhập đầy đủ tên chủ đề và mô tả!");
    return;
  }

  if (id) {
    // Sửa chủ đề cũ
    const index = topics.findIndex((t) => t.id === parseInt(id));

    if (index !== -1) {
      topics[index] = {
        id: parseInt(id),
        name,
        description,
      };
    }
  } else {
    // Thêm chủ đề mới, thêm bao nhiêu cũng được
    topics.push({
      id: nextTopicId++,
      name,
      description,
    });
  }

  refreshAfterTopicChange();

  const modalEl = document.getElementById("topicModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();
}

// Xóa chủ đề
function deleteTopic(id) {
  const topic = topics.find((t) => t.id === id);
  if (!topic) return;

  const soCauHoi = questions.filter((q) => q.topicId === id).length;

  let message = `Bạn có chắc muốn xóa chủ đề "${topic.name}" không?`;

  if (soCauHoi > 0) {
    message =
      "Chủ đề này đang có câu hỏi. Nếu xóa chủ đề, các câu hỏi thuộc chủ đề này cũng sẽ bị xóa. Bạn có chắc không?";
  }

  const xacNhan = confirm(message);
  if (!xacNhan) return;

  // Xóa chủ đề
  topics = topics.filter((t) => t.id !== id);

  // Xóa luôn các câu hỏi thuộc chủ đề đó
  questions = questions.filter((q) => q.topicId !== id);

  // Nếu đang làm bài thuộc chủ đề bị xóa thì reset bài làm
  if (currentTopicId === id) {
    currentTopicId = null;
    currentQuestions = [];
    userAnswers = {};
  }

  refreshAfterTopicChange();
}

// Cập nhật lại toàn bộ giao diện sau khi thêm/sửa/xóa chủ đề
function refreshAfterTopicChange() {
  renderTopics();
  renderAdminTopics();
  renderAdminQuestions();
  populateTopicSelects();
  populateAdminTopicFilter();
}

/* -----------------------------------------------------
   8. (TÙY CHỌN) KẾT NỐI MOCKAPI
   Bỏ comment các hàm bên dưới và gọi chúng trong $(document).ready()
   nếu bạn muốn lấy dữ liệu thật từ MockAPI thay vì dữ liệu mẫu.
----------------------------------------------------- */
/*
async function fetchTopicsFromAPI() {
  try {
    const res = await fetch(`${MOCKAPI_BASE_URL}/topics`);
    topics = await res.json();
    renderTopics();
  } catch (error) {
    console.error("Lỗi khi lấy danh sách chủ đề:", error);
  }
}

async function fetchQuestionsFromAPI() {
  try {
    const res = await fetch(`${MOCKAPI_BASE_URL}/questions`);
    questions = await res.json();
  } catch (error) {
    console.error("Lỗi khi lấy danh sách câu hỏi:", error);
  }
}
*/

/* -----------------------------------------------------
   9. KHỞI TẠO KHI TRANG ĐƯỢC TẢI
----------------------------------------------------- */
$(document).ready(function () {
  populateTopicSelects();
  populateAdminTopicFilter();
  renderAdminTopics();
  showSection("home");

  // Nếu dùng MockAPI, gọi các hàm sau thay vì dùng dữ liệu mẫu:
  // fetchTopicsFromAPI();
  // fetchQuestionsFromAPI();
});
