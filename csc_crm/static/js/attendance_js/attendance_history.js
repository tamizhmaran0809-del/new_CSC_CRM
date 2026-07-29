function validateFormat() {

    const format = document.getElementById("format");
    const error = document.getElementById("error-msg");

    if (!format.value) {

        error.innerText =
            "Please select a format (Excel or PDF)";
        error.style.color = "red";

        return false;
    }

    error.innerText = "";

<<<<<<< HEAD
=======
    // Make sure the latest checkbox selection is on the form right
    // before it submits (covers rows hidden by client-side filters too).
    syncSelectedIds();

>>>>>>> ad37152 (Your new commit message)
    setTimeout(() => {
        format.value = "";
    }, 100);

    return true;
}


<<<<<<< HEAD
=======
/* ============ SELECTED ROWS -> DOWNLOAD FORM ============ */

function syncSelectedIds() {

    const selectedIdsInput = document.getElementById("selectedIdsInput");
    const label = document.getElementById("selectedCountLabel");

    if (!selectedIdsInput) return;

    // Only rows that are checked AND currently visible (not filtered out)
    // count as "selected" for the download.
    const checkedBoxes = Array.from(
        document.querySelectorAll(".row-check:checked")
    ).filter(cb => cb.closest(".attendance-row").style.display !== "none");

    const ids = checkedBoxes.map(cb => cb.value);

    selectedIdsInput.value = ids.join(",");

    if (label) {
        label.innerText = ids.length
            ? `${ids.length} row${ids.length > 1 ? "s" : ""} selected`
            : "";
    }
}

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".row-check").forEach(cb => {
        cb.addEventListener("change", syncSelectedIds);
    });

    const selectAll = document.getElementById("selectAll");

    if (selectAll) {
        selectAll.addEventListener("change", syncSelectedIds);
    }

});


/* ============ STUDENT SUMMARY MODAL ============ */

function openStudentSummary(studentId) {

    const modal = document.getElementById("attendanceModal");

    fetch(`/api/student-attendance-summary/${studentId}/`)
        .then(res => res.json())
        .then(data => {

            document.getElementById("studentName").innerText =
                data.student_name;

            const photo = document.getElementById("studentPhoto");
            const avatar = document.getElementById("studentAvatar");

            if (data.photo_url) {

                photo.src = data.photo_url;
                photo.style.display = "block";

                avatar.style.display = "none";
            }
            else {

                photo.style.display = "none";
                avatar.style.display = "flex";

                const names = data.student_name.trim().split(" ");

                let initials = "";

                if (names.length >= 2) {
                    initials = names[0][0] + names[names.length - 1][0];
                }
                else {
                    initials = names[0][0];
                }

                avatar.innerText = initials.toUpperCase();
            }

            document.getElementById("studentInfo").innerText =
                data.course + " • " + data.batch + "(" + data.timing + ")";

            document.getElementById("presentCount").innerText =
                data.present;

            document.getElementById("absentCount").innerText =
                data.absent;

            document.getElementById("lateCount").innerText =
                data.late;

            document.getElementById("attendancePercent").innerText =
                data.percentage;

            let timeline = document.getElementById("timeline");
            timeline.innerHTML = "";

            data.timeline.forEach(item => {

                timeline.innerHTML += `
                <div class="timeline-item">
                    <strong>${item.date}</strong> -
                    ${item.status}
                </div>
            `;
            });

            modal.style.display = "flex";

        })
        .catch(err => {
            console.error(err);
            alert("Error loading attendance data");
        });
}
>>>>>>> ad37152 (Your new commit message)

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("attendanceModal");
    const closeBtn = document.getElementById("closeModal");

    closeBtn.onclick = function () {
        modal.style.display = "none";
    }

