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
        let nameDOM = document.querySelector('input[name=name]')
        let emailDOM = document.querySelector('input[name=email]')
        let telDOM = document.querySelector('textarea[name=tel]')
        let usernameDOM = document.querySelector('input[name=username]')
        let passwordDOM = document.querySelector('input[name=password]')
        nameDOM.value = user.name
        emailDOM.value = user.email
        telDOM.value = user.tel
        usernameDOM.value = user.username
        passwordDOM.value = user.password

        }catch (error) {
            console.log('error',error)
        }
    }
}

const validateData = (userData) => {
    let errors = []
  
    if (!userData.name) {
        errors.push('กรุณากรอกชื่อ-นามสกุล')
    }
    if (!userData.email) {
        errors.push('กรุณากรอกอีเมล')
    }
    if (!userData.tel) {
        errors.push('กรุณากรอกเบอร์โทร')
    }
    if (!userData.username) {
        errors.push('กรุณากรอกชื่อผู้ใช้')
    }
    if (!userData.password) {
        errors.push('กรุณากรอกรหัสผ่าน')
    }
    return errors
  }
function validatePhoneNumber(input) {
    // ลบตัวอักษรที่ไม่ใช่ตัวเลขออก
    input.value = input.value.replace(/[^0-9]/g, '');
}
function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex'
}
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none'
}
const submitData = async () => {
    let nameDOM = document.querySelector('input[name=name]')
    let emailDOM = document.querySelector('input[name=email]')
    let telDOM = document.querySelector('input[name=tel]')
    let usernameDOM = document.querySelector('input[name=username]')
    let passwordDOM = document.querySelector('input[name=password]')
    let messageDOM = document.getElementById('message');

    try {
    let userData = {
        name: nameDOM.value,
        email: emailDOM.value,
        tel: telDOM.value,
        username: usernameDOM.value,
        password: passwordDOM.value
    }
    console.log('submitData', userData);

    let message = 'สมัครสมาชิกเรียบร้อย'
    if (mode == 'CREATE') {
        const response = await axios.post(`${BASE_URL}/resuser`, userData);
        console.log('response:', response.data);
    }else {
        const response = await axios.put(`${BASE_URL}/resuser/${selectedId}`, userData);
        message = 'แก้ไขข้อมูลเรียบร้อย'
        console.log('response:', response.data);
    }
        messageDOM.innerText = message
        messageDOM.className = 'message success';

        // เปลี่ยนหน้าไปยัง login.html หลังจาก 2 วินาที
        setTimeout(() => {
            window.location.href = 'login.html';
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
        htmlData += '<ul>'
        for (let i = 0; i < error.errors.length; i++) {
            htmlData += `<li> ${error.errors[i]} </li>`;
        }
        htmlData += '</ul>'
        htmlData += '</div>'

        messageDOM.innerHTML = htmlData
        messageDOM.className = 'message danger';    
    }
}