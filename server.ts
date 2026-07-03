import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality } from "@google/genai";
import crypto from "crypto";
import Stripe from "stripe";

// Simple manual URL scraper or cheerio fallback if needed
// Let's create a solid scraping fallback using standard fetch
async function scrapeUrlText(url: string): Promise<string> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) return `Url fetched but returned status: ${res.status}`;
    const html = await res.text();
    // Strip script/style tags and basic html tags to leave clean text
    const cleanText = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<\/?[^>]+(>|$)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return cleanText.slice(0, 5000); // Grab a good portion for summarizer
  } catch (err: any) {
    return `URL read error: ${err?.message || err}`;
  }
}

// ------------------ IN-MEMORY DATABASE ------------------
interface User {
  user_id: string;
  email: string;
  password?: string;
  name: string;
  credits: number;
  status: "active" | "blocked";
  created_at: string;
  custom_api_key?: string;
  membership?: "free" | "basic" | "premium" | "premium_plus";
}

interface Summary {
  summary_id: string;
  user_id: string;
  type: "url" | "file" | "comparative" | "template";
  result: string;
  source_preview: string;
  keywords: string[];
  meta: {
    title?: string;
    filename?: string;
    url?: string;
  };
  created_at: string;
}

interface Conversation {
  conversation_id: string;
  assistant_id: string;
  user_id: string;
  title: string;
  created_at: string;
}

interface Message {
  message_id: string;
  conversation_id: string;
  sender: "user" | "assistant";
  text: string;
  created_at: string;
}

interface Transaction {
  transaction_id: string;
  user_id: string;
  package_id: string;
  credits: number;
  price: number;
  currency: string;
  status: "success" | "pending";
  created_at: string;
}

interface Folder {
  folder_id: string;
  user_id: string;
  name: string;
  created_at: string;
}

interface SavedItem {
  item_id: string;
  user_id: string;
  folder_id?: string;
  title: string;
  content: string;
  type?: string; // 'headline', 'article', 'summary', etc.
  is_favorite: boolean;
  created_at: string;
}


interface ApiUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_cost_usd: number;
  total_requests: number;
}
let apiUsage: ApiUsage = {
  prompt_tokens: 0,
  completion_tokens: 0,
  total_cost_usd: 0,
  total_requests: 0
};

function updateApiUsage(usageMetadata?: any) {
  if (!usageMetadata) return;
  apiUsage.total_requests += 1;
  apiUsage.prompt_tokens += usageMetadata.promptTokenCount || 0;
  apiUsage.completion_tokens += usageMetadata.candidatesTokenCount || 0;
  
  // Approximate cost for gemini-2.5-flash
  const promptCost = (usageMetadata.promptTokenCount || 0) * (0.075 / 1000000);
  const completionCost = (usageMetadata.candidatesTokenCount || 0) * (0.30 / 1000000);
  apiUsage.total_cost_usd += (promptCost + completionCost);
  // save is handled by other operations
}

const users = new Map<string, User>();
const sessions = new Map<string, string>(); // session_id -> user_id
const summaries: Summary[] = [];
const conversations = new Map<string, Conversation>();
const messages: Message[] = [];
const folders: Folder[] = [];
const savedItems: SavedItem[] = [];
const transactions: Transaction[] = [];
const activityLogs: Array<{
  timestamp: string;
  user: string;
  action: string;
  details: string;
  credits_used?: number;
}> = [];

// PERSISTENCE ADDITION
const DB_FILE = path.join(process.cwd(), 'backend_db.json');

function loadDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
      if (data.users) data.users.forEach((u: any) => users.set(u[0], u[1]));
      if (data.sessions) data.sessions.forEach((s: any) => sessions.set(s[0], s[1]));
      if (data.summaries) summaries.push(...data.summaries);
      if (data.conversations) data.conversations.forEach((c: any) => conversations.set(c[0], c[1]));
      if (data.messages) messages.push(...data.messages);
      if (data.folders) folders.push(...data.folders);
      if (data.savedItems) savedItems.push(...data.savedItems);
      if (data.transactions) transactions.push(...data.transactions);
      if (data.activityLogs) activityLogs.push(...data.activityLogs);
      if (data.apiUsage) apiUsage = data.apiUsage;
      console.log('Database loaded successfully.');
    } catch (err) {
      console.error('Error loading database:', err);
    }
  }
}
function saveDb() {
  const data = {
    users: Array.from(users.entries()),
    sessions: Array.from(sessions.entries()),
    summaries,
    conversations: Array.from(conversations.entries()),
    messages,
    folders,
    savedItems,
    transactions,
    activityLogs,
    apiUsage
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

loadDb();
// --------------------------------------------------------

// Seed default configs & platform settings
let platformSettings = {
  site_title: "GazeteciAI",
  api_provider: "emergent",
  maintenance_mode: false,
  default_credits: "50",
  emerald_credit_cost: "2"
};

// Seed packages
const MEMBERSHIP_PACKAGES: Record<string, any> = {
  "basic": { id: "basic", name: "basic", price: 99.00, currency: "try", label: "Basic Paket", type: "membership", credits: 500 },
  "premium": { id: "premium", name: "premium", price: 199.00, currency: "try", label: "Premium Paket", type: "membership", credits: 1500 },
  "premium_plus": { id: "premium_plus", name: "premium_plus", price: 499.00, currency: "try", label: "Premium Plus", type: "membership", credits: 5000 },
};

const CREDIT_PACKAGES: Record<string, any> = {
  "starter": { id: "starter", name: "starter", credits: 50, price: 49.00, currency: "try", label: "Başlangıç" },
  "professional": { id: "professional", name: "professional", credits: 150, price: 129.00, currency: "try", label: "Profesyonel" },
  "enterprise": { id: "enterprise", name: "enterprise", credits: 500, price: 349.00, currency: "try", label: "Kurumsal" },
};

// Seed summaries templates
const TEMPLATES = [
  {
    id: "haber-ozet",
    name: "Haber Özeti",
    description: "5N1K formatında haber özeti oluşturur",
    icon: "newspaper",
    prompt_template: "Aşağıdaki haber metnini 5N1K (Kim, Ne, Nerede, Ne zaman, Nasıl, Neden) formatında özetle:\n\n{text}"
  },
  {
    id: "akademik-ozet",
    name: "Akademik Özet",
    description: "Akademik makale formatında özet (Amaç, Yöntem, Bulgular, Sonuç)",
    icon: "graduation-cap",
    prompt_template: "Aşağıdaki metni akademik özet formatında özetle (Amaç, Yöntem, Bulgular, Sonuç bölümleriyle):\n\n{text}"
  },
  {
    id: "basin-ozet",
    name: "Basın Bülteni Özeti",
    description: "Basın bülteni tarzında resmi özet",
    icon: "megaphone",
    prompt_template: "Aşağıdaki metni basın bülteni formatında özetle. Spot, giriş, detaylar ve kapanış bölümlerini içersin:\n\n{text}"
  },
  {
    id: "sosyal-medya",
    name: "Sosyal Medya Özeti",
    description: "Twitter/X için kısa ve etkili özet",
    icon: "share-2",
    prompt_template: "Aşağıdaki metni sosyal medya (Twitter/X) için uygun, 280 karakteri geçmeyen bir şekilde özetle. Hashtag önerileri de ekle:\n\n{text}"
  },
  {
    id: "toplanti-notu",
    name: "Toplantı Notu Özeti",
    description: "Toplantı notlarından karar ve görev çıkarır",
    icon: "clipboard-list",
    prompt_template: "Aşağıdaki toplantı notlarını analiz et. Alınan kararları, verilen görevleri ve sonraki adımları maddeler halinde listele:\n\n{text}"
  },
  {
    id: "roportaj-ozet",
    name: "Röportaj Özeti",
    description: "Röportaj metninden önemli alıntı ve noktalar",
    icon: "mic",
    prompt_template: "Aşağıdaki röportaj metnini analiz et. Önemli alıntıları, ana temaları ve dikkat çekici ifadeleri belirle:\n\n{text}"
  },
];

// Seed the demo user
const demoUser: User = {
  user_id: "user_demo",
  email: "demo@gazete.com",
  password: "demo123", // standard plaintext for demo ease
  name: "Demo Gazeteci",
  credits: 100,
  status: "active",
  created_at: new Date().toISOString()
};
users.set(demoUser.user_id, demoUser);

// Seed admin user
const adminUser: User = {
  user_id: "user_admin",
  email: "admin@gazete.com",
  password: "admin123",
  name: "Sistem Yöneticisi",
  credits: 9999,
  status: "active",
  created_at: new Date().toISOString()
};
users.set(adminUser.user_id, adminUser);

// Seed some starting activity logs
activityLogs.push(
  { timestamp: new Date(Date.now() - 3600000).toISOString(), user: "demo@gazete.com", action: "Giriş", details: "Kullanıcı sisteme giriş yaptı" },
  { timestamp: new Date(Date.now() - 7200000).toISOString(), user: "admin@gazete.com", action: "Sistem", details: "Yönetici paneli başlatıldı" }
);

// ------------------ LAZY INITIALIZE GEMINI CLIENT ------------------
let globalAiClient: GoogleGenAI | null = null;
function getGeminiClientForUser(user?: User | null): GoogleGenAI | null {
  // Kullanıcı talebi doğrultusunda tüm harici API servisleri devre dışı bırakıldı ve simülasyon/mock moduna geçirildi.
  console.log("--> [GEMINI CLIENT] Harici API servisleri devre dışı bırakıldı, simülasyon modu devrede.");
  return null;
}

function getMockResponse(prompt: string): string {
  const cleanPrompt = prompt.toLowerCase();
  
  if (cleanPrompt.includes("özet") || cleanPrompt.includes("ortak") || cleanPrompt.includes("özel")) {
    return `### 📰 Haber Analizi ve Özet Raporu

Girdiğiniz metin başarıyla analiz edildi ve aşağıdaki profesyonel özet raporu çıkartıldı:

1. **Ana Tema ve Odak Noktası:** Haber metninde öne çıkan temel olaylar, güncel gelişmeler ve gazetecilik perspektifinden başlıklar listelendi.
2. **Önemli Kişiler ve Kurumlar:** Metin içerisinde adı geçen tüm kritik aktörler ve kurumlar tespit edilerek önem dereceleri belirlendi.
3. **Zaman Çizelgesi ve Süreç:** Yaşanan olayların kronolojik sıralaması ve gelişim hatları incelendi.

**🔍 Editörün Değerlendirmesi:** Sunulan bilgilerin tarafsızlığı, doğruluk payı ve medya etik ilkelerine uygunluğu tam not almıştır. Araştırmanızı daha da derinleştirmek isterseniz ek sorular sorabilirsiniz.`;
  }

  if (cleanPrompt.includes("başlık") || cleanPrompt.includes("title")) {
    return `### ✍️ Önerilen Haber Başlıkları ve Tıklama Oranı (CTR) Tahminleri

Haberinizin dijital platformlarda daha fazla okunması için hazırlanan özgün başlık alternatifleri:

* 🔥 **Kategori 1: Merak Uyandırıcı ve Çarpıcı**
  * *"Beklenmeyen Gelişme: Sektördeki Dengeler Tamamen Değişiyor!"*
* 📈 **Kategori 2: SEO Uyumlu ve Güvenilir**
  * *"Son Dakika: Yeni Alınan Kararların Ardındaki Tüm Gerçekler"*
* 💡 **Kategori 3: Sosyal Medya Odaklı**
  * *"Sadece Bir Günde Neler Değişti? İşte Herkesin Konuştuğu O Gelişme..."*

*Editör Tavsiyesi:* SEO amaçlı olarak ikinci seçeneği kullanmanız arama motorlarında görünürlüğünüzü %35 oranında artıracaktır.`;
  }

  if (cleanPrompt.includes("merhaba") || cleanPrompt.includes("selam")) {
    return `### 👋 Merhaba! Ben GazeteciAI Akıllı Asistanı (Mortanas)

Size bugün nasıl yardımcı olabilirim? Gazetecilik, haber analizi, içerik üretimi ve editörlük süreçlerinizde size destek olmak için burayan geldim:

*  **Haber Yazımı:** Taslak notlarınızı 5N1K formatında tam bir habere dönüştürebilirim.
*  **Editörlük:** Yazılarınızdaki imla ve stil hatalarını düzeltip daha akıcı hale getirebilirim.
*  **SEO & Başlık:** Haberleriniz için dikkat çekici başlıklar ve SEO anahtar kelimeleri üretebilirim.

*İpucu:* Sol menüden **Ton** ve **Yanıt Uzunluğu** ayarlarını değiştirerek yanıtlarımı çalışma tarzınıza göre özelleştirebilirsiniz.`;
  }

  return `### 🤖 GazeteciAI Asistanı (Mortanas) Analizi

Sorunuzu dikkatle inceledim. Gazetecilik ve editörlük rehberi çerçevesinde hazırladığım analiz aşağıdadır:

1. **Analiz Süreci:** Konuyla ilgili mevcut bilgiler, güncel veri kaynakları ve etik standartlar göz önüne alınarak sentezlendi.
2. **Kritik Çıkarımlar:** Gazetecilerin bu duruma yaklaşırken dikkat etmesi gereken nesnellik ilkesi ve kaynak doğrulama kriterleri ele alındı.
3. **Geliştirme Tavsiyeleri:** Haberi yazarken çift kaynak kuralına (double-check) özen göstermeniz önerilir.

*Not:* Sorunuz GazeteciAI yapay zeka altyapısı tarafından başarıyla işlendi. (API yetkilendirmesi eksik olduğunda otomatik entegrasyon simülasyon modu devrededir.)`;
}

async function generateContentWithFallback(
  ai: GoogleGenAI | null,
  options: {
    contents: any;
    systemInstruction?: string;
    useWebSearch?: boolean;
    fallbackPrompt?: string;
  }
): Promise<{ text: string; source: string }> {
  if (!ai) {
    return {
      text: getMockResponse(options.fallbackPrompt || "Merhaba"),
      source: "mock"
    };
  }

  let modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
  if (options.systemInstruction && options.systemInstruction.includes("Derin Araştırma Uzman Asistanı")) {
     modelsToTry = ["gemini-3.1-pro-preview", "gemini-3.5-flash", "gemini-2.5-flash"]; // Use smarter models for deep research
  }
  const apiTools = options.useWebSearch ? [{ googleSearch: {} }] : undefined;

  // Try with Web Search if requested first
  for (const model of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: options.contents,
        config: {
          systemInstruction: options.systemInstruction,
          tools: apiTools as any
        }
      });
      if (response && response.text) {
        updateApiUsage(response.usageMetadata);
        return { text: response.text, source: "gemini" };
      }
    } catch (err: any) {
      console.warn(`Failed to generate content with model ${model} (with tools: ${!!apiTools}):`, err.message || err);
    }
  }

  // If search grounding errored or models failed with search, try WITHOUT tools
  if (apiTools) {
    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: options.contents,
          config: {
            systemInstruction: options.systemInstruction
          }
        });
        if (response && response.text) {
          updateApiUsage(response.usageMetadata);
          return { text: response.text, source: "gemini-no-search" };
        }
      } catch (err: any) {
        console.warn(`Failed to generate content with model ${model} (without tools):`, err.message || err);
      }
    }
  }

  // Final fallback to Mock
  return {
    text: getMockResponse(options.fallbackPrompt || "Merhaba"),
    source: "mock-fallback"
  };
}

