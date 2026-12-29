LP360 FAST V5.1 — แม่จริม
เว็บไซต์ฉบับเต็ม ปรับจากแม่แบบตามรายละเอียด Excel

โครงสร้าง: อำเภอ 1 + ตำบล/ศูนย์ 11 + ห้องสมุด 1 + User 11
อำเภอ: /index.html
ห้องสมุด: /library/index.html

User | SEO_TITLE และ SEO_DESCRIPTION | เว็บไซต์ | หน้า User
user1 | (เว้นว่าง) | /user1/index.html | /user/1.html
user2 | ครูหน่อย | /user2/index.html | /user/2.html
user3 | ครูนัทวัฒน์ | /user3/index.html | /user/3.html
user4 | ครูจริม | /user4/index.html | /user/4.html
user5 | ครูอรวรรณ์ | /user5/index.html | /user/5.html
user6 | ครูเจี๊ยบ | /user6/index.html | /user/6.html
user7 | ครูปราการ | /user7/index.html | /user/7.html
user8 | ครูปราชัญ | /user8/index.html | /user/8.html
user9 | ครูเจียว | /user9/index.html | /user/9.html
user10 | ครูฟ้า | /user10/index.html | /user/10.html
user11 | ครูภัทรานิษฐ์ | /user11/index.html | /user/11.html

การตั้งค่า URL
- sites-config.js: USER_PAGES[1–11].EXEC_URL = Excel E2:E12; SITES.STUDENT_PROFILE_EXEC_URL = คอลัมน์ E
- SITES.MAIN_EXEC_URL = คอลัมน์ F; สำหรับตำบล/ศูนย์ทั้ง 11 และห้องสมุดให้เว้นเป็น "" เพื่อระบุภายหลัง
- APP_CONFIG.EXEC_URL และ API_URL เป็น alias ของ MAIN_EXEC_URL สำหรับ API เว็บไซต์ตามโครงสร้างเดิม
- คอลัมน์ D สำหรับ user1–user11 ว่าง จึงใช้ชื่อโฟลเดอร์ชั่วคราวตาม User key (user1–user11)
- user1: SEO_TITLE, SEO_DESCRIPTION, EXEC_URL, STUDENT_PROFILE_EXEC_URL และ MAIN_EXEC_URL เป็น "" ตาม Excel ที่ยังไม่มีข้อมูล
- เมื่อทราบชื่อโฟลเดอร์จริง ให้เปลี่ยนชื่อโฟลเดอร์ userN, key ที่ตรงกันใน SITES และ CACHE_PREFIX พร้อมกรอกค่าที่ว่างตามข้อมูลจริง โดยคงหน้า /user/N.html และ USER_PAGES["N"] ไว้
- ห้องสมุด: MAIN_EXEC_URL และ STUDENT_PROFILE_EXEC_URL ว่าง
- อำเภอ: STUDENT_PROFILE_EXEC_URL = E15; MAIN_EXEC_URL = F15
- SEO_TITLE และ SEO_DESCRIPTION ใช้ข้อความจากคอลัมน์ C ตรงตาม Excel; ค่าที่ยังว่างจะคงว่างแม้สร้าง static SEO
- AUX_EXEC_URLS ยังว่าง (ไม่มีข้อมูลใน Excel); follow.html, login1801a.html, check-registrar.html และ check-leader.html ใช้ BACKOFFICE_EXEC_URL จากส่วนนี้ โดยคงพารามิเตอร์เดิมไว้
- ไม่กำหนด CNAME เพราะไม่มีข้อมูลโดเมนใหม่ ให้กำหนดโดเมนจริงใน GitHub Pages ภายหลัง
- รายชื่อ User และรายละเอียดเว็บไซต์ดึงจาก Apps Script/Google Sheets ตามระบบเดิม ต้องกำหนดฐานข้อมูลปลายทางให้ถูกต้อง

การติดตั้ง
1. แตก ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดภายใน maecharim-main ไปวางใน Repository ใหม่ รวม .github และ tools
2. ตั้งค่า Settings > Pages > Build and deployment > Source: GitHub Actions
3. Commit และ Push branch main จากนั้นตรวจสอบ workflow LP360 FAST V5.1 - Publish Pages
4. เปิด sites-config.js เพื่อระบุ URL ที่ยังว่างตามที่ได้รับภายหลัง

การตั้งค่า Cache แยกทุกเว็บไซต์โดยใช้ MAECHARIM; หน้าแรกยังคง snapshot null เพื่อให้สร้างจากข้อมูลใหม่
การตรวจสอบ: ดู STRUCTURE-VALIDATION.txt
ยังไม่ได้เรียก Apps Script จริงหรือ deploy GitHub Pages
