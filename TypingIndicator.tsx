/**
 * TypingIndicator — Ortodoc Radiologia
 * Design: Clinical Warmth — three bouncing dots simulating real typing
 */

const AVATAR_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC_1771550645265_na1fn_b3J0b2RvYy1hdmF0YXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkNfMTc3MTU1MDY0NTI2NV9uYTFmbl9iM0owYjJSdll5MWhkbUYwWVhJLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=f-A3vNFq~PBm6KJEhT6AD~GAlbuvbH2WV9J4Y6RI7RV-mpOwQIKTwT~qO6QaEY5Cd9ZOF-h9rPpUqGqz4aTa4Q~CvBtyL94Kykwma7~IxSaLRCytCUvjanniZ0riJgJNea-zJcwuvNUHOvcj0iRMG273rHdCynArUMe6xiSrNAJDXDE0Pt-gpLeqcDs1Zx67ETzvQ8tNu34U~0gGM-JhHTexV07EN95TXsr2GRBLUGrRQaM4k5wIBn-6zP9fQXqRhKFBzziLdpURmuxQZ0RpO2sre-uGgdD3qhmP4kpuc7jdK~ROjJLRIZ1FSusbCG5tBXZ2Q7oroYBcUqAN0m0sWA__";

export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 px-4 py-1">
      <img
        src={AVATAR_URL}
        alt="Atendente"
        className="w-8 h-8 rounded-full object-cover border-2 border-teal-100 shadow-sm flex-shrink-0"
      />
      <div className="bubble-bot bg-white shadow-sm px-4 py-3 max-w-[80px]">
        <div className="flex gap-1.5 items-center h-4">
          <span className="typing-dot w-2 h-2 rounded-full bg-teal-400 inline-block" />
          <span className="typing-dot w-2 h-2 rounded-full bg-teal-400 inline-block" />
          <span className="typing-dot w-2 h-2 rounded-full bg-teal-400 inline-block" />
        </div>
      </div>
    </div>
  );
}
