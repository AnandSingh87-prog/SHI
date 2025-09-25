import React, { useState, useRef, useEffect } from "react";

const colors = {
  primary: "#62cdb2",        // PeebyPeacock
  secondary: "#d9f6ee",      // FrozenCiz
  tertiary: "#424645",       // Volcan
  background: "#e1f1ee",     // LetSnowLight
  secondaryContainer: "#d7f3ee", // LetSnow
  onBackground: "#1c221b",   // UnderWorld
};

const chatRooms = [
  { id: 1, name: "General Staff Room" },
  { id: 2, name: "Science Department" },
  { id: 3, name: "Ankit Singh: 12414675" },
];

const initialMessages = {
  1: [{ sender: "Jane", text: "Welcome to the General Staff Room!", time: "10:30" }],
  2: [],
  3: [{ sender: "John", text: "Hi Jane! Ready for our meeting?", time: "10:31" }],
};

export default function StaffRoom() {
  const [activeRoom, setActiveRoom] = useState(1);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [inCall, setInCall] = useState(false);

  const localVideoRef = useRef(null);

  useEffect(() => {
    if (inCall) {
      // Request local media access
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Failed to access media devices:", err);
          alert("Could not access camera/microphone");
          setInCall(false);
        });
    } else {
      // Stop video stream when call ends
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        localVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
        localVideoRef.current.srcObject = null;
      }
    }
  }, [inCall]);

  const handleSend = () => {
    if (!input.trim()) return;
    const message = { sender: "Me", text: input, time: new Date().toLocaleTimeString().slice(0,5) };
    setMessages((prev) => ({
      ...prev,
      [activeRoom]: [...(prev[activeRoom] || []), message],
    }));
    setInput("");
  };

  return (
    <div style={{
      display: "flex",
      minHeight: 500,
      height: "calc(85vh - 30px)",
      maxWidth: 950,
      margin: "32px auto",
      background: colors.background,
      borderRadius: 20,
      boxShadow: "0 8px 32px #62cdb220"
    }}>
      {/* Room List */}
      <div style={{
        width: 230,
        background: colors.secondary,
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
        borderRight: `2px solid ${colors.primary}`,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}>
        <h3 style={{ color: colors.tertiary, margin: "0 0 16px 0", fontSize: 19 }}>Rooms</h3>
        {chatRooms.map((room) => (
          <button
            key={room.id}
            type="button"
            onClick={() => setActiveRoom(room.id)}
            style={{
              background: activeRoom === room.id ? colors.primary : colors.secondaryContainer,
              color: activeRoom === room.id ? "#fff" : colors.tertiary,
              border: "none",
              borderRadius: 12,
              padding: "12px 10px",
              marginBottom: 4,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 16,
              transition: "background .18s",
            }}
          >{room.name}</button>
        ))}
      </div>
      {/* Chat Window */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: colors.secondaryContainer,
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Header / Call Button */}
        <div style={{
          padding: 18,
          display: "flex",
          alignItems: "center",
          borderBottom: `1.5px solid ${colors.primary}`,
          background: colors.secondary,
          borderTopRightRadius: 20,
          position: "sticky", top: 0, zIndex: 1,
        }}>
          <span style={{ fontWeight: 700, color: colors.tertiary, fontSize: 18 }}>{chatRooms.find(r => r.id === activeRoom).name}</span>
          <button
            onClick={() => setInCall(prev => !prev)}
            style={{
              marginLeft: "auto",
              background: inCall ? "#e55353" : colors.primary,
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "7px 18px",
              fontWeight: 600,
              fontSize: 16,
              cursor: "pointer",
              boxShadow: "0 2px 8px #62cdb230"
            }}>
            {inCall ? "End Call" : "Start Call"} 🎥
          </button>
        </div>
        {/* Messages */}
        {!inCall && (
          <div style={{
            flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 13,
          }}>
            {(messages[activeRoom] || []).map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.sender === "Me" ? "flex-end" : "flex-start",
                background: msg.sender === "Me" ? colors.primary : colors.secondary,
                color: msg.sender === "Me" ? "#fff" : colors.onBackground,
                borderRadius: 12,
                padding: "10px 18px",
                fontSize: 16,
                maxWidth: "75%",
                boxShadow: "0 1px 5px #62cdb218"
              }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{msg.sender}</div>
                <div>{msg.text}</div>
                <div style={{ fontSize: 11, opacity: .6, marginTop: 2 }}>{msg.time}</div>
              </div>
            ))}
          </div>
        )}
        {/* Video Call Interface */}
        {inCall && (
          <div style={{
            flex: 1,
            background: "#000000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}>
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              style={{
                width: "90%",
                maxWidth: 640,
                borderRadius: 16,
                boxShadow: "0 0 15px #62cdb2",
              }}
            />
          </div>
        )}
        {/* Input */}
        {!inCall && (
          <div style={{
            borderTop: `1.2px solid ${colors.primary}`,
            padding: 16,
            display: "flex",
            background: colors.secondary,
            borderBottomRightRadius: 20,
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Type your message…"
              style={{
                flex: 1, borderRadius: 9, border: `1.5px solid ${colors.border}`,
                background: "#fff", padding: "10px 12px", fontSize: 16,
                fontFamily: "inherit",
              }} />
            <button
              style={{
                marginLeft: 12,
                background: colors.primary,
                border: "none",
                color: "#fff",
                borderRadius: 9,
                padding: "10px 22px",
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer"
              }}
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
