const form = document.querySelector("#student-form");
// Thêm môn học mới
const addSubject = document.querySelector(".add-subject");
addSubject.addEventListener("click", function () {
    const newSubject = prompt("Nhập vào môn học mới:");
    if (newSubject) {
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = newSubject;
        checkbox.name = "subject";
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(" " + newSubject + " "));
        addSubject.parentNode.insertBefore(label, addSubject);
    }
});

const addClass = document.querySelector(".add-class");
addClass.addEventListener("click", function () {
    const newClass = prompt("Nhập tên lớp mới:");
    if (newClass) {
        const option = document.createElement("option");
        option.value = newClass;
        option.textContent = newClass;
        document.getElementById("class").appendChild(option);
    }
});
const tbody = document.querySelector("table tbody");
const submitBtn = document.querySelector("#submit-btn");
function DateFormat(dateVN) {
    const [day, month, year] = dateVN.split("/");
    return `${year}-${month}-${day}`;
}
let editingRow = null; // Biến tạm nhớ dòng đang sửa
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const className = document.getElementById("class").value;
    const dob = document.getElementById("dob").value;
    const gender = document.querySelector("input[name=gender]:checked")?.value || "";
    const subjects = [];
    document.querySelectorAll("input[name=subject]:checked").forEach(sub => subjects.push(sub.value));

    if (editingRow) {
        editingRow.children[0].textContent = name;
        editingRow.children[1].textContent = className;
        editingRow.children[2].textContent = dob;
        editingRow.children[3].textContent = gender;
        editingRow.children[4].textContent = subjects.join(", ");
        editingRow = null;
        submitBtn.textContent = "Thêm sinh viên";
        form.reset();
        return;
    }
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${name}</td>
        <td>${className}</td>
        <td>${dob}</td>
        <td>${gender}</td>
        <td>${subjects.join(", ")}</td>
        <td>
            <button type="button" class="btn small edit">Sửa</button>
            <button type="button" class="btn small danger delete">Xóa</button>
        </td>
    `;
    tbody.appendChild(tr);
    form.reset();
});

tbody.addEventListener("click", function (e) {
    const row = e.target.closest("tr");

    if (e.target.classList.contains("delete")) {
        row.remove();
        return;
    }

    // nút sửa
    if (e.target.classList.contains("edit")) {
        editingRow = row;

        document.getElementById("name").value = row.children[0].textContent;
        document.getElementById("class").value = row.children[1].textContent;
        document.getElementById("dob").value = DateFormat(row.children[2].textContent.trim());
        const genderValue = row.children[3].textContent;
        document.querySelectorAll("input[name=gender]").forEach(g => {
            g.checked = g.value === genderValue;
        });
        const subjects = row.children[4].textContent.split(",").map(s => s.trim());
        document.querySelectorAll("input[name=subject]").forEach(sub => {
            sub.checked = subjects.includes(sub.value);
        });

        submitBtn.textContent = "Cập nhật sinh viên";
    }
});
