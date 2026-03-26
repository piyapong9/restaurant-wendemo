const BASE_URL = 'http://localhost:8000'

window.onload = async () => {
    await loadData()
}
function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex'
}
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none'
}

const loadData = async () => {
    console.log('userbook page loaded')
    // 1. Load userbookings ทั้งหมดจาก API
    const response = await axios.get(`${BASE_URL}/bookings`)

    console.log(response.data)

    const userbookDOM = document.getElementById('bookings')
    // 2. นำ userbookings ทั้งหมดโหลดกลับเข้าไปใน HTML ในรูปแบบตาราง

    let htmlData = `
    <div style="display: flex; justify-content: center;">
        <table border="1" cellpadding="10" style="border-collapse: collapse; text-align: left;">
      <thead>
          <tr class="tr1">
              <th>ID</th>
              <th>Name</th>
              <th>Tel</th>
              <th>TB</th>
              <th>Date</th>
              <th>Time</th>
              <th>People</th>
              <th>Action</th>
          </tr>
      </thead>
      <tbody>
  `;

  for (let i = 0; i < response.data.length; i++) {
    let userbook = response.data[i];

    // แปลงวันที่ให้แสดงเฉพาะวันที่
    const formattedDate = new Date(userbook.date).toLocaleDateString('en-CA'); // รูปแบบ YYYY-MM-DD
    
    // แปลงเวลาให้แสดงเฉพาะชั่วโมงและนาที
    const formattedTime = userbook.time.split(':').slice(0, 2).join(':'); // ตัดวินาทีออก

    htmlData += ` 
      <tr class="tr2">
          <td>${userbook.id}</td>
          <td>${userbook.name}</td>
          <td>${userbook.tel}</td>
          <td>${userbook.tb}</td>
          <td>${formattedDate}</td>
          <td>${formattedTime}</td>
          <td>${userbook.people}</td>
          <td>
          <a href="booking.html?id=${userbook.id}"><button class='edit'>Edit</button></a>
          <button class="delete" data-id="${userbook.id}">Delete</button>
          </td>
      </tr>
    `;
  }

  htmlData += `
        </tbody>
        </table>
        </div>`;

userbookDOM.innerHTML = htmlData

    // 3. ลบ
    const deleteDOMs = document.getElementsByClassName('delete')
    for (let i = 0; i < deleteDOMs.length; i++) {
        deleteDOMs[i].addEventListener('click', async (event) => {
            // ดึง id ของ user ที่ต้องการลบ
            const id = event.target.dataset.id
            try {
                await axios.delete(`${BASE_URL}/bookings/${id}`)
                loadData() // recursive function = เรียกใช้ฟังก์ชันตัวเอง
            } catch (error) {
                console.log('error', error)
            }
        })
    }
}