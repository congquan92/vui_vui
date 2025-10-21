function showLogin(){
     document.getElementById('login-form').style.display ='block'
     document.getElementById('overlay').style.display ='block'
}
function closeLogin(){
     document.getElementById('login-form').style.display ='none'
     document.getElementById('overlay').style.display ='none'
}
// ktr tt dang nhap
function checkLogin(){
    const correctUsername = "admin";
    const correctPassword = "12345";
    const username = document.getElementById('user-name').value;
    const password = document.getElementById('passw').value;
    const errorDiv = document.getElementById('error');

    if(username ===correctUsername && password===correctPassword){
        document.getElementById('login-succes').style.display = 'block';
        closeLogin()
        errorDiv.innerHTML ='' // xoa thong bao loi
        return false;
    }else{
        errorDiv.innerHTML = 'sai ten dang nhap hoac mat khau'
        return false
    }
}

function checkLogin2(){
    const username = document.getElementById('user-name').value;
    const password = document.getElementById('passw').value;

    if (username === 'admin' && password === 'admin') {
        window.location.href = 'newpage.html'; // Chuyển hướng sang trang mới
        return false; // Ngăn chặn form gửi đi
    } else {
        document.getElementById('error').innerText = 'Sai tên đăng nhập hoặc mật khẩu';
        return false;
    }
}