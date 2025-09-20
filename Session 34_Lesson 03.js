document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let error = document.getElementById('error');
    error.textContent = '';
    let users = JSON.parse(localStorage.getItem('taikhoan')) || [];
    let user = users.find(user => user.email === email && user.password === password);

    if (!email || !password) {
        error.textContent = "Thông tin chưa đầy đủ";
        return;
    }
    if (!user) {
        error.textContent = "Email hoặc mật khẩu không đúng";
        return;
    }
    alert("Đăng nhập thành công");
});