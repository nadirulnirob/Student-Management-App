# Student Management App

A responsive React + Vite student management application.

## Features
- Add student records (name, email, phone, department)
- View students in a responsive table
- Search students by name
- Edit and delete student records
- Total student count
- Save records in browser LocalStorage

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `student-management-app` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Create a production build
```bash
npm run build
```
The production files will be created in the `dist` folder.

## Submit
You can submit the project ZIP if your instructor asks for source code. If a live link is required, push this folder to GitHub and deploy it on Vercel (see the submission guide shared separately).

Student records are stored in the browser's LocalStorage, so they remain in the same browser on the same device. They are not uploaded to a server.
