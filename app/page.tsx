"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 祝福弹幕内容
const blessings = [
  "从优秀到卓越",
  "再出发，赴新程",
  "厚积薄发，做AI时代的领导者",
  "代码有形，服务无界，心中有AI",
  "悦享热AI，奔赴山海",
  "AI有道，学无止境",
  "AI同行，山海共赢",
  "AI无涯，行者无疆",
  "人生充满期待，创新连接未来",
  "智享AI，与你共赴新程",
  "万物可AI，人生值得",
  "新篇开启，未来可期",
  "乔迁大吉，宏图大展",
  "新境新程，蒸蒸日上",
  "乔迁之喜，共赴新程",
  "新环境开启新气象",
  "新起点书写新篇章",
  "新境启航，同心奋进",
  "乔迁焕彩，聚力前行",
  "新程启航，共谱新篇",
];

// 弹幕颜色
const danmuColors = [
  "#FFD700",
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
  "#F8B500",
  "#FF69B4",
  "#00CED1",
  "#FFA07A",
  "#20B2AA",
  "#FFB6C1",
  "#87CEEB",
  "#DEB887",
  "#F0E68C",
];

// 头像列表
const avatars = [
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Lucy",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Max",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Lily",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Jack",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Sophie",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Oliver",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Emma",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Leo",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Mia",
];

// 昵称列表
const nicknames = [
  "小明",
  "花花",
  "阳光少年",
  "开心果",
  "小确幸",
  "追梦人",
  "星辰",
  "微笑",
  "暖阳",
  "清风",
  "逐浪",
  "晨曦",
  "若水",
  "云淡",
  "心安",
];

// 单条弹幕组件 - 从下往上，向左倾斜，层级效果（优化版）
const DanmuItem = React.memo(function DanmuItem({
  text,
  delay,
  duration,
  avatar,
  nickname,
  startX,
  layer,
}) {
  const opacity = 1 - layer * 0.6;
  const scale = 1 - layer * 0.3;
  const zIndex = Math.floor((1 - layer) * 100);

  return (
    <motion.div
      className="absolute pointer-events-none will-change-transform"
      style={{
        left: `${startX}%`,
        bottom: "-100px",
        transform: `skewY(-15deg) scale(${scale})`,
        zIndex: zIndex,
        opacity: 0,
      }}
      animate={{
        y: "-120vh",
        opacity: [0, opacity, opacity, opacity, opacity, 0],
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: "linear",
      }}
    >
      <div
        className="flex items-center gap-3 rounded-full px-4 py-2 shadow-lg"
        style={{
          backgroundColor: `rgba(255, 255, 255, ${0.9 - layer * 0.3})`,
        }}
      >
        <img
          src={avatar}
          alt="avatar"
          className="w-10 h-10 rounded-full bg-gray-100"
          loading="lazy"
        />
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">{nickname}</span>
          <span className="text-sm md:text-base font-medium text-gray-800 whitespace-nowrap">
            {text}
          </span>
        </div>
      </div>
    </motion.div>
  );
});

// 弹幕显示组件
function DanmuDisplay({ isActive }) {
  const [danmuList, setDanmuList] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    const generateDanmu = () => {
      const items = [];
      for (let i = 0; i < 15; i++) {
        const startX = Math.random() * 100;
        const layer = startX / 100;

        items.push({
          id: `initial-${i}`,
          text: blessings[Math.floor(Math.random() * blessings.length)],
          avatar: avatars[Math.floor(Math.random() * avatars.length)],
          nickname: nicknames[Math.floor(Math.random() * nicknames.length)],
          startX,
          layer,
          delay: Math.random() * 4,
          duration: 12 + Math.random() * 4,
        });
      }
      setDanmuList(items);
    };

    generateDanmu();

    const interval = setInterval(() => {
      const startX = Math.random() * 100;
      const layer = startX / 100;

      const newDanmu = {
        id: Date.now() + Math.random(),
        text: blessings[Math.floor(Math.random() * blessings.length)],
        avatar: avatars[Math.floor(Math.random() * avatars.length)],
        nickname: nicknames[Math.floor(Math.random() * nicknames.length)],
        startX,
        layer,
        delay: 0,
        duration: 12 + Math.random() * 4,
      };
      setDanmuList((prev) => [...prev.slice(-20), newDanmu]);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 overflow-hidden z-30 pointer-events-none">
      {danmuList.map((danmu) => (
        <DanmuItem
          key={danmu.id}
          text={danmu.text}
          avatar={danmu.avatar}
          nickname={danmu.nickname}
          startX={danmu.startX}
          layer={danmu.layer}
          delay={danmu.delay}
          duration={danmu.duration}
        />
      ))}
    </div>
  );
}

// 烟花粒子组件
function FireworkParticle({ x, y, color, delay, angle, distance }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{
        left: x,
        top: y,
        backgroundColor: color,
        boxShadow: `0 0 6px ${color}, 0 0 12px ${color}`,
      }}
      initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      animate={{
        opacity: [1, 1, 0],
        scale: [0, 1.5, 0.5],
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance + 50,
      }}
      transition={{
        duration: 1.5,
        delay: delay,
        ease: "easeOut",
      }}
    />
  );
}

