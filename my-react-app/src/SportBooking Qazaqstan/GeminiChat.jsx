  import React, { useState } from "react";
  import axios from "axios";

  function GeminiChat() {
    const [userInput, setUserInput] = useState("");
    const [answer, setAnswer] = useState([]);

    function ask() {
      if (!userInput.trim()) return;

      // 🔥 Вот здесь мы сразу описываем твой сайт
      const siteContext = `
        Ты — помощник для сайта бронирования спортивных площадок.
        Этот сайт позволяет:
        - Смотреть список спортивных площадок.
        - Читать подробности о каждой площадке.
        - Бронировать площадку на определённое время.
        - Читать и оставлять отзывы.
        - Управлять профилем пользователя.
        - Есть раздел админа для управления.
        ⚠️ Отвечай ТОЛЬКО на вопросы, которые связаны с функционалом сайта.
        Если вопрос не про сайт — отвечай: "Извини, я отвечаю только на вопросы про сайт бронирования спортивных площадок."
      `;

      axios
        .post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyCcbwpEyNZJdiR1Y7OAn9TmSEeltyVA5is`,
          {
            contents: [
              {
                parts: [{ text: siteContext + "\n\nВопрос: " + userInput }],
              },
            ],
          },
          {
            headers: { "Content-Type": "application/json" },
          }
        )
        .then((response) => {
          setAnswer([
            ...answer,
            {
              answer: response.data.candidates?.[0]?.content?.parts?.[0]?.text,
              question: userInput,
            },
          ]);
          setUserInput("");
        })
        .catch((err) => {
          console.error(err);
          setAnswer([
            ...answer,
            { answer: "Ошибка подключения к Gemini 😢", question: userInput },
          ]);
        });
    }

    return (
      <div
        className="glass-panel"
        style={{ padding: "16px", maxWidth: "600px", margin: "20px auto" }}
      >
        <h2 className="h2">🤖 Gemini Chat</h2>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "12px",
            height: "300px",
            overflowY: "auto",
            marginBottom: "12px",
            background: "rgba(255,255,255,0.05)",
          }}
        >
          {answer.map((n, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <p style={{ color: "var(--accent)" }}>
                <b>Ты:</b> {n.question}
              </p>
              <p style={{ color: "#fff" }}>
                <b>Gemini:</b> {n.answer}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask()}
            placeholder="Напиши сообщение..."
            style={{ flex: 1, padding: "8px", borderRadius: "8px" }}
          />
          <button className="btn" onClick={ask}>
            Отправить
          </button>
        </div>
      </div>
    );
  }

  export default GeminiChat;