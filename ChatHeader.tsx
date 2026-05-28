/**
 * ChatHeader — Ortodoc Radiologia
 * Design: Clinical Warmth — teal gradient header with clinic info
 */

import { Phone, RotateCcw, Clock } from "lucide-react";
import { motion } from "framer-motion";

const AVATAR_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC_1771550645265_na1fn_b3J0b2RvYy1hdmF0YXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkNfMTc3MTU1MDY0NTI2NV9uYTFmbl9iM0owYjJSdll5MWhkbUYwWVhJLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=f-A3vNFq~PBm6KJEhT6AD~GAlbuvbH2WV9J4Y6RI7RV-mpOwQIKTwT~qO6QaEY5Cd9ZOF-h9rPpUqGqz4aTa4Q~CvBtyL94Kykwma7~IxSaLRCytCUvjanniZ0riJgJNea-zJcwuvNUHOvcj0iRMG273rHdCynArUMe6xiSrNAJDXDE0Pt-gpLeqcDs1Zx67ETzvQ8tNu34U~0gGM-JhHTexV07EN95TXsr2GRBLUGrRQaM4k5wIBn-6zP9fQXqRhKFBzziLdpURmuxQZ0RpO2sre-uGgdD3qhmP4kpuc7jdK~ROjJLRIZ1FSusbCG5tBXZ2Q7oroYBcUqAN0m0sWA__";

interface ChatHeaderProps {
  onRestart: () => void;
}

export default function ChatHeader({ onRestart }: ChatHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-teal-700 text-white px-4 py-3 shadow-lg relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10' cy='10' r='1.5' fill='white'/%3E%3C/svg%3E")`,
        backgroundSize: '20px 20px'
      }} />
      
      <div className="flex items-center gap-3 relative z-10">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative"
        >
          <img
            src={AVATAR_URL}
            alt="Ortodoc"
            className="w-11 h-11 rounded-full object-cover border-2 border-white/30 shadow-md"
          />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-teal-700" />
        </motion.div>

        {/* Info */}
        <div className="flex-1">
          <h1 className="font-serif text-lg font-normal tracking-wide leading-tight">
            Ortodoc Radiologia
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Clock className="w-3 h-3 opacity-70" />
            <span className="text-xs text-teal-100 font-light">
              Seg-Sex, 08:00 - 18:00
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={onRestart}
            className="p-2 rounded-full hover:bg-white/15 transition-colors duration-200"
            title="Reiniciar conversa"
          >
            <RotateCcw className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
