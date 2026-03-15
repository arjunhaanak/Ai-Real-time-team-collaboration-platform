import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  Hash, 
  Layout, 
  Settings, 
  LogOut, 
  Plus, 
  Users,
  Search,
  ChevronDown
} from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const channels = [
    { id: 1, name: "general" },
    { id: 2, name: "development" },
    { id: 3, name: "design" },
  ];

  const MenuItem = ({ icon: Icon, label, path, active }) => (
    <button
      onClick={() => navigate(path)}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group ${
        active 
          ? "bg-primary-600/10 text-primary-400 font-medium" 
          : "text-dark-400 hover:bg-dark-900/50 hover:text-dark-200"
      }`}
    >
      <Icon size={18} className={active ? "text-primary-400" : "text-dark-500 group-hover:text-dark-300"} />
      <span className="text-sm">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-pill"
          className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
        />
      )}
    </button>
  );

  return (
    <aside className="w-72 bg-dark-900/20 border-r border-dark-800 flex flex-col h-full">
      {/* Workspace Header */}
      <div className="p-4 border-b border-dark-800">
        <button className="flex items-center justify-between w-full p-2 rounded-xl hover:bg-dark-900/50 transition-colors group">
          <div className="flex items-center gap-3 text-left">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center font-bold text-white shadow-lg">
              T
            </div>
            <div>
              <h2 className="text-sm font-semibold truncate max-w-[120px]">Team Alpha</h2>
              <p className="text-[10px] text-dark-500">Pro Plan</p>
            </div>
          </div>
          <ChevronDown size={16} className="text-dark-500" />
        </button>
      </div>

      {/* Main Nav */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="space-y-1">
          <MenuItem 
            icon={Layout} 
            label="Kanban Board" 
            path="/dashboard/tasks" 
            active={location.pathname === "/dashboard/tasks"} 
          />
          <MenuItem 
            icon={Users} 
            label="Members" 
            path="/dashboard/members" 
            active={location.pathname === "/dashboard/members"} 
          />
        </div>

        {/* Channels Section */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-4 mb-2">
            <h3 className="text-[11px] font-bold text-dark-500 uppercase tracking-wider">Channels</h3>
            <button className="p-1 hover:bg-dark-800 rounded-md text-dark-500 transition-colors">
              <Plus size={14} />
            </button>
          </div>
          {channels.map((channel) => (
            <MenuItem 
              key={channel.id}
              icon={Hash} 
              label={channel.name} 
              path={`/dashboard/channel/${channel.id}`} 
              active={location.pathname === `/dashboard/channel/${channel.id}`} 
            />
          ))}
        </div>
      </div>

      {/* User Actions */}
      <div className="p-4 mt-auto border-t border-dark-800 space-y-4">
        <div className="flex items-center gap-3 px-2">
          <div className="relative">
            <img 
              src={`https://ui-avatars.com/api/?name=${user?.name}&background=0ea5e9&color=fff`} 
              alt={user?.name} 
              className="w-10 h-10 rounded-xl"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-dark-950 rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium truncate">{user?.name}</h4>
            <p className="text-xs text-dark-500 truncate">{user?.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex-1 p-2 bg-dark-900/50 hover:bg-dark-800 text-dark-400 hover:text-dark-100 rounded-lg transition-all flex items-center justify-center">
            <Settings size={18} />
          </button>
          <button 
            onClick={logout}
            className="flex-1 p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500/80 hover:text-red-500 rounded-lg transition-all flex items-center justify-center"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
