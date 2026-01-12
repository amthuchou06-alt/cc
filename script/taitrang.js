function login() {
	var username = document.getElementById('username').value;
	var password = document.getElementById('password').value;
	
	if (username === '' || password === '') {
		alert('Vui lòng nhập thông tin đầy đủ');
	} else if (username === 'admin' && password === '123456') {
		alert('Đăng nhập thành công');
		document.getElementById('xuat').innerHTML = "Mã người dùng: " + username + "Mật khẩu: " + password;
	} else {
		alert('Thông tin đăng nhập không chính xác'); 
	}
}

function resetform() {
	document.getElementById("username").value = "";
	document.getElementById("password").value = "";
}