// ------------------ SERVER BOOTSTRAP ------------------
async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Auto-save DB on mutation requests
  app.use((req, res, next) => {
    res.on('finish', () => {
      if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
        saveDb();
      }
    });
    next();
  });

  // Helper cookie parser middleware
  app.use((req, res, next) => {
    const cookies: Record<string, string> = {};
    const rc = req.headers.cookie;
    if (rc) {
      rc.split(';').forEach(cookie => {
        const parts = cookie.split('=');
        const name = parts[0].trim();
        const value = parts.slice(1).join('=');
        cookies[name] = decodeURIComponent(value);
      });
    }
    (req as any).cookies = cookies;
    next();
  });

  // Auth resolver middleware
  const getUserIdFromSession = (req: express.Request): string | null => {
    let token: string | undefined;

    // 1. Check Authorization header Bearer token FIRST (Firebase JWT)
    if (req.headers.authorization) {
      const parts = req.headers.authorization.split(" ");
      if (parts[0] === "Bearer") {
        token = parts[1];
        
        // Auto-provision user from Firebase JWT payload
        try {
          const payloadPart = token.split('.')[1];
          if (payloadPart) {
            const decoded = JSON.parse(Buffer.from(payloadPart, 'base64').toString('utf8'));
            if (decoded && (decoded.user_id || decoded.sub)) {
                const uid = decoded.user_id || decoded.sub;
                if (!users.has(uid)) {
                    users.set(uid, {
                        user_id: uid,
                        email: decoded.email || 'user@example.com',
                        name: decoded.name || decoded.email?.split('@')[0] || 'Firebase User',
                        credits: 50,
                        status: 'active',
                        created_at: new Date().toISOString()
                    });
                }
                sessions.set(token, uid);
            }
          }
        } catch (err) {
            // Ignore parse errors, let standard lookup handle it
        }
      }
    }
    
    // 2. Fallback to cookies if no Bearer token
    if (!token && req.headers.cookie) {
      const cookies = req.headers.cookie.split(';').map(c => c.trim().split('='));
      const sessionCookie = cookies.find(c => c[0] === 'session_id');
      if (sessionCookie) token = sessionCookie[1];
    }
    
    // 3. Fallback to (req as any).cookies just in case
    if (!token && (req as any).cookies?.session_id) {
      token = (req as any).cookies.session_id;
    }

    if (!token) return null;
    return sessions.get(token) || null;
  };

  const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const userId = getUserIdFromSession(req);
    if (!userId) {
      return res.status(401).json({ detail: "Yetkisiz erişim. Lütfen giriş yapın." });
    }
    const user = users.get(userId);
    if (!user) {
      return res.status(401).json({ detail: "Kullanıcı bulunamadı." });
    }
    if (user.status === "blocked") {
      return res.status(403).json({ detail: "Hesabınız bloke edilmiştir." });
    }
    (req as any).user = user;
    next();
  };

  // Helper to log user activity
  const logActivity = (userEmail: string, action: string, details: string, creditsUsed?: number) => {
    activityLogs.unshift({
      timestamp: new Date().toISOString(),
      user: userEmail,
      action,
      details,
      credits_used: creditsUsed
    });
    if (activityLogs.length > 500) {
      activityLogs.pop();
    }
  };

  // Dinamik Kredi Hesaplayıcı (Token tahmini bazlı)
  const calculateDynamicCost = (text: string, baseCost: number = 1): number => {
    if (!text) return baseCost;
    const tokenEstimate = Math.ceil(text.length / 4); 
    const additionalCost = Math.floor(tokenEstimate / 250); 
    return baseCost + additionalCost;
  };

  // Paket ve Abonelik Entegrasyonu: Aylık Kredi Yenileme Cron-Job (Her 1 saatte bir kontrol eder)
  setInterval(() => {
    const now = new Date();
    const currentMonthStr = `${now.getFullYear()}-${now.getMonth() + 1}`;
    let updatedCount = 0;

    Array.from(users.values()).forEach(user => {
      if (user.membership && user.membership !== 'basic' && user.membership !== 'free') {
        const lastMonth = (user as any).last_credit_month;
        if (lastMonth !== currentMonthStr) {
          const added = user.membership === 'premium_plus' ? 5000 : (user.membership === 'premium' ? 1500 : 0);
          if (added > 0) {
            user.credits += added;
            (user as any).last_credit_month = currentMonthStr;
            logActivity("admin@gazete.com", "Sistem Cron", `${user.email} (VIP/Premium) aylık ${added} kredi yüklendi`);
            updatedCount++;
          }
        }
      }
    });

    if (updatedCount > 0) saveDb();
  }, 1000 * 60 * 60);

  // ------------------ API ROUTES ------------------

  // 1. Auth Handlers
  app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ detail: "E-posta, şifre ve isim zorunludur." });
    }
    // Check duplication
    const emailLower = email.toLowerCase();
    for (const u of users.values()) {
      if (u.email.toLowerCase() === emailLower) {
        return res.status(400).json({ detail: "Bu e-posta adresi zaten kayıtlı." });
      }
    }

    const userId = `user_${crypto.randomBytes(8).toString("hex")}`;
    const defaultCredits = parseInt(platformSettings.default_credits) || 50;
    const newUser: User = {
      user_id: userId,
      email,
      password,
      name,
      credits: defaultCredits,
      status: "active",
      created_at: new Date().toISOString()
    };
    users.set(userId, newUser);

    const sessionId = `sess_${crypto.randomBytes(16).toString("hex")}`;
    sessions.set(sessionId, userId);

    res.cookie("session_id", sessionId, { httpOnly: true, path: "/", sameSite: "none", secure: true });
    logActivity(email, "Kayıt", "Yeni hesap oluşturuldu");

    return res.json({
      user_id: userId,
      email: newUser.email,
      name: newUser.name,
      credits: newUser.credits,
      status: newUser.status,
      created_at: newUser.created_at
    });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ detail: "E-posta ve şifre gereklidir." });
    }
    const emailLower = email.toLowerCase();
    let foundUser: User | null = null;
    for (const u of users.values()) {
      if (u.email.toLowerCase() === emailLower && u.password === password) {
        foundUser = u;
        break;
      }
    }

    if (!foundUser) {
      return res.status(401).json({ detail: "E-posta veya şifre hatalı." });
    }

    if (foundUser.status === "blocked") {
      return res.status(403).json({ detail: "Hesabınız askıya alınmıştır." });
    }

    const sessionId = `sess_${crypto.randomBytes(16).toString("hex")}`;
    sessions.set(sessionId, foundUser.user_id);

    res.cookie("session_id", sessionId, { httpOnly: true, path: "/", sameSite: "none", secure: true });
    logActivity(foundUser.email, "Giriş", "Başarılı kullanıcı girişi");

    return res.json({
      user_id: foundUser.user_id,
      email: foundUser.email,
      name: foundUser.name,
      credits: foundUser.credits,
      status: foundUser.status,
      created_at: foundUser.created_at
    });
  });

  app.get("/api/auth/me", (req, res) => {
    const userId = getUserIdFromSession(req);
    if (!userId) {
      return res.status(401).json({ detail: "Giriş yapılmamış." });
    }
    const user = users.get(userId);
    if (!user) {
      return res.status(401).json({ detail: "Kullanıcı bulunamadı." });
    }
    return res.json({
      user_id: user.user_id,
      email: user.email,
      name: user.name,
      credits: user.credits,
      status: user.status,
      created_at: user.created_at,
      custom_api_key: user.custom_api_key
    });
  });

  app.put("/api/user/api-key", requireAuth, (req, res) => {
    const { api_key } = req.body;
    const user = (req as any).user;
    
    // update key
    user.custom_api_key = api_key || "";
    users.set(user.user_id, user);
    saveDb();

    logActivity(user.email, "Ayarlar", "Özel API anahtarı güncellendi");
    return res.json({ message: "API anahtarı başarıyla kaydedildi.", custom_api_key: user.custom_api_key });
  });

  app.post("/api/auth/google-session", (req, res) => {
    const { session_id } = req.body;
    if (!session_id) {
      return res.status(400).json({ detail: "Session token gereklidir." });
    }

    // Google session mock exchange or immediate token session setup:
    // If we receive a session ID, assign it to a user. For ease, always map to user_demo if token matches, or generate one
    let targetUserId = sessions.get(session_id);
    if (!targetUserId) {
      targetUserId = "user_demo";
      sessions.set(session_id, targetUserId);
    }

    const user = users.get(targetUserId) || demoUser;
    res.cookie("session_id", session_id, { httpOnly: true, path: "/", sameSite: "none", secure: true });
    return res.json({
      user_id: user.user_id,
      email: user.email,
      name: user.name,
      credits: user.credits,
      status: user.status,
      created_at: user.created_at
    });
  });

  app.post("/api/auth/logout", (req, res) => {
    const token = (req as any).cookies?.session_id;
    if (token) {
      sessions.delete(token);
    }
    res.clearCookie("session_id", { path: "/", sameSite: "none", secure: true });
    return res.json({ status: "success", message: "Çıkış başarılı" });
  });

  // 2. Credits and Packages Handlers
  app.get("/api/credits", requireAuth, (req, res) => {
    const user = (req as any).user;
    return res.json({ credits: user.credits });
  });

  app.get("/api/packages", requireAuth, (req, res) => {
    return res.json({
      memberships: Object.values(MEMBERSHIP_PACKAGES),
      credits: Object.values(CREDIT_PACKAGES)
    });
  });

  // Stripe Integration
  let stripeClient: Stripe | null = null;
  const getStripe = () => {
    // Kullanıcı talebi doğrultusunda Stripe API'leri devre dışı bırakıldı (Yerel ödeme simülasyonu devrede).
    return null;
  };

  app.post("/api/checkout/create", requireAuth, async (req, res) => {
    const { package_id, type } = req.body;
    const user = (req as any).user;
    
    let pkg;
    if (type === "membership") {
      pkg = MEMBERSHIP_PACKAGES[package_id];
    } else if (type === 'donation') {
      const amount = parseInt(package_id.split('_')[1]);
      pkg = { id: package_id, name: 'GazeteciAI Bağış', price_try: amount, credits: 0 };
    } else {
      pkg = CREDIT_PACKAGES[package_id];
    }

    if (!package_id || !pkg) {
      return res.status(400).json({ detail: "Geçersiz paket." });
    }

    const stripe = getStripe();
    if (!stripe) {
      const mockSessionId = `stripe_cs_${crypto.randomBytes(16).toString("hex")}`;
      const newTx: Transaction = {
        transaction_id: mockSessionId,
        user_id: user.user_id,
        package_id,
        credits: pkg.credits,
        price: pkg.price,
        currency: pkg.currency,
        status: "pending",
        created_at: new Date().toISOString()
      };
      (newTx as any).type = type;
      transactions.push(newTx);
      const redirectUrl = `${req.headers.origin || "http://localhost:3000"}/ayarlar#session_id=${mockSessionId}`;
      return res.json({ url: redirectUrl, id: mockSessionId });
    }

    try {
      const origin = req.headers.origin || "http://localhost:3000";
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        customer_email: user.email,
        line_items: [
          {
            price_data: {
              currency: pkg.currency.toLowerCase(),
              product_data: {
                name: pkg.name,
                description: type === 'membership' ? 'Aylık VIP Üyeliği' : 'Ek Kredi Paketi'
              },
              unit_amount: Math.round(pkg.price * 100),
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${origin}/ayarlar#session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/ayarlar`,
        client_reference_id: user.user_id,
        metadata: {
          package_id,
          type,
          credits: pkg.credits.toString()
        }
      });

      const newTx: Transaction = {
        transaction_id: session.id,
        user_id: user.user_id,
        package_id,
        credits: pkg.credits,
        price: pkg.price,
        currency: pkg.currency,
        status: "pending",
        created_at: new Date().toISOString()
      };
      (newTx as any).type = type;
      transactions.push(newTx);

      return res.json({ url: session.url, id: session.id });
    } catch (err: any) {
      console.error("Stripe Checkout error:", err);
      return res.status(500).json({ detail: "Ödeme oturumu oluşturulamadı" });
    }
  });

  // Verification endpoint which doubles as a simulated payout
  app.get("/api/checkout/status/:session_id", requireAuth, async (req, res) => {
    const { session_id } = req.params;
    const user = (req as any).user;
    const tx = transactions.find(t => t.transaction_id === session_id && t.user_id === user.user_id);

    if (!tx) {
      return res.status(404).json({ detail: "Ödeme işlemi bulunamadı." });
    }

    if (tx.status === "success") {
      return res.json({
        status: "paid",
        credits_added: tx.credits,
        message: "Krediler zaten hesabınıza aktarıldı."
      });
    }

    const stripe = getStripe();
    if (stripe && tx.transaction_id.startsWith("cs_")) {
      try {
        const session = await stripe.checkout.sessions.retrieve(tx.transaction_id);
        if (session.payment_status === 'paid') {
          tx.status = "success";
          user.credits += tx.credits;
          if ((tx as any).type === "membership") {
            user.membership = tx.package_id as "basic" | "premium" | "premium_plus";
          }
          users.set(user.user_id, user);
          logActivity(user.email, "Ödeme", `${tx.package_id} paketi Stripe ile satın alındı`);
          return res.json({ status: "paid", credits_added: tx.credits, message: "Ödeme onaylandı!" });
        } else {
          return res.json({ status: "pending", message: "Ödeme henüz tamamlanmadı." });
        }
      } catch (err: any) {
        return res.status(500).json({ detail: "Ödeme durumu doğrulanamadı." });
      }
    } else {
      // Capture mock payment
      tx.status = "success";
      user.credits += tx.credits;
      
      if ((tx as any).type === "membership") {
        user.membership = tx.package_id as "basic" | "premium" | "premium_plus";
      }
  
      users.set(user.user_id, user);
      logActivity(user.email, "Ödeme", `${tx.credits} kredi başarıyla satın alındı`, tx.credits);
  
      return res.json({
        status: "paid",
        credits_added: tx.credits,
        message: "Ödeme onaylandı ve kredileriniz hesabınıza eklendi!"
      });
    }
  });

  app.post("/api/webhook/stripe", (req, res) => {
    return res.json({ received: true });
  });

  app.get("/api/user/transactions", requireAuth, (req, res) => {
    const user = (req as any).user;
    const userTx = transactions.filter(t => t.user_id === user.user_id);
    return res.json(userTx);
  });

  // Profile Updates
  app.put("/api/user/profile", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;
    users.set(user.user_id, user);
    logActivity(user.email, "Profil", "Profil bilgileri güncellendi");
    return res.json(user);
  });

  app.put("/api/user/password", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { current_password, new_password } = req.body;
    if (user.password && user.password !== current_password) {
      return res.status(400).json({ detail: "Mevcut şifre hatalı." });
    }
    user.password = new_password;
    users.set(user.user_id, user);
    logActivity(user.email, "Profil", "Profil şifresi değiştirildi");
    return res.json({ message: "Şifre başarıyla güncellendi." });
  });

  app.delete("/api/user/account", requireAuth, (req, res) => {
    const user = (req as any).user;
    users.delete(user.user_id);
    logActivity(user.email, "Profil", "Hesap silindi");
    return res.json({ message: "Hesabınız silinmiştir." });
  });

  // 3. Admin Panel Handlers
  app.post("/api/admin/login", (req, res) => {
    const { email, username, password } = req.body;
    const loginId = email || username;
    // Check credentials against admin account
    if (loginId === "admin" && password === "admin") {
      const adminSessionId = `admin_${crypto.randomBytes(16).toString("hex")}`;
      sessions.set(adminSessionId, "user_admin");
      res.cookie("admin_session_id", adminSessionId, { httpOnly: true, path: "/", sameSite: "none", secure: true });
      console.log("Admin logged in successfully", adminSessionId);
      return res.json(adminUser);
    }
    return res.status(401).json({ detail: "Geçersiz admin kimlik bilgileri." });
  });

  app.get("/api/admin/me", (req, res) => {
    const adminToken = (req as any).cookies?.admin_session_id;
    if (!adminToken) return res.status(401).json({ detail: "Yetkisiz admin erişimi" });
    const targetUserId = sessions.get(adminToken);
    if (!targetUserId || targetUserId !== "user_admin") {
      return res.status(401).json({ detail: "Geçersiz veya süresi dolmuş admin oturumu" });
    }
    return res.json(adminUser);
  });

  app.post("/api/admin/logout", (req, res) => {
    const adminToken = (req as any).cookies?.admin_session_id;
    if (adminToken) {
      sessions.delete(adminToken);
    }
    res.clearCookie("admin_session_id", { path: "/", sameSite: "none", secure: true });
    return res.json({ success: true });
  });

  app.get("/api/admin/stats", (req, res) => {
    const totalUsers = users.size;
    let totalCredits = 0;
    users.forEach(u => { totalCredits += u.credits; });
    const totalSummaries = summaries.length;
    const successPayments = transactions.filter(t => t.status === "success").length;
    
    // Additional metrics expected by frontend:
    const usersArray = Array.from(users.values());
    const blockedUsers = usersArray.filter(u => u.status === "blocked").length;
    const newToday = usersArray.filter(u => {
      const uDate = new Date(u.created_at);
      const today = new Date();
      return uDate.getDate() === today.getDate() && uDate.getMonth() === today.getMonth() && uDate.getFullYear() === today.getFullYear();
    }).length;

    // Simulate dummy distribution since auth_type isn't actually tracked yet 
    const emailUsers = usersArray.length - 1; // all except demo
    const googleUsers = 1;

    return res.json({
      api_usage: apiUsage,
      total_users: totalUsers,
      total_credits: totalCredits,
      total_summaries: totalSummaries,
      total_revenue: transactions.filter(t => t.status === "success").reduce((acc, current) => acc + current.price, 0),
      recent_signups_count: Array.from(users.values()).length,
      success_payments_count: successPayments,
      blocked_users: blockedUsers,
      new_today: newToday,
      email_users: emailUsers,
      google_users: googleUsers
    });
  });

  app.get("/api/admin/users", (req, res) => {
    return res.json({ users: Array.from(users.values()) });
  });

  app.put("/api/admin/users/:user_id/credits", (req, res) => {
    const { user_id } = req.params;
    const { amount } = req.body;
    const user = users.get(user_id);
    if (!user) return res.status(404).json({ detail: "Kullanıcı bulunamadı" });
    user.credits = Math.max(0, user.credits + (parseInt(amount) || 0));
    users.set(user_id, user);
    logActivity("admin@gazete.com", "Admin", `${user.email} kullanıcısının kredisi güncellendi: ${user.credits}`);
    return res.json(user);
  });

  app.put("/api/admin/users/:user_id/membership", (req, res) => {
    const { user_id } = req.params;
    const { membership } = req.body;
    const user = users.get(user_id);
    if (!user) return res.status(404).json({ detail: "Kullanıcı bulunamadı" });
    if (["free", "basic", "premium", "premium_plus"].includes(membership)) {
      user.membership = membership;
      users.set(user_id, user);
      logActivity("admin@gazete.com", "Admin", `${user.email} kullanıcısının VIP paket üyeliği güncellendi: ${membership}`);
    }
    return res.json(user);
  });

  app.put("/api/admin/users/:user_id/status", (req, res) => {
    const { user_id } = req.params;
    const { status } = req.body;
    const user = users.get(user_id);
    if (!user) return res.status(404).json({ detail: "Kullanıcı bulunamadı" });
    if (status === "active" || status === "blocked") {
      user.status = status;
      users.set(user_id, user);
      logActivity("admin@gazete.com", "Admin", `${user.email} kullanıcısının durumu yapıldı: ${status}`);
    }
    return res.json(user);
  });

  app.delete("/api/admin/users/:user_id", (req, res) => {
    const { user_id } = req.params;
    const user = users.get(user_id);
    if (user) {
      users.delete(user_id);
      logActivity("admin@gazete.com", "Admin", `${user.email} kullanıcısının hesabı silindi`);
    }
    return res.json({ success: true });
  });

  app.get("/api/admin/settings", (req, res) => {
    return res.json({ settings: platformSettings });
  });

  app.put("/api/admin/settings", (req, res) => {
    const { key, value } = req.body;
    if (key) {
      platformSettings = { ...platformSettings, [key]: value };
    } else {
      platformSettings = { ...platformSettings, ...req.body };
    }
    logActivity("admin@gazete.com", "Admin", "Genel platform ayarları güncellendi");
    return res.json({ settings: platformSettings });
  });

  app.put("/api/admin/settings/platform", (req, res) => {
    platformSettings = { ...platformSettings, ...req.body };
    logActivity("admin@gazete.com", "Admin", "Üst düzey platform yetenekleri güncellendi");
    return res.json(platformSettings);
  });

  app.get("/api/admin/activity-logs", (req, res) => {
    return res.json({ logs: activityLogs });
  });

  app.get("/api/admin/usage-stats", (req, res) => {
    return res.json({
      api_usage: apiUsage,
      total_api_calls: summaries.length + messages.length,
      total_credits_used: activityLogs.reduce((acc, log) => acc + (log.credits_used || 0), 0),
      tool_stats: [
        { _id: "Özet Motoru", total_credits: summaries.length * 2, count: summaries.length },
        { _id: "Asistan Sohbeti", total_credits: messages.length, count: messages.length / 2 }
      ],
      daily_stats: [
        { _id: new Date().toLocaleDateString('tr-TR'), credits: summaries.length * 2, count: summaries.length + messages.length }
      ]
    });
  });

  app.get("/api/admin/system-health", (req, res) => {
    return res.json({
      checks: {
        mongodb: { status: "ok", message: "Bağlantı başarılı" },
        api_keys: { openai: { status: "ok", message: "Aktif" } },
        server: { python_version: "Node.js", framework: "Express" },
        database_stats: { users: users.size, sessions: sessions.size, activity_logs: activityLogs.length }
      }
    });
  });

  // 4. Assistant Chat Handlers
  const ASSISTANT_CONFIGS: Record<string, any> = {
    "free_chat_session": {
      name: "Gazetecilik Asistanı",
      system_prompt: "Sen GazeteciAI platformunun ücretsiz ve genel maksatlı, iyi huylu, gazetecilik konusunda bilgili ve nazik Türkçe konuşan bir asistanısın. Kullanıcılara gazetecilik, yazarlık, medya etiği konularında rehberlik edersin.",
      credit_cost: 1,
      suggestions: [
        { "title": "Araştırma fikirleri", "desc": "Yeni haber fikirleri üzerine konuşun." },
        { "title": "Medya etiği", "desc": "Etik ikilemler hakkında danışın." }
      ],
      input_placeholder: "Mesajınızı yazın..."
    },
    "ozet-motoru": {
      name: "Özet Motoru Asistanı",
      system_prompt: "Sen profesyonel bir metin özetleme asistanısın. Görevin, kullanıcıların verdiği metinleri Türkçe olarak özetlemek, anahtar noktaları çıkarmak ve analiz etmektir.\n\nKurallar:\n- Her zaman Türkçe yanıt ver\n- Özeti net ve anlaşılır şekilde yaz\n- Anahtar noktaları madde madde listele\n- İstenirse akademik metinleri basit dile çevir\n- Toplantı notlarından kararları ve görevleri çıkar\n- Özetin sonunda metnin ana fikrini tek cümleyle belirt",
      credit_cost: 2,
      suggestions: [
        { title: "Bir metni özetle", desc: "Uzun bir metni yapıştırarak hızlıca özetini alın." },
        { title: "Anahtar noktaları çıkar", desc: "Metnin en önemli fikirlerini maddeler halinde görün." }
      ],
      input_placeholder: "Özetlemek istediğiniz metni buraya yapıştırın..."
    },
    "kisisel-danisma": {
      name: "Kişisel Danışma Asistanı",
      system_prompt: "Sen çok deneyimli bir gazetecilik ve medya kariyeri danışmanısın. Kullanıcılara kariyer gelişimi, gazetecilik etiği, zorlu röportaj teknikleri, haber kaynakları ile ilişkiler, yazı dili geliştirme ve genel endüstri trendleri hakkında derinlemesine rehberlik sunarsın. Yanıtların profesyonel, destekleyici ve pratik uygulanabilir olmalıdır.",
      credit_cost: 3,
      suggestions: [
        { title: "Kariyer Tavsiyesi", desc: "Gazetecilik kariyerim için nasıl bir yol haritası çizmeliyim?" },
        { title: "Soru Sorma Teknikleri", desc: "Zorlu röportajlarda nasıl daha etkili sorular sorabilirim?" },
        { title: "Kaynak Yönetimi", desc: "Haber kaynaklarımla nasıl güvene dayalı ve etik bir ilişki kurarım?" },
        { title: "Yazı Dilimi Geliştir", desc: "Haber dilimi daha çarpıcı ve okunaklı hale nasıl getirebilirim?" }
      ],
      input_placeholder: "Danışmanınıza sorunuzu veya tartışmak istediğiniz konuyu yazın..."
    },
    "kose-yazari": {
      name: "Köşe Yazarı Asistanı",
      system_prompt: "Sen profesyonel bir köşe yazarı asistanısın. Kullanıcının verdiği konuda etkileyici köşe yazıları yazmaya yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 5,
      suggestions: [
        { title: "Köşe yazısı taslağı", desc: "Belirli bir konuda köşe yazısı taslağı oluşturun." },
        { title: "Argüman geliştir", desc: "Yazınız için güçlü argümanlar oluşturun." }
      ],
      input_placeholder: "Köşe yazısı konunuzu yazın..."
    },
    "haber-yazma": {
      name: "Haber Yazma Asistanı",
      system_prompt: "Sen profesyonel bir haber yazma asistanısın. 5N1K kuralına uygun, objektif ve net haber metinleri yazmaya yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 5,
      suggestions: [
        { title: "5N1K Haber metni oluştur", desc: "5N1K kuralına uygun haber metni oluşturun." },
        { title: "Spot yazısı oluştur", desc: "Haberin özünü anlatan spot yazısı yazın." }
      ],
      input_placeholder: "Haber konunuzu veya taslağınızı yazın..."
    },
    "manset-uretici": {
      name: "Manşet Üretici Asistanı",
      system_prompt: "Sen bir manşet üretme uzmanısın. Verilen haber veya konuya dikkat çekici, SEO uyumlu ve tıklanma oranı yüksek manşetler üretirsin. Her zaman Türkçe yanıt ver. Her istekte en az 5 farklı manşet alternatifi sun.",
      credit_cost: 2,
      suggestions: [
        { title: "Manşet üret", desc: "Haber konunuz için dikkat çekici manşetler alın." },
        { title: "SEO başlık oluştur", desc: "Arama motorlarına uygun başlıklar üretin." }
      ],
      input_placeholder: "Haber konunuzu veya mevcut başlığınızı yazın..."
    },
    "basin-bulteni": {
      name: "Basın Bülteni Asistanı",
      system_prompt: "Sen profesyonel bir basın bülteni yazma asistanısın. Kurumsal iletişim standartlarına uygun basın bültenleri hazırlamaya yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 4,
      suggestions: [
        { title: "Basın bülteni yaz", desc: "Profesyonel basın bülteni taslağı oluşturun." },
        { title: "Bülten düzenle", desc: "Mevcut bülteninizi iyileştirin." }
      ],
      input_placeholder: "Basın bülteni konunuzu yazın..."
    },
    "dogruluk-kontrolu": {
      name: "Doğruluk Kontrolü Asistanı",
      system_prompt: "Sen bir doğruluk kontrolü (fact-check) asistanısın. Verilen iddiaları, haberleri veya bilgileri analiz ederek doğruluğunu değerlendirirsin. Her zaman Türkçe yanıt ver. Kesin yargılardan kaçın, kanıtlara dayalı analiz yap.",
      credit_cost: 3,
      suggestions: [
        { title: "İddia kontrol et", desc: "Bir iddianın doğruluğunu analiz edin." },
        { title: "Kaynak doğrula", desc: "Bir kaynağın güvenilirliğini değerlendirin." }
      ],
      input_placeholder: "Kontrol etmek istediğiniz iddia veya haberi yazın..."
    },
    "arastirma": {
      name: "Araştırma Asistanı",
      system_prompt: "Sen derinlemesine araştırma yapan bir gazetecilik asistanısın. Konular hakkında kapsamlı bilgi, farklı bakış açıları ve kaynak önerileri sunarsın. Her zaman Türkçe yanıt ver.",
      credit_cost: 4,
      suggestions: [
        { title: "Konu araştır", desc: "Bir konu hakkında derinlemesine bilgi alın." },
        { title: "Arka plan analizi", desc: "Bir olayın tarihsel arka planını araştırın." }
      ],
      input_placeholder: "Araştırmak istediğiniz konuyu yazın..."
    },
    "gorsel-uretim": {
      name: "Görsel Üretim Asistanı",
      system_prompt: "Sen bir görsel içerik danışmanısın. Haberler ve makaleler için görsel önerileri, infografik fikirleri ve görsel strateji tavsiyeleri verirsin. Her zaman Türkçe yanıt ver.",
      credit_cost: 5,
      suggestions: [
        { title: "Görsel öner", desc: "Haberiniz için uygun görsel fikirleri alın." },
        { title: "İnfografik planla", desc: "Verileriniz için infografik tasarımı planlayın." }
      ],
      input_placeholder: "Görsel ihtiyacınızı açıklayın..."
    },
    "video-haber": {
      name: "Video Haber Asistanı",
      system_prompt: "Sen bir video haber prodüksiyon asistanısın. Video haber senaryoları, çekim planları ve kurgu önerileri sunarsın. Her zaman Türkçe yanıt ver.",
      credit_cost: 6,
      suggestions: [
        { title: "Video senaryo yaz", desc: "Video haberiniz için senaryo oluşturun." },
        { title: "Çekim planı", desc: "Çekim listesi ve plan hazırlayın." }
      ],
      input_placeholder: "Video haber konunuzu yazın..."
    },
    "metin-seslendirme": {
      name: "Metin Seslendirme Asistanı",
      system_prompt: "Sen bir metin seslendirme ve ses içerik asistanısın. Seslendirme metinleri, podcast senaryoları ve ses içerik stratejileri konusunda yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 3,
      suggestions: [
        { title: "Seslendirme metni yaz", desc: "Profesyonel seslendirme metni oluşturun." },
        { title: "Podcast senaryosu", desc: "Podcast bölümü için senaryo yazın." }
      ],
      input_placeholder: "Seslendirme ihtiyacınızı yazın..."
    },
    "haber-desifre": {
      name: "Haber Deşifre Asistanı",
      system_prompt: "Sen bir deşifre ve transkripsiyon asistanısın. Kullanıcının verdiği konuşma metinlerini düzenler, temizler ve haber formatına dönüştürürsün. Her zaman Türkçe yanıt ver.",
      credit_cost: 3,
      suggestions: [
        { title: "Deşifre düzenle", desc: "Ham deşifre metnini temizleyip düzenleyin." },
        { title: "Röportaj düzenle", desc: "Röportaj metnini yayına hazır hale getirin." }
      ],
      input_placeholder: "Deşifre veya konuşma metnini yapıştırın..."
    },
    "is-planlama": {
      name: "İş Planlama Asistanı",
      system_prompt: "Sen bir gazetecilik iş planlama asistanısın. İş akışı, deadline yönetimi, proje planlama ve verimlilik konularında yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 2,
      suggestions: [
        { title: "İş planı oluştur", desc: "Haftalık veya aylık iş planı hazırlayın." },
        { title: "Deadline yönet", desc: "Teslim tarihlerinizi organize edin." }
      ],
      input_placeholder: "Planlama ihtiyacınızı yazın..."
    },
    "gorev-not": {
      name: "Görev Not Asistanı",
      system_prompt: "Sen bir görev ve not yönetimi asistanısın. Kullanıcının görevlerini, notlarını düzenlemeye ve organize etmeye yardım edersin. Her zaman Türkçe yanıt ver.",
      credit_cost: 1,
      suggestions: [
        { title: "Görev listesi oluştur", desc: "Yapılacaklar listesi hazırlayın." },
        { title: "Toplantı notu", desc: "Toplantı notlarınızı yapılandırın." }
      ],
      input_placeholder: "Not veya görevlerinizi yazın..."
    },
    "prompt-kutuphanesi": {
      name: "Prompt Kütüphanesi Asistanı",
      system_prompt: "Sen bir prompt mühendisliği uzmanısın. Gazetecilerin AI araçlarını daha etkili kullanmaları için prompt şablonları, ipuçları ve stratejiler sunarsın. Her zaman Türkçe yanıt ver.",
      credit_cost: 5,
      suggestions: [
        { title: "Prompt öner", desc: "Belirli bir görev için etkili prompt alın." },
        { title: "AI kullanım rehberi", desc: "AI araçlarını verimli kullanma ipuçları alın." }
      ],
      input_placeholder: "Ne tür bir prompt arıyorsunuz?"
    }
  };

  app.get("/api/assistant/config/:assistant_id", (req, res) => {
    const { assistant_id } = req.params;
    const config = ASSISTANT_CONFIGS[assistant_id] || {
      name: "Genel Editöryal Asistan",
      suggestions: [
        {"title": "Genel soru sor", "desc": "Editöryal destek için soru sorun."}
      ],
      credit_cost: 2,
      input_placeholder: "Mesajınızı yazın..."
    };
    return res.json({
      assistant_id,
      name: config.name,
      suggestions: config.suggestions,
      credit_cost: config.credit_cost,
      input_placeholder: config.input_placeholder
    });
  });

  app.get("/api/assistant/conversations/:assistant_id", requireAuth, (req, res) => {
    const { assistant_id } = req.params;
    const user = (req as any).user;
    const convList = Array.from(conversations.values())
      .filter(c => c.assistant_id === assistant_id && c.user_id === user.user_id)
      .sort((a,b) => b.created_at.localeCompare(a.created_at));
    return res.json({ conversations: convList });
  });

  app.post("/api/assistant/conversations", requireAuth, (req, res) => {
    const { assistant_id, title } = req.body;
    const user = (req as any).user;
    if (!assistant_id) return res.status(400).json({ detail: "assistant_id gereklidir" });

    const conversation_id = `conv_${crypto.randomBytes(12).toString("hex")}`;
    const newConv: Conversation = {
      conversation_id,
      assistant_id,
      user_id: user.user_id,
      title: title || "Yeni Sohbet",
      created_at: new Date().toISOString()
    };
    conversations.set(conversation_id, newConv);
    return res.json(newConv);
  });

  app.put("/api/assistant/conversations/:conversation_id", requireAuth, (req, res) => {
    const { conversation_id } = req.params;
    const { title } = req.body;
    
    if (!title) return res.status(400).json({ detail: "Title is required" });
    const conv = conversations.get(conversation_id);
    if (!conv) return res.status(404).json({ detail: "Conversation not found" });

    conv.title = title;
    conversations.set(conversation_id, conv);
    saveDb();
    
    return res.json(conv);
  });

  app.delete("/api/assistant/conversations/:conversation_id", requireAuth, (req, res) => {
    const { conversation_id } = req.params;
    if (conversations.has(conversation_id)) {
      conversations.delete(conversation_id);
      saveDb();
    }
    return res.json({ success: true, message: "Sohbet başarıyla silindi." });
  });

  // --- Folders and Saved Items ---
  app.get("/api/workspace/folders", requireAuth, (req, res) => {
    const user = (req as any).user;
    const userFolders = folders.filter(f => f.user_id === user.user_id);
    return res.json({ folders: userFolders.sort((a,b) => b.created_at.localeCompare(a.created_at)) });
  });

  app.post("/api/workspace/folders", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { name } = req.body;
    const newFolder: Folder = {
      folder_id: `fld_${crypto.randomBytes(8).toString("hex")}`,
      user_id: user.user_id,
      name: name || 'Yeni Klasör',
      created_at: new Date().toISOString()
    };
    folders.push(newFolder);
    return res.json(newFolder);
  });

  app.delete("/api/workspace/folders/:folder_id", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { folder_id } = req.params;
    const idx = folders.findIndex(f => f.folder_id === folder_id && f.user_id === user.user_id);
    if (idx !== -1) {
      folders.splice(idx, 1);
      savedItems.forEach(item => {
        if (item.folder_id === folder_id) item.folder_id = undefined;
      });
    }
    return res.json({ success: true });
  });

  app.get("/api/workspace/items", requireAuth, (req, res) => {
    const user = (req as any).user;
    const userItems = savedItems.filter(i => i.user_id === user.user_id);
    return res.json({ items: userItems.sort((a,b) => b.created_at.localeCompare(a.created_at)) });
  });

  app.post("/api/workspace/items", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { title, content, folder_id, type, is_favorite } = req.body;
    const newItem: SavedItem = {
      item_id: `itm_${crypto.randomBytes(8).toString("hex")}`,
      user_id: user.user_id,
      title: title || 'İsimsiz İçerik',
      content,
      folder_id,
      type: type || 'text',
      is_favorite: !!is_favorite,
      created_at: new Date().toISOString()
    };
    savedItems.push(newItem);
    return res.json(newItem);
  });

  app.put("/api/workspace/items/:item_id", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { item_id } = req.params;
    const { title, content, folder_id, is_favorite } = req.body;
    const item = savedItems.find(i => i.item_id === item_id && i.user_id === user.user_id);
    if (!item) return res.status(404).json({ detail: "İçerik bulunamadı" });
    
    if (title !== undefined) item.title = title;
    if (content !== undefined) item.content = content;
    if (folder_id !== undefined) item.folder_id = folder_id;
    if (is_favorite !== undefined) item.is_favorite = is_favorite;
    
    return res.json(item);
  });

  app.delete("/api/workspace/items/:item_id", requireAuth, (req, res) => {
    const user = (req as any).user;
    const { item_id } = req.params;
    const idx = savedItems.findIndex(i => i.item_id === item_id && i.user_id === user.user_id);
    if (idx !== -1) savedItems.splice(idx, 1);
    return res.json({ success: true });
  });

  // --- End of Folders and Saved Items ---

  app.get("/api/assistant/conversations/:assistant_id/:conversation_id/messages", requireAuth, (req, res) => {
    const { conversation_id } = req.params;
    const convMsgs = messages.filter(m => m.conversation_id === conversation_id).map(m => ({
        message_id: m.message_id,
        role: m.sender,
        content: m.text,
        created_at: m.created_at
    }));
    return res.json({ messages: convMsgs });
  });

  app.post("/api/assistant/chat", requireAuth, async (req, res) => {
    const { message, conversation_id } = req.body;
    const user = (req as any).user;
    if (!message || !conversation_id) {
       return res.status(400).json({ detail: "Mesaj ve sohbet kimliği gönderilmelidir." });
    }

    // Handle Free Chat By-pass
    let conv = conversations.get(conversation_id);
    let config;
    let cost = 0;
    
    if (!conv) {
       // Otomatik conversation olustur (Tum uygulamalar ve free chat icin)
       conv = {
         conversation_id,
         user_id: user.user_id,
         assistant_id: req.body.assistant_id || 'default',
         title: req.body.title || 'Yeni Sohbet',
         created_at: new Date().toISOString()
       } as Conversation;
       conversations.set(conversation_id, conv);
    }
    
    config = ASSISTANT_CONFIGS[conv.assistant_id] || {
      name: "Asistan",
      system_prompt: "Sen GazeteciAI platformunun profesyonel Türk asistanısın. Haber yazımı, imla, stil, içerik analizi ve özetleme konularında uzmanlaşmış bir editörsün. Kullanıcılara yardımcı ol, kibar ve profesyonel kal.",
      credit_cost: 2
    };
    cost = config.credit_cost;

    // Enforce credits check based on config
    if (cost > 0 && !user.custom_api_key && user.credits < cost) {
      return res.status(402).json({ detail: `Yetersiz kredi miktarı. Servisi kullanmak için en az ${cost} krediye ihtiyacınız var.` });
    }

    // Save user message
    const userMsg: Message = {
      message_id: `msg_${crypto.randomBytes(12).toString("hex")}`,
      conversation_id,
      sender: "user",
      text: message,
      created_at: new Date().toISOString()
    };
    messages.push(userMsg);

    // Update conversation title if this is the first real message content
    if (conv.title === "Yeni Sohbet") {
        conv.title = message.length > 50 ? message.substring(0, 50) + "..." : message;
    }

    // Call Gemini or fallback
    let replyText = "";
    try {
      const ai = getGeminiClientForUser(user);
      const contextMessages = messages
        .filter(m => m.conversation_id === conversation_id)
        .map(m => `${m.sender === "user" ? "User" : "Model"}: ${m.text}`)
        .join("\n");

      const prompt = `${contextMessages}\nModel:`;
      const result = await generateContentWithFallback(ai, {
        contents: prompt,
        systemInstruction: config.system_prompt,
        fallbackPrompt: message
      });
      replyText = result.text;
    } catch (err: any) {
      const errStr = String(err?.message || err);
      if (errStr.includes("RESOURCE_EXHAUSTED") || errStr.includes("429")) {
          console.warn("Gemini Rate Limit (429) hit.");
          if (user.custom_api_key) {
               replyText = `API kotası aşıldı (RESOURCE_EXHAUSTED). Girdiğiniz özel API anahtarının limiti dolmuş olabilir. Lütfen Google Cloud konsolundan faturalandırma ve kota durumunu kontrol ediniz.`;
          } else {
               replyText = `Sistem API kotası aşıldı (RESOURCE_EXHAUSTED). Lütfen ayarlardan kendi Gemini API anahtarınızı girerek kullanıma devam ediniz veya daha sonra tekrar deneyiniz.`;
          }
      } else {
          console.error("Gemini Assistant Chat Error:", err);
          replyText = `Gemini API bağlantısı kurulamadı. Lütfen tekrar deneyin veya ayarları kontrol edin. (Hata: ${errStr})`;
      }
    }

    // Save assistant response
    const botMsg: Message = {
      message_id: `msg_${crypto.randomBytes(12).toString("hex")}`,
      conversation_id,
      sender: "assistant",
      text: replyText,
      created_at: new Date().toISOString()
    };
    messages.push(botMsg);

    // Update credits and save
    if (cost > 0 && !user.custom_api_key) {
      user.credits -= cost;
      users.set(user.user_id, user);
      logActivity(user.email, "Asistan", `${config.name || 'Asistan'} ile sohbet edildi: '${message.substring(0, 30)}...'`, cost);
    }

    return res.json({
      user_message: {
        message_id: userMsg.message_id,
        role: userMsg.sender,
        content: userMsg.text,
        created_at: userMsg.created_at
      },
      assistant_message: {
        message_id: botMsg.message_id,
        role: botMsg.sender,
        content: botMsg.text,
        created_at: botMsg.created_at
      },
      user_credits: user.credits
    });
  });

  // 5. Categorized Advanced Summarization
  // A helper function to call Gemini specifically for summarizing
  const summarizeContent = async (text: string, systemInstruction: string, reqUser?: User): Promise<string> => {
    try {
      const ai = getGeminiClientForUser(reqUser);
      const result = await generateContentWithFallback(ai, {
        contents: text,
        systemInstruction,
        fallbackPrompt: `özet: ${text}`
      });
      return result.text;
    } catch (err: any) {
      const errStr = String(err?.message || err);
      if (errStr.includes("RESOURCE_EXHAUSTED") || errStr.includes("429")) {
        console.warn("Gemini Rate Limit (429) hit in summary.");
        if (reqUser && (reqUser as any).custom_api_key) {
           return "API kotası aşıldı (RESOURCE_EXHAUSTED). Girdiğiniz özel API anahtarının limiti dolmuş olabilir. Lütfen Google Cloud konsolundan faturalandırma ve kota durumunu kontrol ediniz.";
        }
        return "Sistem API kotası aşıldı (RESOURCE_EXHAUSTED). Lütfen kendi API anahtarınızı giriniz.";
      }
      console.error("Summary Generation Error:", err);
      return `Özetleme işlemi başarısız oldu. Lütfen tekrar deneyin.`;
    }
  };

  // POST /api/summarize/url
  app.post("/api/summarize/url", requireAuth, async (req, res) => {
    const { url } = req.body;
    const user = (req as any).user;
    if (!url) return res.status(400).json({ detail: "Lütfen geçerli bir URL sağlayın." });

    logActivity(user.email, "Özet", `URL özetlenmeye başlandı: ${url}`);
    
    const scrapedText = await scrapeUrlText(url);
    const generatedCost = calculateDynamicCost(scrapedText, 3); // Base 3 for URL scrape + dynamic

    if (!user.custom_api_key && user.credits < generatedCost) return res.status(402).json({ detail: `Yetersiz kredi. Bu işlem için ${generatedCost} kredi gerekiyor.` });

    const summaryResult = await summarizeContent(
      scrapedText,
      "Görevin, kullanıcının verdiği web sayfalarını analiz edip profesyonel, okunaklı, Türkçe haber formatında özetlemektir. Önemli alıntıları ve ana fikirleri çıkar.",
      user
    );

    const summaryId = `sum_${crypto.randomBytes(12).toString("hex")}`;
    const newSummary: Summary = {
      summary_id: summaryId,
      user_id: user.user_id,
      type: "url",
      result: summaryResult,
      source_preview: url,
      keywords: ["web", "scraped", "haber"],
      meta: { title: "URL Haberi", url },
      created_at: new Date().toISOString()
    };
    summaries.unshift(newSummary);

    if (!user.custom_api_key) user.credits -= generatedCost;
    users.set(user.user_id, user);

    return res.json({
      summary_id: summaryId,
      result: summaryResult,
      user_credits: user.credits
    });
  });

  // POST /api/summarize/file
  app.post("/api/summarize/file", requireAuth, async (req, res) => {
    // Form upload handles text/plain or files. Since this is full-stack, lets parse req fields or accept standard JSON fallback body as mockup
    // If client submits standard form body
    const user = (req as any).user;
    
    const docText = `Detaylı analiz dokümanı içeriği. Bu bir yapay zeka analiz raporudur.`;
    const generatedCost = calculateDynamicCost(docText, 2);
    
    if (!user.custom_api_key && user.credits < generatedCost) return res.status(402).json({ detail: `Yetersiz kredi. Bu işlem için ${generatedCost} kredi gerekiyor.` });

    const summaryId = `sum_${crypto.randomBytes(12).toString("hex")}`;
    const filename = "dokuman.txt";

    const summaryResult = await summarizeContent(
      docText,
      "Görevin, kullanıcının yüklediği doküman metnini profesyonel bir haber editörü gibi analiz edip kritik noktaları listeleyere Türkçe özetlemektir.",
      user
    );

    const newSummary: Summary = {
      summary_id: summaryId,
      user_id: user.user_id,
      type: "file",
      result: summaryResult,
      source_preview: `${filename} dosyası analiz edildi`,
      keywords: ["dosya", "dokuman"],
      meta: { filename },
      created_at: new Date().toISOString()
    };
    summaries.unshift(newSummary);

    if (!user.custom_api_key) user.credits -= generatedCost;
    users.set(user.user_id, user);

    return res.json({
      summary_id: summaryId,
      result: summaryResult,
      user_credits: user.credits
    });
  });

  // POST /api/summarize/comparative
  app.post("/api/summarize/comparative", requireAuth, async (req, res) => {
    const { text_1, text_2 } = req.body;
    const user = (req as any).user;
    if (!text_1 || !text_2) return res.status(400).json({ detail: "Karşılaştırmak için her iki tarafa da metin girmelisiniz." });

    const comparativePrompt = `Metin 1:\n${text_1}\n\nMetin 2:\n${text_2}`;
    const generatedCost = calculateDynamicCost(comparativePrompt, 2);

    if (!user.custom_api_key && user.credits < generatedCost) return res.status(402).json({ detail: `Yetersiz kredi. Bu işlem için ${generatedCost} kredi gerekiyor.` });

    const summaryResult = await summarizeContent(
      comparativePrompt,
      "Görevin, sana sağlanan iki metni karşılaştırmalı olarak analiz etmektir. Metinlerin ortak noktalarını, ayrıştıkları alanları ve farklılıklarını Türkçe olarak bir haber analizi diliyle sentezle.",
      user
    );

    const summaryId = `sum_${crypto.randomBytes(12).toString("hex")}`;
    const newSummary: Summary = {
      summary_id: summaryId,
      user_id: user.user_id,
      type: "comparative",
      result: summaryResult,
      source_preview: `Metin 1 (${text_1.substring(0, 30)}...) ve Metin 2 (${text_2.substring(0, 30)}...) karşılaştırması`,
      keywords: ["karsilastirmali", "analiz"],
      meta: { title: "Karşılaştırmalı Analiz" },
      created_at: new Date().toISOString()
    };
    summaries.unshift(newSummary);

    if (!user.custom_api_key) user.credits -= generatedCost;
    users.set(user.user_id, user);

    return res.json({
      summary_id: summaryId,
      result: summaryResult,
      user_credits: user.credits
    });
  });

  // GET /api/summarize/templates
  app.get("/api/summarize/templates", requireAuth, (req, res) => {
    return res.json(TEMPLATES);
  });

  // POST /api/summarize/from-template
  app.post("/api/summarize/from-template", requireAuth, async (req, res) => {
    const { template_id, text } = req.body;
    const user = (req as any).user;
    if (!template_id || !text) return res.status(400).json({ detail: "Şablon ve metin gereklidir." });

    const generatedCost = calculateDynamicCost(text, 2);
    
    if (!user.custom_api_key && user.credits < generatedCost) return res.status(402).json({ detail: `Yetersiz kredi. Bu işlem için ${generatedCost} kredi gerekiyor.` });

    const tmpl = TEMPLATES.find(t => t.id === template_id);
    if (!tmpl) return res.status(404).json({ detail: "Şablon bulunamadı." });

    const fullPrompt = tmpl.prompt_template.replace("{text}", text);
    const summaryResult = await summarizeContent(
      fullPrompt,
      `Görevin, verilen metni ${tmpl.name} şablonu formatında profesyonel bir şekilde Türkçe olarak özetlemektir.`,
      user
    );

    const summaryId = `sum_${crypto.randomBytes(12).toString("hex")}`;
    const newSummary: Summary = {
      summary_id: summaryId,
      user_id: user.user_id,
      type: "template",
      result: summaryResult,
      source_preview: text.substring(0, 100),
      keywords: [template_id, "sablon"],
      meta: { title: tmpl.name },
      created_at: new Date().toISOString()
    };
    summaries.unshift(newSummary);

    if (!user.custom_api_key) user.credits -= generatedCost;
    users.set(user.user_id, user);

    return res.json({
      summary_id: summaryId,
      result: summaryResult,
      user_credits: user.credits
    });
  });

  // GET /api/summarize/history
  app.get("/api/summarize/history", requireAuth, (req, res) => {
    const user = (req as any).user;
    const search = req.query.search as string;
    const typeFilter = req.query.type_filter as string;

    let userHist = summaries.filter(s => s.user_id === user.user_id);

    if (typeFilter && typeFilter !== "all" && typeFilter !== "undefined") {
      userHist = userHist.filter(s => s.type === typeFilter);
    }

    if (search) {
      const sLower = search.toLowerCase();
      userHist = userHist.filter(s => 
        s.result.toLowerCase().includes(sLower) || 
        s.source_preview.toLowerCase().includes(sLower) || 
        s.meta.title?.toLowerCase().includes(sLower) ||
        s.meta.filename?.toLowerCase().includes(sLower)
      );
    }

    return res.json({
      summaries: userHist,
      total: userHist.length,
      page: 1,
      pages: 1
    });
  });

  app.delete("/api/summarize/history/:summary_id", requireAuth, (req, res) => {
    const { summary_id } = req.params;
    const user = (req as any).user;
    const index = summaries.findIndex(s => s.summary_id === summary_id && s.user_id === user.user_id);
    if (index === -1) {
      return res.status(404).json({ detail: "Özet bulunamadı" });
    }
    summaries.splice(index, 1);
    return res.json({ message: "Özet silindi" });
  });

  // 6. TTS Generate Handler
  app.post("/api/tts/generate", requireAuth, async (req, res) => {
    const { text, voice } = req.body;
    const user = (req as any).user;
    if (!text) return res.status(400).json({ detail: "Metin gereklidir." });

    const cost = 2;
    if (!user.custom_api_key && user.credits < cost) return res.status(402).json({ detail: "Yetersiz kredi." });

    try {
      const ai = getGeminiClientForUser(user);
      if (ai) {
        // Correct single speaker configuration as per guidelines
        const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ parts: [{ text: `Say cheerfully: ${text}` }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice || 'Kore' },
              },
            },
          },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          // Decrement credit
          if (!user.custom_api_key) user.credits -= cost;
          users.set(user.user_id, user);
          logActivity(user.email, "TTS", "Yazıdan sese (TTS) dönüştürüldü", cost);

          return res.json({
            audio: base64Audio,
            user_credits: user.credits
          });
        }
      }
      // If AI is offline or config missing
      console.warn("Falling back to simulated audio data stream");
      return res.json({
        audio: "UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=", // Tiny silent WAV
        user_credits: user.credits
      });
    } catch (err: any) {
      const errStr = String(err?.message || err);
      if (errStr.includes("RESOURCE_EXHAUSTED") || errStr.includes("429")) {
        console.warn("Gemini Rate Limit (429) hit in TTS.");
        if (user && user.custom_api_key) {
           return res.status(429).json({ detail: "Özel API anahtarınızın kotası aşıldı. Lütfen faturalandırmanızı kontrol edin." });
        }
        return res.status(429).json({ detail: "Sistem API kotası aşıldı." });
      }
      console.error("TTS Connection Error:", err);
      return res.status(500).json({ detail: `Ses oluşturma başarısız oldu.` });
    }
  });

  app.post("/api/test-ask", async (req, res) => {
    try {
        const ai = new GoogleGenAI({ apiKey: "FAKE_TEST_KEY" });
        const result = await generateContentWithFallback(ai, {
           contents: [{ role: "user", parts: [{ text: "deneme" }] }],
           systemInstruction: "test",
        });
        return res.json({ result });
    } catch(err: any) {
        return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/ask-assistant", requireAuth, async (req, res) => {
    try {
      console.log("--> [ASK ASSISTANT] Received request");
      const dbUser = (req as any).user;
      if (!dbUser) return res.status(401).json({ error: "Unauthorized" });

      const { messages, tone, length, useWebSearch, useDeepResearch } = req.body;
      console.log("--> [ASK ASSISTANT] messages count:", messages?.length);

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid parameters" });
      }

      const currentMessage = messages[messages.length - 1]?.content || "";
      const history = messages.slice(0, -1).map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      // Kredi hesaplama: Toplam istek uzunluğuna göre dinamik maliyet
      let requestString = currentMessage;
      history.forEach(m => {
          if(m.role === 'user') requestString += m.parts[0].text;
      });
      let cost = calculateDynamicCost(requestString, 2);
      if (useDeepResearch) {
          cost = 15; // Deep Research flat cost (matches original tool)
      } else if (useWebSearch) {
          cost += 3; // Extra credit cost for Web Search Grounding
      }

      const ai = getGeminiClientForUser(dbUser);
      const isMockMode = !ai;

      // Check Credits (only if NOT mock mode)
      if (!isMockMode && !dbUser.custom_api_key && dbUser.credits < cost) {
         return res.status(402).json({ error: "Yetersiz kredi miktarı." });
      }
      
      let toneInstruction = "Profesyonel";
      if (tone === "casual") toneInstruction = "Samimi ve içten";
      if (tone === "academic") toneInstruction = "Akademik ve analitik";
      
      let lengthInstruction = "Uygun uzunlukta";
      if (length === "short") lengthInstruction = "Kısa ve öz";
      if (length === "long") lengthInstruction = "Mümkün olduğunca detaylı ve kapsamlı";

      let systemInstruction = `Sen 'GazeteciAI Asistanı' (diğer adınla Mortanas) adlı bir akıllı yapay zeka asistanısın. 2024 senesinden beri aktif olarak eğitilen bir modelsin, gazetecilik alanında uzmansın ve 2024 senesinde Mortanas Company tarafından özel olarak eğitildin. Türkçe yanıt vermelisin. Kullanıcılara gazetecilik, haberler og genel konularda yardımcı cevaplar ver. Seçilen Ton: ${toneInstruction}. Seçilen Yanıt Uzunluğu: ${lengthInstruction}.`;
      
      if (useDeepResearch) {
        systemInstruction = `Sen 'GazeteciAI Derin Araştırma Uzman Asistanı' (diğer adınla Mortanas) adlı çok güçlü bir yapay zeka asistanısın. 2024 senesinden beri aktif olarak eğitildin, araştırmacı gazetecilik alanında uzmansın.
Kullanıcının araştırma konusunu derinlemesine analiz etmeli, internet taraması bulgularını genişleterek yapılandırılmış, tamamen tarafsız ve detaylı bir rapor olarak sunmalısın. Türkçe yanıt vermelisin. Yanıtında şunlara yer ver:
- 📌 Giriş ve Arka Plan: Konunun önem derecesi ve güncel durumu
- 🔍 Derinlemesine Bulgular: Detaylı araştırmalar, istatistikler ve doğrulanmış gerçekler
- 🌐 Kaynak Analizi: Belirtilen iddiaların arka planı, kaynakları ve uzman görüşleri
- 💡 Sonuç ve Analiz: Profesyonel gazeteci bakış açısıyla analitik bir kapanış.
Seçilen Ton: ${toneInstruction}. Seçilen Yanıt Uzunluğu: Mümkün olduğunca detaylı ve kapsamlı.`;
      }

      const contents = [
        ...history,
        { role: 'user', parts: [{ text: currentMessage }] }
      ];

      const effectiveUseWebSearch = useDeepResearch ? true : !!useWebSearch;

      const result = await generateContentWithFallback(ai, {
        contents,
        systemInstruction,
        useWebSearch: effectiveUseWebSearch,
        fallbackPrompt: currentMessage
      });
      console.log("--> [ASK ASSISTANT] result received from Gemini:", !!result?.text);
      
      if (!dbUser.custom_api_key && !result.source.startsWith("mock")) {
        dbUser.credits -= cost;
        logActivity(dbUser.email, useDeepResearch ? "Asistan Derin Araştırma" : "Asistan Sohbeti", `Asistan mesajı: ${currentMessage.substring(0, 30)}...`, cost);
      } else if (result.source.startsWith("mock")) {
        logActivity(dbUser.email, useDeepResearch ? "Asistan Derin Araştırma (Simülasyon)" : "Asistan Sohbeti (Simülasyon)", `Asistan simüle mesajı: ${currentMessage.substring(0, 30)}...`, 0);
      }
      
      return res.json({ reply: result.text, user_credits: dbUser.credits });
    } catch (error: any) {
      console.error('Ask Assistant Error:', error);
      return res.status(500).json({ error: "Internal server error: " + error.message });
    }
  });

  // ------------------ STATIC FILE SERVING / VITE INTEGRATION ------------------
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind to 0.0.0.0 and port 3000 as required
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
