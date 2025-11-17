QazStudy.ai — AI Chat (қазақша)
==================================

Бұл пакет:
- Frontend: қарапайым чат интерфейсі (public/index.html)
- Backend: Node.js + Express (server.js)
- /api/chat endpoint OpenAI-ға сұрау жолдап, жауапты қазақша қайтарады.

1) Қажеттіліктер:
   - Node.js 18+ орнатылған болуы керек
   - OpenAI API кілті (OPENAI_API_KEY)

2) Орнату (терминалда):
   cd (қалтаға)
   npm install

3) Орнату және іске қосу:
   - export OPENAI_API_KEY="your_key_here"   (Linux / macOS)
     немесе
     setx OPENAI_API_KEY "your_key_here"    (Windows - PowerShell қайта жүктеу қажет)
   - npm start
   - Браузерде http://localhost:3000 ашыңыз

4) Қайда орналастыруға болады:
   - Render, Railway, Heroku, DigitalOcean, Vercel (Serverless) және т.б.
   - Егер GitHub репоға итеріп, Render/Railway арқылы автоматты deploy жасауға болады.

5) Ескерту:
   - OpenAI шақырулары ақылы болуы мүмкін — шотқа қараңыз.
   - Model мен параметрлерді server.js ішінен өзгертуге болады.

Егер қаласаңыз, мен бұл кодты серверге орналастыруға көмектесіп, сіз үшін толық іске қосып беремін (сіз беретін сервер / хостинг тіркелгі деректерімен). 
