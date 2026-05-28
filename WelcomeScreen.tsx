/**
 * WelcomeScreen — Ortodoc Radiologia
 * Design: Clinical Warmth — welcoming screen with clinic info and start button
 */

import { motion } from "framer-motion";
import { MessageCircle, Clock, MapPin, Phone } from "lucide-react";

const LOGO_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC_1771550645266_na1fn_b3J0b2RvYy1sb2dv.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkNfMTc3MTU1MDY0NTI2Nl9uYTFmbl9iM0owYjJSdll5MXNiMmR2LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=HEJ4me2HcNABErSwcmW4oGfAtdT~yD-ADIeyODcpU5mTt-O-JC81nAwwY-O9mkQSMdhRVzJDaV4oc4euZFvbB8qBjAwVvq9nwxpw0kqec36SKhhjxwtPpowAFvqCLPY41Y7Alf-A3TLPzZy0vtpsvsZV81SNP9vxiHJTSwlvU18l10OpMZfJX8ZxVAMK2QyYcbVwtejOQGPNgAb9DlsK6qA~Pxvu~0~AwsVx8BpMGp-apBQFDkalLdQdarI2-eCl3Xkuzv496k0CQCvQwxjiccFGHX1GNksxc5Dk6-nVZ~m94ousoiHpLhw4~obF3Il6CUwzRhz0tLuGTZTHQP1DQg__";

const HERO_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC-img-1_1771550644000_na1fn_b3J0b2RvYy1oZXJv.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkMtaW1nLTFfMTc3MTU1MDY0NDAwMF9uYTFmbl9iM0owYjJSdll5MW9aWEp2LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Pp~m8jPVGdqayuvLJTrlKSM1cjnpMNtQ1b~s3PpM~UJ7hWY5aJz~0DMd46Bndd-yIu7j8Kb7ki1GQ7HYEVFoWuykp5WlVUNcczNM5unEmB2AwDU-n9yeuy~MCke0qEGB2cHYUYHQN9dOErXpnaX4ji0C56LQLJu343aJAgYLunS~EJTAB7I~zmdTuodA67UzklB1JyOJWytnLh6K63Bh95vPHL6krI7X6XSyZiBblLWwxjc1pMxYYR8zp1wQRpcsegRNa5JnQaQ3Wt9RQQGPK9HLqlk~nl8X52NbmtwKMSMBTSHRY~2-AH1iSxtkCyhwO2h79-tuhB-nB8PsBl8OqA__";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_URL}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/90 to-white/95" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
        {/* Logo */}
        <motion.img
          src={LOGO_URL}
          alt="Ortodoc Radiologia"
          className="h-16 sm:h-20 object-contain mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* Welcome text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-teal-800 mb-3">
            Bem-vindo!
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Atendimento automático da Ortodoc Radiologia. Tire suas dúvidas,
            solicite orçamentos e agende seu atendimento de forma rápida e prática.
          </p>
        </motion.div>

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex flex-col gap-2.5 w-full mb-8"
        >
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-sm border border-teal-50">
            <Clock className="w-4 h-4 text-teal-600 flex-shrink-0" />
            <span className="text-sm text-foreground">
              Seg-Sex, 08:00 - 18:00
            </span>
          </div>
        </motion.div>

        {/* Start button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4, type: "spring" }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-2xl shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-600/30 transition-shadow duration-300 font-medium text-base"
        >
          <MessageCircle className="w-5 h-5" />
          Iniciar Conversa
        </motion.button>
      </div>
    </div>
  );
}
