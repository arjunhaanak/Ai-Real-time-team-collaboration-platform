import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import KanbanBoard from "../components/KanbanBoard";

const Dashboard = () => {
  const [activeChannel, setActiveChannel] = useState(null);

  return (
    <div className="flex h-screen bg-dark-950 overflow-hidden text-dark-50">
      <Sidebar setActiveChannel={setActiveChannel} />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <Routes>
          <Route path="/" element={
            <div className="flex-1 flex items-center justify-center p-8 text-center">
              <div className="max-w-md space-y-4">
                <h1 className="text-4xl font-display font-bold text-dark-100">Welcome to your Workspace</h1>
                <p className="text-dark-400">Select a channel to start chatting or head over to the Kanban board to manage tasks.</p>
              </div>
            </div>
          } />
          <Route path="/channel/:channelId" element={<ChatWindow />} />
          <Route path="/tasks" element={<KanbanBoard />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
