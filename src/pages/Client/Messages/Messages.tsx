import React, { useMemo, useState } from "react";
import "./Messages.css";

type Message = {
  id: string;
  sender: "you" | "coach";
  text: string;
  time: string;
};

type Thread = {
  id: string;
  name: string;
  subtitle: string; // e.g., "Basketball Coach"
  lastPreview: string;
  date: string; // e.g., "Dec 26"
  unreadCount?: number;
  messages: Message[];
};

export default function Messages() {
  const threads = useMemo<Thread[]>(
    () => [
      {
        id: "t1",
        name: "Alex Smith",
        subtitle: "Basketball Coach",
        lastPreview: "Thanks for reaching out. Yes ...",
        date: "Dec 26",
        messages: [
          {
            id: "m1",
            sender: "you",
            text:
              "Hi Alehi Alex! I'm a beginner and looking to improve my basic skills. I saw that you work with beginners — are you available for weekday evening sessions?x I'm a beginner and looking to ...",
            time: "7:39 PM",
          },
          {
            id: "m2",
            sender: "coach",
            text:
              "Thanks for reaching out\nYes, I work with beginner athletes and I'm available on weekday evenings.\n\nTell me a bit about your goals and experience so I can suggest a good plan.",
            time: "8:10 PM",
          },
        ],
      },
      {
        id: "t2",
        name: "Joey Sherritt",
        subtitle: "Coach",
        lastPreview: "Hi! Thanks for your message and ...",
        date: "Dec 16",
        unreadCount: 1,
        messages: [
          { id: "m1", sender: "coach", text: "Hi! Thanks for your message…", time: "6:20 PM" },
        ],
      },
      {
        id: "t3",
        name: "Luis Kuo",
        subtitle: "Coach",
        lastPreview: "Great! I'm just starting out and want ...",
        date: "Dec 10",
        messages: [
          { id: "m1", sender: "you", text: "Great! I'm just starting out and want ...", time: "2:15 PM" },
        ],
      },
    ],
    []
  );

  const [activeId, setActiveId] = useState<string>(threads[0]?.id ?? "");
  const [draft, setDraft] = useState("");

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0];

  const handleSend = () => {
    if (!draft.trim()) return;
    // For MVP UI: just clear input. Hook to API/state later.
    setDraft("");
  };

  return (
    <div className="msg-page">
      {/* Left: thread list */}
      <aside className="msg-list">
        <div className="msg-listHeader">Messages</div>

        {threads.map((t) => {
          const active = t.id === activeId;
          return (
            <button
              key={t.id}
              className={`msg-thread ${active ? "active" : ""}`}
              onClick={() => setActiveId(t.id)}
              type="button"
            >
              <div className="msg-avatar">
                <div className="msg-avatarInner" />
              </div>

              <div className="msg-threadBody">
                <div className="msg-threadTop">
                  <div className="msg-threadName">{t.name}</div>
                  <div className="msg-threadDate">{t.date}</div>
                </div>

                <div className="msg-threadPreview">
                  <span className="msg-previewPrefix">You: </span>
                  {t.lastPreview}
                </div>
              </div>

              {t.unreadCount ? (
                <div className="msg-unread">{t.unreadCount}</div>
              ) : null}
            </button>
          );
        })}
      </aside>

      {/* Right: chat panel */}
      <section className="msg-chat">
        <div className="msg-chatHeader">
          <div className="msg-chatTitle">{activeThread?.name}</div>
          <div className="msg-chatSub">{activeThread?.subtitle}</div>
        </div>

        <div className="msg-divider" />

        <div className="msg-day">FRIDAY</div>

        <div className="msg-scroll">
          {activeThread?.messages?.map((m) => (
            <div key={m.id} className={`msg-row ${m.sender === "you" ? "you" : "coach"}`}>
              <div className="msg-bubbleWrap">
                <div className="msg-bubbleHeader">
                  <div className="msg-who">{m.sender === "you" ? "You" : activeThread.name}</div>
                  <div className="msg-time">{m.time}</div>
                </div>
                <div className="msg-bubble">{m.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="msg-compose">
          <textarea
            className="msg-textarea"
            placeholder="Write a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
          />
          <button className="msg-send" onClick={handleSend} disabled={!draft.trim()}>
            Send
          </button>
        </div>
      </section>
    </div>
  );
}
