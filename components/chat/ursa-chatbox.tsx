import React, { useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import Link from "next/link";

const ChatContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999; /* Ensures the chat popup is always on top */
`;

const ChatToggleBtn = styled.button`
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background-color: #0056b3;
  }

  img {
    width: 60%;
    height: 60%;
  }
`;

const ChatPopupWrapper = styled(motion.div)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 320px;
  max-width: 90%;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  z-index: 9999; /* Ensures the popup remains on top */

  @media (max-width: 480px) {
    right: 10px;
    bottom: 10px;
    border-radius: 8px;
  }
`;

const ChatHeader = styled.div`
  background-color: #007bff;
  color: #fff;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h3 {
    font-size: 16px;
    margin: 0;
  }

  button {
    background: none;
    border: none;
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      color: #ff6b6b;
    }
  }
`;

const ChatContent = styled.div`
  padding: 16px;
  flex-grow: 1;
  overflow-y: auto;
  font-size: 14px;
  color: #333;
`;

const ChatInputWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  border-top: 1px solid #f0f0f0;

  input {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 14px;
    outline: none;

    &:focus {
      border-color: #007bff;
    }
  }

  button {
    background-color: #007bff;
    color: #fff;
    border: none;
    padding: 10px 16px;
    margin-left: 8px;
    border-radius: 8px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background-color: #0056b3;
    }
  }
`;

export default function ChatPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleMessageSubmit = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      if (message.trim() !== "") {
        console.log("Message submitted:", message); // Replace with actual message handling logic
        setMessage("");
      }
    }
  };

  const popupVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: "100%" },
  };

  return (
    <ChatContainer>
      {!isOpen && (
        <ChatToggleBtn onClick={toggleChat} aria-label="Open chat">
          <img
            src="/URSA_LOGO.png"
            alt="chat"
            onError={(e) => (e.target.style.display = "none")}
          />
        </ChatToggleBtn>
      )}

      <ChatPopupWrapper
        variants={popupVariants}
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
        exit="exit"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <ChatHeader>
          <h3>Questions? Talk to Ursa</h3>
          <button onClick={toggleChat}>✖</button>
        </ChatHeader>
        <ChatContent>
          <p>Talk to Ursa to get information about a job!</p>
        </ChatContent>
        <ChatInputWrapper>
          <Link href="https://bearsessentials-ai.vercel.app">Go to UrsaAI</Link>
        </ChatInputWrapper>
      </ChatPopupWrapper>
    </ChatContainer>
  );
}
