const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

// 确保 public 目录存在
const publicDir = path.join(__dirname, "public");
const avatarsDir = path.join(publicDir, "avatars");
const handsDir = path.join(publicDir, "hands");

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
if (!fs.existsSync(avatarsDir)) {
  fs.mkdirSync(avatarsDir, { recursive: true });
}
if (!fs.existsSync(handsDir)) {
  fs.mkdirSync(handsDir, { recursive: true });
}

// 下载图片的函数
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(filepath);

    protocol
      .get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(
            new Error(`Failed to download ${url}: ${response.statusCode}`)
          );
          return;
        }
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve(filepath);
        });
      })
      .on("error", (err) => {
        fs.unlink(filepath, () => {}); // 删除失败的文件
        reject(err);
      });

    file.on("error", (err) => {
      fs.unlink(filepath, () => {}); // 删除失败的文件
      reject(err);
    });
  });
}

// 头像列表
const avatars = [
  { name: "felix", seed: "Felix" },
  { name: "lucy", seed: "Lucy" },
  { name: "max", seed: "Max" },
  { name: "lily", seed: "Lily" },
  { name: "jack", seed: "Jack" },
  { name: "sophie", seed: "Sophie" },
  { name: "oliver", seed: "Oliver" },
  { name: "emma", seed: "Emma" },
  { name: "leo", seed: "Leo" },
  { name: "mia", seed: "Mia" },
];

// 手掌图片
const hands = [
  {
    name: "right.png",
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/9ba92c431_.png",
  },
  {
    name: "center.png",
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/401e680b6_.png",
  },
  {
    name: "left.png",
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/bf4a14d05_.png",
  },
];

// 背景图片
const background = {
  name: "bg.png",
  url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929974325cb4a66d00a04cb/9d4258518_image.png",
};

async function downloadAll() {
  console.log("开始下载图片...\n");

  // 下载头像
  console.log("📥 下载头像图片 (10 张)...");
  for (const avatar of avatars) {
    const url = `https://api.dicebear.com/7.x/adventurer/svg?seed=${avatar.seed}`;
    const filepath = path.join(avatarsDir, `${avatar.name}.svg`);
    try {
      await downloadImage(url, filepath);
      console.log(`✅ ${avatar.name}.svg`);
    } catch (err) {
      console.error(`❌ 下载失败: ${avatar.name} - ${err.message}`);
    }
  }

  // 下载手掌图片
  console.log("\n📥 下载手掌图片 (3 张)...");
  for (const hand of hands) {
    const filepath = path.join(handsDir, hand.name);
    try {
      await downloadImage(hand.url, filepath);
      console.log(`✅ ${hand.name}`);
    } catch (err) {
      console.error(`❌ 下载失败: ${hand.name} - ${err.message}`);
    }
  }

  // 下载背景图片
  console.log("\n📥 下载背景图片 (1 张)...");
  const bgFilepath = path.join(publicDir, background.name);
  try {
    await downloadImage(background.url, bgFilepath);
    console.log(`✅ ${background.name}`);
  } catch (err) {
    console.error(`❌ 下载失败: ${background.name} - ${err.message}`);
  }

  console.log("\n✨ 所有图片下载完成！");
  console.log("\n📁 文件结构:");
  console.log("public/");
  console.log("  ├── avatars/ (10 个 SVG 头像)");
  console.log("  ├── hands/ (3 个手掌 PNG)");
  console.log("  └── bg.png (背景图片)");
}

downloadAll().catch((err) => {
  console.error("下载过程中出错:", err);
  process.exit(1);
});