// 单个烟花组件
function Firework({ x, y, colors, delay }) {
  const particles = [];
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const distance = 80 + Math.random() * 60;
    const color = colors[Math.floor(Math.random() * colors.length)];

    particles.push(
      <FireworkParticle
        key={i}
        x={x}
        y={y}
        color={color}
        delay={delay}
        angle={angle}
        distance={distance}
      />
    );
  }

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const distance = 40 + Math.random() * 30;
    const color = colors[Math.floor(Math.random() * colors.length)];

    particles.push(
      <FireworkParticle
        key={`inner-${i}`}
        x={x}
        y={y}
        color={color}
        delay={delay + 0.1}
        angle={angle}
        distance={distance}
      />
    );
  }

  return <>{particles}</>;
}

// 烟花效果容器
function FireworksDisplay({ isActive }) {
  const [fireworks, setFireworks] = useState([]);

  const colorSets = [
    ["#FFD700", "#FFA500", "#FF6347", "#FF4500"],
    ["#FF69B4", "#FF1493", "#FFB6C1", "#FFC0CB"],
    ["#00FFFF", "#00CED1", "#40E0D0", "#48D1CC"],
    ["#7CFC00", "#00FF00", "#32CD32", "#ADFF2F"],
    ["#FFD700", "#FFEC8B", "#FFF8DC", "#FFFACD"],
  ];

  const createFirework = useCallback(() => {
    const id = Date.now() + Math.random();
    const x =
      Math.random() *
        (typeof window !== "undefined" ? window.innerWidth * 0.8 : 800) +
      (typeof window !== "undefined" ? window.innerWidth * 0.1 : 50);
    const y =
      Math.random() *
        (typeof window !== "undefined" ? window.innerHeight * 0.5 : 300) +
      50;
    const colors = colorSets[Math.floor(Math.random() * colorSets.length)];

    return { id, x, y, colors, delay: 0 };
  }, []);

  useEffect(() => {
    if (!isActive) {
      setFireworks([]);
      return;
    }

    const initialFireworks = [];
    for (let i = 0; i < 5; i++) {
      const fw = createFirework();
      fw.delay = i * 0.3;
      initialFireworks.push(fw);
    }
    setFireworks(initialFireworks);

    const interval = setInterval(() => {
      const newFirework = createFirework();
      setFireworks((prev) => [...prev.slice(-10), newFirework]);
    }, 600);

    return () => clearInterval(interval);
  }, [isActive, createFirework]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {fireworks.map((fw) => (
        <Firework
          key={fw.id}
          x={fw.x}
          y={fw.y}
          colors={fw.colors}
          delay={fw.delay}
        />
      ))}
    </div>
  );
}

// 手掌图片URL
const handImages = {
  right:
    "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/9ba92c431_.png",
  center:
    "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/401e680b6_.png",
  left: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/bf4a14d05_.png",
};

// Aurora 背景组件
function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(120, 0, 255, 0.4) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full opacity-25"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(circle, rgba(255, 0, 128, 0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-[700px] h-[700px] rounded-full opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          style={{
            background:
              "radial-gradient(circle, rgba(0, 200, 255, 0.4) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full opacity-20"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          style={{
            background:
              "radial-gradient(circle, rgba(0, 255, 150, 0.4) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </motion.div>
    </div>
  );
}

