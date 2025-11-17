import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if(!OPENAI_KEY){
  console.warn('WARNING: OPENAI_API_KEY is not set. The /api/chat endpoint will return an error until it is provided.');
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang } = req.body;
    if(!message) return res.status(400).json({error:'No message provided'});

    if(!OPENAI_KEY) return res.status(500).json({error:'Server missing OPENAI_API_KEY env var'});

    // system prompt - instruct to reply in selected language (kk by default)
    const systemPrompt = (lang === 'ru') ? 'Вы — полезный ассистент, отвечайте по-русски.' :
                         (lang === 'en') ? 'You are a helpful assistant. Reply in English.' :
                         'Сіз — пайдалы ассистент ретінде жауап беріңіз. Барлық жауаптарды қазақша беріңіз.';

    const payload = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      max_tokens: 800,
      temperature: 0.2
    };

    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':'application/json',
        'Authorization': 'Bearer ' + OPENAI_KEY
      },
      body: JSON.stringify(payload)
    });

    if(!r.ok){
      const text = await r.text();
      return res.status(502).json({error:'OpenAI API error', detail:text});
    }

    const j = await r.json();
    const reply = j.choices?.[0]?.message?.content || 'OpenAI returned empty response';
    res.json({reply});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

// Fallback to serve frontend
app.get('/', (req,res)=> res.sendFile('index.html',{root: 'public'}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server listening on port ' + PORT));
