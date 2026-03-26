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
            const response = await axios.get(`${BASE_URL}/bookings/${id}`)
            const book_user = response.data

            // ใส่ข้อมูลที่ดึงมาใน input
            let nameDOM = document.querySelector('input[name=name]')
            let telDOM = document.querySelector('input[name=tel]')
            let dateDOM = document.querySelector('input[name=date]')
            let tbDOM = document.querySelector('select[name=tb]')
            let timeDOM = document.querySelector('input[name=time]')
            let peopleDOM = document.querySelector('input[type="number"]')
            nameDOM.value = book_user.name
            telDOM.value = book_user.tel
            tbDOM.value = book_user.tb
            dateDOM.value = book_user.date
            timeDOM.value = book_user.time
            peopleDOM.value = book_user.people

        } catch (error) {
            console.log('error', error);
        }
    }
};

const validateData = (bookingData) => {
    let errors = [];

    if (!bookingData.name) {
        errors.push('กรุณากรอกชื่อ-นามสกุล');
    }
    if (!bookingData.tel) {
        errors.push('กรุณากรอกเบอร์โทร');
    }
    if (!bookingData.tb) {
        errors.push('กรุณาเลือกโต๊ะ');
    }
    if (!bookingData.date) {
        errors.push('กรุณาเลือกวันที่');
    }
    if (!bookingData.time) {
        errors.push('กรุณาเลือกเวลา');
    }
    if (!bookingData.people || bookingData.people <= 0) {
        errors.push('กรุณาระบุจำนวนคนที่ถูกต้อง');
    }

    return errors;
};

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

const bookData = async () => {
    let nameDOM = document.querySelector('input[name=name]')
    let telDOM = document.querySelector('input[name=tel]')
    let tbDOM = document.querySelector('select[name=tb]')
    let dateDOM = document.querySelector('input[name=date]')
    let timeDOM = document.querySelector('select[name=time]')
    let peopleDOM = document.querySelector('input[type="number"]')
    let messageDOM = document.getElementById('message');

    try {
        const bookingData = {
            name: nameDOM.value,
            tel: telDOM.value,
            tb: parseInt(tbDOM.value), // แปลงค่าเป็นตัวเลข
            date: dateDOM.value,
            time: timeDOM.value,
            people: peopleDOM.value,
        };

        console.log('bookData', bookingData);

        // ตรวจสอบข้อมูล
        const errors = validateData(bookingData);
        if (errors.length > 0) {
            throw {
                message: 'กรุณากรอกข้อมูลให้ครบถ้วน',
                errors: errors,
            };
        }

        let message = 'จองเรียบร้อย';
        if (mode === 'CREATE') {
            const response = await axios.post(`${BASE_URL}/bookings`, bookingData);
            console.log('response:', response.data);
        } else {
            const response = await axios.put(`${BASE_URL}/bookings/${selectedId}`, bookingData);
            message = 'แก้ไขข้อมูลการจองเรียบร้อย';
            console.log('response:', response.data);
        }

        messageDOM.innerText = message
        messageDOM.className = 'message success';

        // ซ่อนข้อความหลังจาก 5 วินาที
        setTimeout(() => {
            messageDOM.className = 'message'; // ซ่อนข้อความโดยเปลี่ยน class
            messageDOM.innerText = ''; // ลบข้อความ
        }, 5000); // 5 วินาที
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