export default function Home() {
  const [stage, setStage] = useState(0); // 0: 开场动画, 1: 手掌显示, 2: 光晕, 3: 烟花, 4: 弹幕
  const [introComplete, setIntroComplete] = useState(false);
  const titleText = "恭喜 武汉技术团队乔迁启新";

  // 阶段0不再自动跳转，改为空格键控制

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (stage === 0) {
          setIntroComplete(true);
          setStage(1);
        } else if (stage === 1) {
          setStage(3); // 烟花效果
        } else if (stage === 3) {
          setStage(4); // 弹幕效果
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stage]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative"
      style={{
        backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/9d4258518_image.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: '"SimSun", "宋体", serif',
      }}
    >
      {/* 烟花效果 */}
      <FireworksDisplay isActive={stage === 3} />

      {/* 弹幕效果 */}
      <DanmuDisplay isActive={stage === 4} />

      {/* 阶段0、1、2、3的内容 - 统一容器避免闪烁 */}
      <AnimatePresence>
        {(stage === 0 || stage === 1 || stage === 3) && (
          <motion.div
            className="flex flex-col items-center justify-center z-10 px-4"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            {/* 主标题区域 */}
            <motion.div
              className="text-center"
              animate={{
                marginBottom: stage === 0 ? 0 : 48,
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <AnimatePresence mode="wait">
                {stage !== 3 ? (
                  <motion.div
                    key="stage-0-1-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-100 tracking-[0.2em] mb-6">
                      智领新程 AI通未来
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="text-red-200/80 text-lg md:text-xl tracking-[0.3em]"
                    >
                      武汉技术团队乔迁启新，以新智赴新程
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="stage-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <motion.h1
                      className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-100 tracking-[0.2em] mb-6"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      style={{
                        textShadow: "0 0 30px rgba(255, 200, 200, 0.8)",
                      }}
                    >
                      热烈祝贺武汉技术团队乔迁之喜
                    </motion.h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* 手掌区域 */}
            <AnimatePresence>
              {stage === 1 && (
                <motion.div
                  className="flex items-center justify-center -space-x-8 md:-space-x-12"
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  {/* 左手 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex items-center justify-center"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute rounded-full border-2 border-orange-300/70"
                          style={{ width: "100%", height: "100%" }}
                          initial={{ scale: 0.1, opacity: 0 }}
                          animate={{
                            scale: [0.1, 0.25, 0.4],
                            opacity: [0, 0.7, 0],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 1.2,
                          }}
                        />
                      ))}
                    </div>
                    <motion.img
                      src={handImages.left}
                      alt="左手掌"
                      className="w-56 h-72 md:w-64 md:h-80 object-contain relative z-10"
                      animate={{ scale: [0.9, 1.1, 0.9] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>

                  {/* 中间手 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative z-20 flex items-center justify-center -mt-5"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute rounded-full border-2 border-orange-300/80"
                          style={{ width: "100%", height: "100%" }}
                          initial={{ scale: 0.1, opacity: 0 }}
                          animate={{
                            scale: [0.1, 0.25, 0.4],
                            opacity: [0, 0.8, 0],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 1.2 + 0.2,
                          }}
                        />
                      ))}
                    </div>
                    <motion.img
                      src={handImages.center}
                      alt="中手掌"
                      className="w-56 h-72 md:w-64 md:h-80 object-contain relative z-10"
                      animate={{ scale: [0.9, 1.1, 0.9] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.3,
                      }}
                    />
                  </motion.div>

                  {/* 右手 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="relative flex items-center justify-center"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute rounded-full border-2 border-orange-300/70"
                          style={{ width: "100%", height: "100%" }}
                          initial={{ scale: 0.1, opacity: 0 }}
                          animate={{
                            scale: [0.1, 0.25, 0.4],
                            opacity: [0, 0.7, 0],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 1.2 + 0.4,
                          }}
                        />
                      ))}
                    </div>
                    <motion.img
                      src={handImages.right}
                      alt="右手掌"
                      className="w-56 h-72 md:w-64 md:h-80 object-contain relative z-10"
                      animate={{ scale: [0.9, 1.1, 0.9] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.6,
                      }}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 弹幕阶段的中央标题 */}
      <AnimatePresence>
        {stage === 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="z-10 text-center"
          >
            <motion.h1
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-100 tracking-wider px-4"
              style={{
                textShadow: "0 0 30px rgba(255, 200, 200, 0.5)",
              }}
            >
              智领新程 AI通未来
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
