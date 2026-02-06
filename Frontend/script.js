let attendanceMarked = false;

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (attendanceMarked) {
        alert("⚠️ Attendance already marked");
        return;
    }

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("❌ Please fill all fields");
        return;
    }

    const now = new Date();
    const h = now.getHours();   // 24-hour format
    const m = now.getMinutes();

    // ✅ 1:00 PM – 2:15 PM
    if (h === 14 && m <= 60) {
        attendanceMarked = true;
        alert("✅ PM Attendance marked successfully!");
        window.location.href = "test.html"; // optional redirect
    } else {
        alert("❌ Login allowed only between 2:00 PM and 2:15 PM");
    }
});
