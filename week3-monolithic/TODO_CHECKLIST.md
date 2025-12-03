# ✅ Week 3 Lab - TODO Checklist (My Version)

Print this checklist and check off each item as you complete it!

---

## 🎯 BEFORE LAB

- [ ] Read Timeline document (ENGSE207_Task_Board_Timeline.md)
- [ ] Read Quick Reference guide
- [x] Laptop charged and ready
- [x] Internet connection available
- [x] VS Code installed

---

## 📦 SETUP (30 min)

### Environment Setup (macOS):
- [x] Node.js 20+ installed
- [x] npm installed
- [x] SQLite3 installed
- [x] Git installed
- [ ] VS Code extensions installed:
  - [ ] ESLint
  - [ ] SQLite Viewer
  - [ ] Thunder Client

### Project Setup:
- [x] Extracted starter code to folder (week3-starter-code)
- [x] Ran `npm install` successfully
- [ ] Created database: `sqlite3 tasks.db < schema.sql`
- [ ] Verified database has 4 sample tasks
- [x] Opened project in VS Code

> ✅ ตอนนี้คุณอยู่ที่ขั้น *สร้างตาราง tasks ใน DB*:
> - อยู่ในโฟลเดอร์ `database`
> - รัน: `sqlite3 tasks.db < schema.sql`
> - แล้วรัน: `sqlite3 tasks.db "SELECT * FROM tasks;"` ให้ไม่ error

---

## 💻 BACKEND IMPLEMENTATION (60 min)

### File: `server.js`

#### Basic Setup:
- [x] **Part 1:** Uncommented imports (express, sqlite3, path)
- [x] **Part 2:** Created app instance and defined PORT
- [x] **Part 3:** Added JSON and static file middleware
- [x] **Part 4:** Connected to database
- [x] **Test:** Ran `npm run dev` - server starts without errors
      
<img width="340" height="142" alt="Screenshot 2568-12-03 at 13 11 18" src="https://github.com/user-attachments/assets/2bf56eea-f177-44fd-9883-f26520b3d39d" />

#### GET Endpoints:
- [x] **Part 5:** Implemented GET `/api/tasks` (all tasks)
  - [x] **Test:** Thunder Client shows all tasks
- [x] **Part 6:** Implemented GET `/api/tasks/:id` (single task)
  - [x] **Test:** Can get task by ID
  - [x] **Test:** Returns 404 for invalid ID

#### POST Endpoint:
- [x] **Part 7:** Implemented POST `/api/tasks` (create)
  - [x] Added title validation
  - [x] Returns created task with ID (`{ task: {...} }`)
  - [x] **Test:** Can create task with Thunder Client
  - [x] **Test:** Returns 400 if title is empty

#### PUT/PATCH Endpoints:
- [x] **Part 8:** Implemented PUT `/api/tasks/:id` (update)
  - [x] Builds dynamic SQL
  - [x] Returns updated task
  - [x] **Test:** Can update task fields
- [x] **Part 10:** Implemented PATCH `/api/tasks/:id/status`
  - [x] Validates status values
  - [x] **Test:** Can change status
  - [x] **Test:** Returns 400 for invalid status
        
<img width="1429" height="796" alt="Screenshot 2568-12-03 at 13 15 08" src="https://github.com/user-attachments/assets/1b959d87-a8d3-495f-b8d1-1b8c69762158" />

#### DELETE Endpoint:
- [x] **Part 9:** Implemented DELETE `/api/tasks/:id`
  - [x] Returns appropriate messages
  - [x] **Test:** Can delete task
  - [x] **Test:** Returns 404 if task not found
     
<img width="1331" height="363" alt="Screenshot 2568-12-03 at 13 15 45" src="https://github.com/user-attachments/assets/e85dc367-4044-4f22-bf6f-69d72f028ce5" />

#### Final Backend Setup:
- [x] **Part 11:** Added route to serve index.html
- [x] **Part 12:** Started server with listen()
- [x] **Part 13:** Added graceful shutdown (bonus)
- [x] **Test:** All API endpoints working correctly

### Backend Checkpoint ✓
- [x] Server runs without errors
- [x] All 6 API endpoints work
- [x] Thunder Client tests pass
- [x] No console errors

---

## 🎨 FRONTEND IMPLEMENTATION (60 min)

### File: `public/app.js`

#### State & DOM:
- [x] **Part 1:** Declared state variables (allTasks, currentFilter)
- [x] **Part 2:** Got all DOM element references

#### Utility Functions:
- [x] **Part 11:** Implemented utility functions
  - [x] `escapeHtml()`
  - [x] `formatDate()`
  - [x] `showLoading()`
  - [x] `hideLoading()`

#### API Functions:
- [x] **Part 3:** Implemented `fetchTasks()`
- [x] **Part 4:** Implemented `createTask()`
- [x] **Part 5:** Implemented `updateTaskStatus()`
- [x] **Part 6:** Implemented `deleteTask()`

#### Render Functions:
- [x] **Part 7:** Implemented `renderTasks()`
- [x] **Part 8:** Implemented `renderTaskList()`
- [x] **Part 9:** Implemented `createTaskCard()`
- [x] **Part 10:** Implemented `createStatusButtons()`

#### Event Listeners:
- [x] **Part 12:** Added form submit listener
- [x] **Part 12:** Added filter change listener

#### Initialization:
- [x] **Part 13:** Added DOMContentLoaded listener
- [x] **Part 14:** Exposed global functions

### Frontend Checkpoint ✓
- [x] Page loads without errors (F12 → Console ไม่มีแดง)
- [x] Tasks display correctly
- [x] Can create new task via form
- [x] Can move tasks between columns
- [x] Can delete tasks
- [x] Filter works
- [x] Counters update
- [x] No console errors
      
<img width="1059" height="521" alt="Screenshot 2568-12-03 at 13 17 19" src="https://github.com/user-attachments/assets/4f7dc442-7d1d-48a9-9676-7f8931eeef5a" />

---

## 🧪 FULL APPLICATION TESTING (15 min)

### Functionality Tests:
- [x] Can view all tasks on page load
- [x] Tasks appear in correct columns
- [x] Can create task with only title
- [x] Can create task with description
- [x] Can create task with priority
- [x] Can move task: TODO → IN_PROGRESS
- [x] Can move task: IN_PROGRESS → DONE
- [x] Can move task backwards
- [x] Can delete task with confirmation
- [x] Filter "All Tasks" shows everything
- [x] Filter "To Do" shows only TODO
- [x] Filter "In Progress" shows only IN_PROGRESS
- [x] Filter "Done" shows only DONE
- [x] Counters update correctly
- [x] Priority badges show correct colors

### Error Handling:
- [x] Empty title shows error
- [x] Deleted task disappears immediately
- [x] Network errors show alert
- [x] Loading overlay appears/disappears

---

## 📝 DOCUMENTATION (15 min)

- [ ] Wrote README.md
- [ ] Answered REFLECTION.md questions

---

## 🔄 GIT VERSION CONTROL (15 min)

- [ ] `git init`
- [ ] `.gitignore` excludes `node_modules/` และ `*.db`
- [ ] `git add .`
- [ ] `git commit -m "Week 3: Complete monolithic Task Board"`
- [ ] (Optional) Push to GitHub

---

## ✅ FINAL CHECKLIST

- [ ] Application runs without errors
- [ ] All features tested
- [ ] README + Reflection complete
- [ ] No `node_modules` / `.db` in submission ZIP
- [ ] I understand what I built 🎉