<<<<<<< HEAD
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    document.querySelectorAll(".student-detail-btn").forEach(btn => {

        btn.addEventListener("click", function (e) {
            console.log("CLICK WORKING");
=======
    window.addEventListener("click", function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    // Name link still opens the summary modal
    document.querySelectorAll(".student-detail-btn").forEach(btn => {

        btn.addEventListener("click", function (e) {
>>>>>>> ad37152 (Your new commit message)

            e.preventDefault();

            let studentId = this.dataset.id;
<<<<<<< HEAD
            console.log("Student ID =", studentId);

            fetch(`/api/student-attendance-summary/${studentId}/`)
                .then(res => res.json())
                .then(data => {

                    document.getElementById("studentName").innerText =
                        data.student_name;

                    const photo = document.getElementById("studentPhoto");
                    const avatar = document.getElementById("studentAvatar");

                    if (data.photo_url) {

                        photo.src = data.photo_url;
                        photo.style.display = "block";

                        avatar.style.display = "none";
                    }
                    else {

                        photo.style.display = "none";
                        avatar.style.display = "flex";

                        const names = data.student_name.trim().split(" ");

                        let initials = "";

                        if (names.length >= 2) {
                            initials = names[0][0] + names[names.length - 1][0];
                        }
                        else {
                            initials = names[0][0];
                        }

                        avatar.innerText = initials.toUpperCase();
                    }

                    document.getElementById("studentInfo").innerText =
                        data.course + " • " + data.batch + "(" + data.timing + ")";

                    document.getElementById("presentCount").innerText =
                        data.present;

                    document.getElementById("absentCount").innerText =
                        data.absent;

                    document.getElementById("lateCount").innerText =
                        data.late;

                    document.getElementById("attendancePercent").innerText =
                        data.percentage;

                    let timeline = document.getElementById("timeline");
                    timeline.innerHTML = "";

                    data.timeline.forEach(item => {

                        timeline.innerHTML += `
                        <div class="timeline-item">
                            <strong>${item.date}</strong> -
                            ${item.status}
                        </div>
                    `;
                    });

                    modal.style.display = "flex";

                })
                .catch(err => {
                    console.error(err);
                    alert("Error loading attendance data");
                });
=======

            openStudentSummary(studentId);
>>>>>>> ad37152 (Your new commit message)

        });

    });

});

<<<<<<< HEAD
=======

/* ============ ROW 3-DOT ACTION MENU ============ */

document.addEventListener("DOMContentLoaded", function () {

    // Toggle a row's dropdown, closing any other open ones first
    document.querySelectorAll(".row-menu-btn").forEach(btn => {

        btn.addEventListener("click", function (e) {

            e.preventDefault();
            e.stopPropagation();

            const menu = this.closest(".row-menu");
            const wasOpen = menu.classList.contains("open");

            document.querySelectorAll(".row-menu.open").forEach(m => {
                m.classList.remove("open");
            });

            if (!wasOpen) {
                menu.classList.add("open");
            }

        });

    });

    // "View" -> reuse the student summary modal
    document.querySelectorAll(".row-view-btn").forEach(btn => {

        

    });

    // "Edit" -> hook up to your edit route/modal here
    document.querySelectorAll(".row-edit-btn").forEach(btn => {

        
    });

    // Close any open dropdown when clicking outside of it
    document.addEventListener("click", function () {
        document.querySelectorAll(".row-menu.open").forEach(m => {
            m.classList.remove("open");
        });
    });

});


/* ============ AVATAR COLORS ============ */

>>>>>>> ad37152 (Your new commit message)
function getAvatarColor(index) {

    const colors = [
        '#2563eb',
        '#16a34a',
        '#dc2626',
        '#9333ea',
        '#ea580c',
        '#0891b2',
        '#ca8a04',
        '#be123c'
    ];

    return colors[index % colors.length];
}

function applyAvatarColors() {

    document.querySelectorAll('.student-avatar').forEach((el, index) => {
        el.style.backgroundColor = getAvatarColor(index);
    });

}

document.addEventListener("DOMContentLoaded", function () {
<<<<<<< HEAD

    applyAvatarColors();


});

=======
    applyAvatarColors();
});


/* ============ DATE FIELDS ============ */

>>>>>>> ad37152 (Your new commit message)
document.addEventListener("DOMContentLoaded", function () {

    const today = new Date().toISOString().split('T')[0];

    document.querySelectorAll('input[type="date"], input[type="time"]')
        .forEach(input => {

<<<<<<< HEAD
            // Open picker
            input.addEventListener("click", function () {

                if (this.showPicker) {
                    this.showPicker();
                }

=======
            input.addEventListener("click", function () {
                if (this.showPicker) {
                    this.showPicker();
                }
>>>>>>> ad37152 (Your new commit message)
            });

        });

    const fromDate = document.querySelector('input[name="from_date"]');
    const toDate = document.querySelector('input[name="to_date"]');
    const error = document.getElementById("date-error");

<<<<<<< HEAD
    // Prevent future date selection
=======
>>>>>>> ad37152 (Your new commit message)
    fromDate.max = today;
    toDate.max = today;

    function validateDate() {

        if (
            (fromDate.value && fromDate.value > today) ||
            (toDate.value && toDate.value > today)
        ) {
<<<<<<< HEAD

            error.innerText = "Future dates are not allowed";

        } else {

            error.innerText = "";

=======
            if (error) error.innerText = "Future dates are not allowed";
        } else {
            if (error) error.innerText = "";
>>>>>>> ad37152 (Your new commit message)
        }

    }

    fromDate.addEventListener("input", validateDate);
    toDate.addEventListener("input", validateDate);

    fromDate.addEventListener("change", validateDate);
    toDate.addEventListener("change", validateDate);

});

<<<<<<< HEAD
// RESET
document.getElementById("resetBtn").addEventListener("click", function () {

    // Clear inputs
=======

/* ============ RESET ============ */

document.getElementById("resetBtn").addEventListener("click", function () {

>>>>>>> ad37152 (Your new commit message)
    document.querySelectorAll("#filterForm input").forEach(input => {
        input.value = "";
    });

<<<<<<< HEAD
    // Reset selects
=======
>>>>>>> ad37152 (Your new commit message)
    document.querySelectorAll("#filterForm select").forEach(select => {
        select.selectedIndex = 0;
    });

<<<<<<< HEAD
    // Clear error
    document.getElementById("search-error").innerText = "";

    // Clear hidden download inputs
=======
    document.getElementById("search-error").innerText = "";

>>>>>>> ad37152 (Your new commit message)
    document.querySelectorAll('.download-form input[type="hidden"]')
        .forEach(input => {
            input.value = "";
        });

<<<<<<< HEAD
    // Show all rows again
=======
>>>>>>> ad37152 (Your new commit message)
    document.querySelectorAll(".attendance-row")
        .forEach(row => {
            row.style.display = "";
        });

<<<<<<< HEAD
});

=======
    document.querySelectorAll(".row-check").forEach(cb => {
        cb.checked = false;
    });

    if (selectAllCheckbox()) selectAllCheckbox().checked = false;

    syncSelectedIds();

});

function selectAllCheckbox() {
    return document.getElementById("selectAll");
}


/* ============ CLIENT-SIDE FILTERS ============ */
>>>>>>> ad37152 (Your new commit message)

function applyFilters() {

    const search =
<<<<<<< HEAD
        document.querySelector(
            'input[name="search"]'
        ).value.toLowerCase();

    const fromDate =
        document.querySelector(
            'input[name="from_date"]'
        ).value;

    const toDate =
        document.querySelector(
            'input[name="to_date"]'
        ).value;

    const status =
        document.querySelector(
            'select[name="status"]'
        ).value.toLowerCase();

    const batch =
        document.querySelector(
            'select[name="batch"]'
        ).value;

    const course =
        document.querySelector(
            'select[name="course_name"]'
        ).value.toLowerCase();

    // 👇 INGA PASTE PANNU
=======
        document.querySelector('input[name="search"]').value.toLowerCase();

    const fromDate =
        document.querySelector('input[name="from_date"]').value;

    const toDate =
        document.querySelector('input[name="to_date"]').value;

    const status =
        document.querySelector('select[name="status"]').value.toLowerCase();

    const batch =
        document.querySelector('select[name="batch"]').value;

    const course =
        document.querySelector('select[name="course_name"]').value.toLowerCase();
>>>>>>> ad37152 (Your new commit message)

    document.querySelector('.download-form input[name="search"]').value =
        document.querySelector('input[name="search"]').value;

    document.querySelector('.download-form input[name="from_date"]').value =
        document.querySelector('input[name="from_date"]').value;

    document.querySelector('.download-form input[name="to_date"]').value =
        document.querySelector('input[name="to_date"]').value;

    document.querySelector('.download-form input[name="status"]').value =
        document.querySelector('select[name="status"]').value;

    document.querySelector('.download-form input[name="batch"]').value =
        document.querySelector('select[name="batch"]').value;

    document.querySelector('.download-form input[name="course_name"]').value =
        document.querySelector('select[name="course_name"]').value;

<<<<<<< HEAD

=======
>>>>>>> ad37152 (Your new commit message)
    document
        .querySelectorAll(".attendance-row")
        .forEach(row => {

            const rowDate = row.dataset.date;

            const show =

                (search === "" ||
                    row.dataset.name.includes(search) ||
                    row.dataset.id.includes(search))

                &&

                (status === "" ||
                    row.dataset.status === status)

                &&

                (batch === "" ||
                    row.dataset.batch === batch)

                &&

                (course === "" ||
                    row.dataset.course === course)

                &&

                (fromDate === "" ||
                    rowDate >= fromDate)

                &&

                (toDate === "" ||
                    rowDate <= toDate);

            row.style.display =
                show ? "" : "none";

        });
<<<<<<< HEAD
=======

    syncSelectedIds();
>>>>>>> ad37152 (Your new commit message)
}

document.addEventListener(
    "DOMContentLoaded",
    function () {

        document
<<<<<<< HEAD
            .querySelectorAll(
                '#filterForm input, #filterForm select'
            )
            .forEach(el => {

                el.addEventListener(
                    "keyup",
                    applyFilters
                );

                el.addEventListener(
                    "change",
                    applyFilters
                );
=======
            .querySelectorAll('#filterForm input, #filterForm select')
            .forEach(el => {

                el.addEventListener("keyup", applyFilters);
                el.addEventListener("change", applyFilters);
>>>>>>> ad37152 (Your new commit message)

            });

    }
);
<<<<<<< HEAD
=======


/* ============ SELECT ALL CHECKBOX ============ */

document.addEventListener("DOMContentLoaded", function () {

    const selectAll = document.getElementById("selectAll");
    const countLabel = document.getElementById("selectedCountLabel");
    const selectedIdsInput = document.getElementById("selectedIdsInput");

    // Show 0 by default when the page loads
    updateSelectedCount();

    function updateSelectedCount() {

        const checkedBoxes = document.querySelectorAll(".row-check:checked");
        const checkedCount = checkedBoxes.length;

        if (countLabel) {
            countLabel.innerText = `${checkedCount} rows selected`;
        }

        if (selectedIdsInput) {
            const ids = Array.from(checkedBoxes).map(cb => cb.value);
            selectedIdsInput.value = ids.join(",");
        }

        // Keep "select all" in sync: checked only when every row is checked
        if (selectAll) {

            const totalCount = document.querySelectorAll(".row-check").length;

            selectAll.checked = totalCount > 0 && checkedCount === totalCount;

        }

    }

    // "Select all" checkbox toggles every row checkbox
    if (selectAll) {

        selectAll.addEventListener("change", function () {

            document.querySelectorAll(".row-check").forEach(cb => {
                cb.checked = selectAll.checked;
            });

            updateSelectedCount();

        });

    }

<<<<<<< HEAD
});
>>>>>>> ad37152 (Your new commit message)
=======
    // Each row checkbox updates the count when clicked individually
    document.querySelectorAll(".row-check").forEach(cb => {

        cb.addEventListener("change", updateSelectedCount);

    });

});
>>>>>>> 0be01d7 (Complete blog page UI)
