document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirmPassword').value;
    let error = document.getElementById('error');
    error.textContent = '';

    if (!email || !password || !confirmPassword){
        error.textContent = "Thông tin chưa đầy đủ";
        return;
    }
    if (password !== confirmPassword) {
        error.textContent = "Mật khẩu không khớp";
        return;
    }
    let users = JSON.parse(localStorage.getItem('taikhoan')) || [];
    let check = users.some(user => user.email === email);

    if (check) {
        error.textContent = "Email đã tồn tại";
        return;
    }
    let newUser = { email, password };
    users.push(newUser);
    localStorage.setItem('taikhoan', JSON.stringify(users));

    alert("Đăng ký thành công");
    document.getElementById('registerForm').reset();
});
