@echo off
echo Installing enhanced dependencies for Grocery E-Commerce...
echo.

cd frontend
echo Installing frontend dependencies...
npm install framer-motion@^10.16.5 react-intersection-observer@^9.5.3
echo.

echo Frontend dependencies installed successfully!
echo.

echo Starting the application...
echo Backend: npm run dev (in backend folder)
echo Frontend: npm start (in frontend folder)
echo.

pause