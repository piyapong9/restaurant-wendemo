const BASE_URL = 'http://localhost:8000'
let mode = 'CREATE' // default mode
let selectedId = ''

window.onload = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id')
    console.log(id)
    if (id) {
        mode = 'EDIT'
        selectedId = id

        // 1. ดึงข้อมูล user ที่ต้องการ edit
        try{
            const response = await axios.get(`${BASE_URL}/resuser/${id}`)
            const user = response.data

        // 2. เราจะนำช้อมูลของ user ที่ดึงมา ใส่ใน input ที่เรามี
        let usernameDOM = document.querySelector('input[name=username]')
        let passwordDOM = document.querySelector('input[name=password]')
        usernameDOM.value = user.username
        passwordDOM.value = user.password

        }catch (error) {
            console.log('error',error)
        }
    }
}

const validateData = (userData) => {
    let errors = []
    if (!userData.username) {
        errors.push('กรุณากรอกชื่อผู้ใช้')
    }
    if (!userData.password) {
        errors.push('กรุณากรอกรหัสผ่าน')
    }
    return errors
  }

function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex'
}
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none'
}
  
const loginData = async () => {
    let usernameDOM = document.querySelector('input[name=username]')
    let passwordDOM = document.querySelector('input[name=password]')
    let messageDOM = document.getElementById('message');

    try {
    let userData = {
        username: usernameDOM.value,
        password: passwordDOM.value
    }
    console.log('loginData', userData);

    // ตรวจสอบข้อมูล
    if (!userData.username || !userData.password) {
        messageDOM.innerText = 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน';
        messageDOM.className = 'message danger';
        return;
    }

    // ส่งข้อมูลไปยัง API /login
    const response = await axios.post('http://localhost:8000/login', userData);
    console.log('response:', response.data);

    // แสดงข้อความสำเร็จ
    messageDOM.innerText = 'เข้าสู่ระบบสำเร็จ!';
    messageDOM.className = 'message success';

    // เปลี่ยนหน้าไปยัง restaurant.html หลังจาก 2 วินาที
    setTimeout(() => {
        window.location.href = 'restaurant.html';
    }, 2000);
    
    }catch (error) {
        console.log('error message', error.message);
        console.log('error', error.errors);

        if (error.response) {
            console.log('error:', error.response.data.message)
            error.message = error.response.data.message
            error.errors = error.response.data.errors
        }
        let htmlData = '<div>'
            htmlData += `<div> ${error.message} </div>`;
            // ตรวจสอบว่า error.errors มีค่าหรือไม่ก่อนวนลูป
        if (error.errors && error.errors.length > 0) {
            htmlData += '<ul>'
            for (let i = 0; i < error.errors.length; i++) {
                htmlData += `<li> ${error.errors[i]} </li>`;
            }
            htmlData += '</ul>'
        }
        htmlData += '</div>'

        messageDOM.innerHTML = htmlData
        messageDOM.className = 'message danger';    
    }
}