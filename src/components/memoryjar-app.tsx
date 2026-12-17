"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

type View = "home" | "jar" | "timeline" | "search" | "reports" | "trash" | "settings";
type Memory = {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
  tags: string[];
  favorite: boolean;
  color: string;
  deletedAt?: string;
};

const STORAGE_KEY = "memoryjar.memories.v1";
const moods = ["开心", "平静", "感动", "感谢", "想念", "期待", "兴奋", "温暖", "难过", "满足", "疲惫", "自豪"];
const cardColors = ["sand", "sage", "rose", "blue"];
const navItems: { id: View; label: string; icon: string }[] = [
  { id: "home", label: "今日", icon: "home" },
  { id: "jar", label: "回忆罐", icon: "jar" },
  { id: "timeline", label: "时间轴", icon: "clock" },
  { id: "search", label: "搜索回忆", icon: "search" },
  { id: "reports", label: "月度回顾", icon: "chart" },
];
type MobileNavItem =
  | { id: "create"; label: string; icon: string }
  | { id: View; label: string; icon: string };

const mobileItems: MobileNavItem[] = [
  { id: "home", label: "首页", icon: "home" },
  { id: "jar", label: "回忆罐", icon: "jar" },
  { id: "create", label: "记录", icon: "plus" },
  { id: "timeline", label: "时间轴", icon: "clock" },
  { id: "settings", label: "我的", icon: "user" },
];

function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isMemory(value: unknown): value is Memory {
  if (typeof value !== "object" || value === null) return false;
  const memory = value as Record<string, unknown>;
  return typeof memory.id === "string" &&
    memory.id.length > 0 && memory.id.length <= 128 &&
    typeof memory.title === "string" &&
    memory.title.length <= 80 &&
    typeof memory.content === "string" &&
    memory.content.length <= 5000 &&
    typeof memory.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(memory.date) &&
    typeof memory.mood === "string" &&
    memory.mood.length <= 40 &&
    Array.isArray(memory.tags) &&
    memory.tags.length <= 8 &&
    memory.tags.every((tag) => typeof tag === "string") &&
    memory.tags.every((tag: string) => tag.length <= 32) &&
    typeof memory.favorite === "boolean" &&
    typeof memory.color === "string" &&
    cardColors.includes(memory.color) &&
    (memory.deletedAt === undefined || typeof memory.deletedAt === "string");
}

function isBackup(value: unknown): value is { format: string; version: number; memories: Memory[] } {
  if (typeof value !== "object" || value === null) return false;
  const backup = value as Record<string, unknown>;
  return backup.format === "memoryjar-local-backup" &&
    backup.version === 1 &&
    Array.isArray(backup.memories) &&
    backup.memories.length <= 10000 &&
    backup.memories.every(isMemory);
}

function getSeedMemories(): Memory[] {
  const today = new Date();
  const daysAgo = (days: number) => {
    const date = new Date(today);
    date.setDate(date.getDate() - days);
    return localDate(date);
  };
  return [
    {
      id: "sample-1",
      title: "傍晚的风刚刚好",
      content: "下班后绕路去了河边，天边有一点点粉。没有特别的事，只觉得这一刻值得记住。",
      date: daysAgo(0),
      mood: "平静",
      tags: ["日常", "散步"],
      favorite: true,
      color: "sand",
    },
    {
      id: "sample-2",
      title: "朋友带来的小蛋糕",
      content: "她记得我随口说过喜欢海盐芝士。小小一块蛋糕，今天被认真对待了。",
      date: daysAgo(1),
      mood: "感动",
      tags: ["朋友", "美食"],
      favorite: true,
      color: "rose",
    },
    {
      id: "sample-3",
      title: "窗台新开的那朵花",
      content: "早上浇水时发现它开了。忙碌的日子里，原来还有一些小小的进度。",
      date: daysAgo(3),
      mood: "开心",
      tags: ["日常", "生活"],
      favorite: false,
      color: "sage",
    },
    {
      id: "sample-4",
      title: "给自己煮了一碗面",
      content: "加了很多青菜和一个溏心蛋。好好吃饭，也是一件值得夸奖的事。",
      date: daysAgo(5),
      mood: "满足",
      tags: ["生活", "美食"],
      favorite: false,
      color: "blue",
    },
    {
      id: "sample-5",
      title: "终于读完那本书",
      content: "合上书的时候，窗外已经暗下来了。摘抄了几句喜欢的话，想留给以后的自己。",
      date: daysAgo(8),
      mood: "自豪",
      tags: ["阅读", "成长"],
      favorite: true,
      color: "sand",
    },
  ];
}

function Icon({ name, size = 17 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9 20v-6h6v6" /></>,
    jar: <><path d="M6 6h12l1.5 3v9.5A2.5 2.5 0 0 1 17 21H7a2.5 2.5 0 0 1-2.5-2.5V9L6 6Z" /><path d="M7 3h10v3H7zM8 11c2-1 6-1 8 0" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    chart: <><path d="M4 19.5h16" /><path d="M6.5 16v-4M11 16V7M15.5 16v-6M20 16V4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.1.9-1.3 2.2-1.4-.5a7.8 7.8 0 0 1-1.6.9l-.2 1.5h-2.6l-.3-1.5a7.8 7.8 0 0 1-1.6-.9l-1.4.5-1.3-2.2 1.2-1a7 7 0 0 1 0-1.8l-1.2-1 1.3-2.2 1.4.5a7.8 7.8 0 0 1 1.6-.9l.3-1.5h2.6l.2 1.5a7.8 7.8 0 0 1 1.6.9l1.4-.5 1.3 2.2-1.2 1a7 7 0 0 1 0 1.8Z" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    sparkle: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17" /></>,
    bookmark: <><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    heart: <><path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 8.8 2.5Z" /></>,
    edit: <><path d="m14 5 5 5M4 20l4.2-.8L19 8.4 15.6 5 4.8 15.8 4 20Z" /></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
    restore: <><path d="M4 11a8 8 0 1 1 2.3 5.7M4 5v6h6" /><path d="M12 8v4l3 2" /></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
    leaf: <><path d="M20 4c-9 0-15 3-15 10a6 6 0 0 0 6 6c7 0 9-7 9-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    photo: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></>,
  };
  return <svg {...common}>{paths[name] ?? paths.sparkle}</svg>;
}

function formatDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" }).format(date);
}

function shortDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric" }).format(date);
}

function JarIllustration({ count, onClick, className = "" }: { count: number; onClick?: () => void; className?: string }) {
  return (
    <div
      className={`jar-stage ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      } : undefined}
      aria-label={onClick ? `打开回忆罐，里面有 ${count} 条回忆` : undefined}
    >
      <span className="jar-halo" />
      <span className="floating-note one">✿</span>
      <span className="floating-note two">✦</span>
      <span className="jar-shadow" />
      <div className="glass-jar" aria-hidden="true">
        <span className="jar-lid" />
        <span className="jar-neck" />
        <span className="jar-rim" />
        {count > 0 && <span className="jar-card card-a">✿</span>}
        {count > 1 && <span className="jar-card card-b">☼</span>}
        {count > 2 && <span className="jar-card card-c">♡</span>}
        {count > 3 && <span className="jar-card card-d">✦</span>}
        {count > 4 && <span className="jar-card card-e">☾</span>}
        <span className="jar-glint" />
      </div>
      <span className="jar-count">{count}</span>
    </div>
  );
}

function MemoryForm({
  initial,
  onClose,
  onSave,
}: {
  initial?: Memory;
  onClose: () => void;
  onSave: (memory: Omit<Memory, "id">, id?: string) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [date, setDate] = useState(initial?.date ?? localDate());
  const [mood, setMood] = useState(initial?.mood ?? "开心");
  const [tags, setTags] = useState(initial?.tags.join("、") ?? "");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) {
      setError("请至少写下标题和这一刻的故事。");
      return;
    }
    if (cleanTitle.length > 80 || cleanContent.length > 5000) {
      setError("标题最多 80 字，正文最多 5000 字。");
      return;
    }
    if (!date || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) {
      setError("请选择有效的回忆日期。");
      return;
    }
    onSave({
      title: cleanTitle,
      content: cleanContent,
      date,
      mood,
      tags: [...new Set(tags.split(/[、,，]/).map((tag) => tag.trim()).filter(Boolean))].slice(0, 8),
      favorite: initial?.favorite ?? false,
      color: initial?.color ?? cardColors[Math.floor(Math.random() * cardColors.length)],
    }, initial?.id);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="memory-form-title">
        <div className="modal-header">
          <div>
            <h2 id="memory-form-title">{initial ? "再读一读这段回忆" : "收藏一个小瞬间"}</h2>
            <p>不需要很特别，愿意记下来的就值得珍藏。</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="关闭">
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-field full">
              <label htmlFor="memory-title">给这段回忆起个名字</label>
              <input id="memory-title" maxLength={80} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="例如：傍晚的风刚刚好" autoFocus />
            </div>
            <div className="form-field full">
              <label htmlFor="memory-content">发生了什么</label>
              <textarea id="memory-content" maxLength={5000} value={content} onChange={(event) => setContent(event.target.value)} placeholder="把值得记住的细节，慢慢写下来……" />
            </div>
            <div className="form-field">
              <label htmlFor="memory-date">发生日期</label>
              <input id="memory-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="memory-mood">此刻的心情</label>
              <select id="memory-mood" value={mood} onChange={(event) => setMood(event.target.value)}>
                {moods.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="memory-tags">贴上几个标签</label>
              <input id="memory-tags" value={tags} onChange={(event) => setTags(event.target.value)} placeholder="用逗号分开，例如：日常、朋友" />
            </div>
          </div>
          {error && <p className="modal-error" role="alert">{error}</p>}
          <div className="modal-footer">
            <button type="button" className="button button-soft" onClick={onClose}>先不写了</button>
            <button type="submit" className="button button-primary"><Icon name="bookmark" size={15} />收藏回忆</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function MemoryCard({
  memory,
  onFavorite,
  onEdit,
  onDelete,
  onRestore,
  onPermanentDelete,
  onOpen,
  isTrash = false,
}: {
  memory: Memory;
  onFavorite?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onRestore?: () => void;
  onPermanentDelete?: () => void;
  onOpen?: () => void;
  isTrash?: boolean;
}) {
  return (
    <article className="memory-card">
      <div className="memory-card-top">
        <span className="memory-card-date">{formatDate(memory.date)} · {memory.mood}</span>
        {!isTrash && onFavorite && (
          <button type="button" className={`favorite-button ${memory.favorite ? "is-favorite" : ""}`} onClick={onFavorite} aria-label={memory.favorite ? "取消收藏" : "收藏回忆"}>
            <Icon name="heart" size={15} />
          </button>
        )}
      </div>
      <h3 className="memory-card-title">{memory.title}</h3>
      <p className="memory-card-content">{memory.content}</p>
      <div className="memory-card-footer">
        <div className="memory-tags">
          {memory.tags.slice(0, 3).map((tag) => <span className="tag-pill" key={tag}>{tag}</span>)}
        </div>
        <div className="card-actions">
          {!isTrash && onOpen && <button type="button" className="small-icon-button" onClick={onOpen} aria-label="查看详情"><Icon name="chevron" size={15} /></button>}
          {!isTrash && onEdit && <button type="button" className="small-icon-button" onClick={onEdit} aria-label="编辑回忆"><Icon name="edit" size={14} /></button>}
          {!isTrash && onDelete && <button type="button" className="small-icon-button" onClick={onDelete} aria-label="移到回收站"><Icon name="trash" size={14} /></button>}
          {isTrash && onRestore && <button type="button" className="small-icon-button" onClick={onRestore} aria-label="恢复回忆"><Icon name="restore" size={14} /></button>}
          {isTrash && onPermanentDelete && <button type="button" className="small-icon-button" onClick={onPermanentDelete} aria-label="永久删除"><Icon name="trash" size={14} /></button>}
        </div>
      </div>
    </article>
  );
}

function EmptyState({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <div className="empty-state">
      <div>
        <div className="empty-state-icon"><Icon name="jar" size={22} /></div>
        <h3>{title}</h3>
        <p>{body}</p>
        {children && <div style={{ marginTop: 16 }}>{children}</div>}
      </div>
    </div>
  );
}

export default function MemoryJarApp() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [view, setView] = useState<View>("home");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Memory | undefined>();
  const [detail, setDetail] = useState<Memory | undefined>();
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [drawn, setDrawn] = useState<Memory | undefined>();
  const [drawnIds, setDrawnIds] = useState<string[]>([]);
  const [shaking, setShaking] = useState(false);
  const [todayLabel, setTodayLabel] = useState("");
  const [todayISO, setTodayISO] = useState("");
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const now = new Date();
      setTodayISO(localDate(now));
      setTodayLabel(new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now));
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === null) {
          setMemories(getSeedMemories());
        } else {
          const parsed: unknown = JSON.parse(saved);
          if (!Array.isArray(parsed) || !parsed.every(isMemory)) {
            setStorageReady(false);
            setToast("本地回忆数据格式无法识别，已停止自动写入以保护原数据。请先导出或检查浏览器存储。");
            setLoaded(true);
            return;
          }
          setMemories(parsed);
        }
        setStorageReady(true);
      } catch {
        setStorageReady(false);
        setToast("无法读取此浏览器的本地存储。请检查浏览器隐私设置后刷新页面。");
      }
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded || !storageReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      window.setTimeout(() => {
        setStorageReady(false);
        setToast("保存到浏览器失败，可能是存储空间不足。请先导出备份后再继续编辑。");
      }, 0);
    }
  }, [loaded, memories, storageReady]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setFormOpen(false);
        setDetail(undefined);
        setDrawn(undefined);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeMemories = useMemo(
    () => memories.filter((memory) => !memory.deletedAt).sort((a, b) => b.date.localeCompare(a.date)),
    [memories],
  );
  const trashMemories = useMemo(() => memories.filter((memory) => memory.deletedAt), [memories]);
  const favorites = activeMemories.filter((memory) => memory.favorite);
  const monthPrefix = todayISO.slice(0, 7);
  const monthMemories = activeMemories.filter((memory) => memory.date.startsWith(monthPrefix));
  const recentMemories = activeMemories.slice(0, 4);
  const currentViewLabel = [...navItems, { id: "trash" as View, label: "回收站", icon: "trash" }, { id: "settings" as View, label: "设置", icon: "settings" }]
    .find((item) => item.id === view)?.label ?? "今日";

  const filteredMemories = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase();
    const source = view === "trash" ? trashMemories : activeMemories;
    if (!needle) return source;
    return source.filter((memory) =>
      [memory.title, memory.content, memory.mood, ...memory.tags].some((value) => value.toLocaleLowerCase().includes(needle)),
    );
  }, [activeMemories, search, trashMemories, view]);

  const showToast = useCallback((message: string) => setToast(message), []);

  function saveMemory(values: Omit<Memory, "id">, id?: string) {
    if (!storageReady) {
      showToast("本地存储不可用，当前无法安全保存。请先导出并检查浏览器设置。");
      return;
    }
    if (id) {
      setMemories((items) => items.map((memory) => memory.id === id ? { ...memory, ...values } : memory));
      showToast("这段回忆已经更新。");
    } else {
      setMemories((items) => [{ ...values, id: crypto.randomUUID() }, ...items]);
      showToast("一段新的回忆，已经好好收藏。");
    }
    setFormOpen(false);
    setEditing(undefined);
  }

  function moveToTrash(memory: Memory) {
    setMemories((items) => items.map((item) => item.id === memory.id ? { ...item, deletedAt: new Date().toISOString() } : item));
    showToast("已移到回收站，你可以随时恢复。");
  }

  function restoreMemory(memory: Memory) {
    setMemories((items) => items.map((item) => {
      if (item.id !== memory.id) return item;
      const restored = { ...item };
      delete restored.deletedAt;
      return restored;
    }));
    showToast("回忆已恢复到你的回忆罐。");
  }

  function permanentlyDelete(memory: Memory) {
    if (!window.confirm(`永久删除「${memory.title}」？此操作无法撤销。`)) return;
    setMemories((items) => items.filter((item) => item.id !== memory.id));
    showToast("已永久删除这段回忆。");
  }

  function toggleFavorite(memory: Memory) {
    setMemories((items) => items.map((item) => item.id === memory.id ? { ...item, favorite: !item.favorite } : item));
  }

  function openEditor(memory?: Memory) {
    setEditing(memory);
    setFormOpen(true);
  }

  function drawMemory() {
    const source = view === "jar" ? activeMemories : favorites.length ? favorites : activeMemories;
    if (!source.length) {
      showToast("回忆罐还空着，先收藏第一段故事吧。");
      return;
    }
    const available = source.filter((memory) => !drawnIds.includes(memory.id));
    const pool = available.length ? available : source;
    const memory = pool[Math.floor(Math.random() * pool.length)];
    setDrawnIds((ids) => [...ids.slice(-7), memory.id]);
    setDrawn(memory);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 650);
  }

  function exportBackup() {
    const payload = {
      format: "memoryjar-local-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      memories,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `memoryjar-backup-${localDate()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("备份文件已生成并下载。");
  }

  async function importBackup(file?: File) {
    if (!file) return;
    if (!storageReady) {
      showToast("当前浏览器存储不可用，无法安全导入。");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("备份文件超过 5 MB，无法导入。");
      return;
    }
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isBackup(parsed)) {
        showToast("备份文件格式不兼容或数据校验失败，未导入任何记录。");
        return;
      }
      const existingIds = new Set(memories.map((memory) => memory.id));
      const seenIds = new Set<string>();
      const additions = parsed.memories.filter((memory) => {
        if (existingIds.has(memory.id) || seenIds.has(memory.id)) return false;
        seenIds.add(memory.id);
        return true;
      });
      setMemories((current) => [...additions, ...current]);
      showToast(`导入完成：新增 ${additions.length} 段，跳过 ${parsed.memories.length - additions.length} 段重复记录。`);
    } catch {
      showToast("无法读取此备份文件，请确认文件内容是有效 JSON。");
    } finally {
      if (importInputRef.current) importInputRef.current.value = "";
    }
  }

  const memoryActions = (memory: Memory, isTrash = false) => ({
    memory,
    isTrash,
    onFavorite: isTrash ? undefined : () => toggleFavorite(memory),
    onEdit: isTrash ? undefined : () => openEditor(memory),
    onDelete: isTrash ? undefined : () => moveToTrash(memory),
    onRestore: isTrash ? () => restoreMemory(memory) : undefined,
    onPermanentDelete: isTrash ? () => permanentlyDelete(memory) : undefined,
    onOpen: isTrash ? undefined : () => setDetail(memory),
  });

  function renderHeader(title: string, subtitle: string, action?: ReactNode) {
    return (
      <div className="view-header">
        <div className="view-header-row">
          <div>
            <p className="eyebrow">MEMORY JAR · PERSONAL SPACE</p>
            <h1 className="page-title">{title}</h1>
            <p className="page-subtitle">{subtitle}</p>
          </div>
          {action}
        </div>
      </div>
    );
  }

  function renderHome() {
    const moodCounts = moods.map((mood) => ({ mood, count: monthMemories.filter((memory) => memory.mood === mood).length }))
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
    const highestMood = Math.max(...moodCounts.map((item) => item.count), 1);
    return (
      <>
        <div className="welcome-row">
          <div>
            <p className="eyebrow">MEMORY JAR · PERSONAL SPACE</p>
            <h1 className="page-title">把日子，慢慢收藏起来。</h1>
            <p className="page-subtitle">{todayLabel || "今天"} · 愿今天也有值得珍藏的小事。</p>
          </div>
          <button type="button" className="button button-primary" onClick={() => openEditor()}><Icon name="plus" size={16} />记录一段回忆</button>
        </div>
        <div className="demo-banner">
          <Icon name="lock" size={15} />
          <span><strong>本地体验模式</strong>　示例记录只保存在当前浏览器，不会上传服务器。清理浏览器数据可能导致记录丢失，请定期导出备份。</span>
        </div>
        {!storageReady && (
          <div className="storage-warning" role="alert">
            本地存储当前不可用或数据格式异常。为避免覆盖现有数据，自动保存已暂停；请先导出可读的数据或更换浏览器。
          </div>
        )}
        <div className="dashboard-grid">
          <div>
            <section className="hero-panel">
              <div className="hero-copy">
                <p className="hero-kicker"><Icon name="sparkle" size={14} /> 一只装着日常的小罐子</p>
                <h2>每一个小小的<br />瞬间，都值得。</h2>
                <p>那些当下没说出口的喜欢，<br />也可以好好放在这里。</p>
                <button type="button" className="button button-soft" onClick={() => setView("jar")}>看看我的回忆罐 <Icon name="arrow" size={14} /></button>
              </div>
              <JarIllustration count={activeMemories.length} onClick={() => setView("jar")} />
            </section>
            <div className="metric-row">
              <div className="metric-card"><div className="metric-top">罐里的回忆 <Icon name="jar" size={14} /></div><p className="metric-value">{activeMemories.length}<small>段</small></p></div>
              <div className="metric-card"><div className="metric-top">本月记录 <Icon name="calendar" size={14} /></div><p className="metric-value">{monthMemories.length}<small>段</small></p></div>
              <div className="metric-card"><div className="metric-top">珍藏瞬间 <Icon name="heart" size={14} /></div><p className="metric-value">{favorites.length}<small>段</small></p></div>
            </div>
          </div>
          <div className="side-column">
            <section className="panel today-card">
              <div className="section-heading"><h2>给今天留一点位置</h2><Icon name="sparkle" size={15} /></div>
              <p className="today-date">{todayLabel}</p>
              <p className="today-prompt">今天，什么小事<br />让你觉得刚刚好？</p>
              <button type="button" className="button button-soft" onClick={() => openEditor()}>写下今天 <Icon name="arrow" size={13} /></button>
              <span className="prompt-ornament" aria-hidden="true">❋</span>
            </section>
            <section className="panel quote-card">
              <span className="quote-mark">“</span>
              <p>平凡日子里藏着的，<br />是以后会想念的光。</p>
              <small>给未来的自己</small>
            </section>
          </div>
        </div>
        <div className="lower-grid">
          <section className="panel recent-panel">
            <div className="section-heading">
              <h2>最近收藏的回忆</h2>
              <button type="button" className="text-link" onClick={() => setView("timeline")}>全部回忆 <Icon name="chevron" size={13} /></button>
            </div>
            {recentMemories.length ? (
              <div className="memory-list">
                {recentMemories.map((memory) => (
                  <button className="memory-row" key={memory.id} type="button" onClick={() => setDetail(memory)} style={{ width: "100%", borderTop: 0, borderRight: 0, borderLeft: 0, background: "transparent", cursor: "pointer", textAlign: "left" }}>
                    <span className={`memory-swatch swatch-${memory.color}`} aria-hidden="true">{memory.mood === "开心" ? "☼" : memory.mood === "感动" ? "♡" : "✿"}</span>
                    <span className="memory-row-copy"><span className="memory-row-title">{memory.title}</span><span className="memory-row-meta"><span>{shortDate(memory.date)}</span><span>·</span><span>{memory.mood}</span>{memory.tags.slice(0, 1).map((tag) => <span key={tag}>· {tag}</span>)}</span></span>
                    <Icon name="chevron" size={15} />
                  </button>
                ))}
              </div>
            ) : (
              <EmptyState title="还没有收藏回忆" body="今天发生的小事，也可以是值得珍藏的故事。"><button type="button" className="button button-primary" onClick={() => openEditor()}>写下第一段回忆</button></EmptyState>
            )}
          </section>
          <section className="panel mood-panel">
            <div className="section-heading"><h2>本月心情</h2><span className="tag-pill">{monthMemories.length} 条记录</span></div>
            <p className="mood-intro">从写下的日子里，看看最近的心情。</p>
            {moodCounts.length ? (
              <div className="mood-bars">
                {moodCounts.map(({ mood, count }) => <div className="mood-bar-row" key={mood}><span>{mood}</span><div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max(14, (count / highestMood) * 100)}%` }} /></div><b>{count}</b></div>)}
              </div>
            ) : <p className="page-subtitle">多记录一些，心情会慢慢显现。</p>}
          </section>
        </div>
      </>
    );
  }

  function renderJar() {
    return (
      <>
        {renderHeader("我的回忆罐", "每张小卡片，都装着一个属于你的瞬间。")}
        <div className="content-panel jar-page-grid">
          <div className="jar-page-stage">
            <JarIllustration count={activeMemories.length} onClick={drawMemory} className={shaking ? "shaking" : ""} />
          </div>
          <div>
            <div className="section-heading">
              <div><h2>收藏了 {activeMemories.length} 段回忆</h2><small>轻轻点一下罐子，抽一张看看</small></div>
              <button type="button" className="button button-soft" onClick={drawMemory}><Icon name="sparkle" size={15} />随机抽一张</button>
            </div>
            {activeMemories.length ? <div className="memory-grid">{activeMemories.map((memory) => <MemoryCard key={memory.id} {...memoryActions(memory)} />)}</div> : <EmptyState title="罐子还空着" body="给未来的自己放进第一张小卡片吧。"><button type="button" className="button button-primary" onClick={() => openEditor()}>记下第一段回忆</button></EmptyState>}
          </div>
        </div>
      </>
    );
  }

  function renderTimeline() {
    const grouped = filteredMemories.reduce<Record<string, Memory[]>>((groups, memory) => {
      const key = memory.date.slice(0, 7);
      groups[key] ??= [];
      groups[key].push(memory);
      return groups;
    }, {});
    return (
      <>
        {renderHeader("时间轴", "沿着日子的纹理，重新遇见那些闪光的时刻。", <button type="button" className="button button-primary" onClick={() => openEditor()}><Icon name="plus" size={15} />记录回忆</button>)}
        <section className="content-panel">
          {filteredMemories.length ? <div className="timeline">
            {Object.entries(grouped).map(([month, items]) => (
              <div className="timeline-group" key={month}>
                <h2 className="timeline-date">{month.replace("-", " 年 ")} 月</h2>
                {items.map((memory) => <MemoryCard key={memory.id} {...memoryActions(memory)} />)}
              </div>
            ))}
          </div> : <EmptyState title="这里还没有回忆" body="当你开始记录，属于你的时间轴就会慢慢展开。"><button type="button" className="button button-primary" onClick={() => openEditor()}>记下第一段回忆</button></EmptyState>}
        </section>
      </>
    );
  }

  function renderSearch() {
    return (
      <>
        {renderHeader("找回一段回忆", "试试搜索标题、故事里的词语、心情或标签。")}
        <section className="content-panel">
          <label className="search-field">
            <Icon name="search" size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索回忆、心情或标签…" aria-label="搜索回忆" autoFocus />
            {search && <button type="button" className="small-icon-button" onClick={() => setSearch("")} aria-label="清除搜索"><Icon name="close" size={14} /></button>}
          </label>
          <div className="section-heading"><h2>{search ? `找到 ${filteredMemories.length} 段回忆` : `全部 ${filteredMemories.length} 段回忆`}</h2><small>搜索仅在当前浏览器保存的记录中进行</small></div>
          {filteredMemories.length ? <div className="memory-grid">{filteredMemories.map((memory) => <MemoryCard key={memory.id} {...memoryActions(memory)} />)}</div> : <EmptyState title={search ? "没有找到这段回忆" : "你的回忆罐还空着"} body={search ? "换一个关键词试试，也可以搜索心情或标签。" : "先记下一个小瞬间，以后就能轻松找回。"} />}
        </section>
      </>
    );
  }

  function renderReports() {
    const today = new Date(`${todayISO || "2000-01-01"}T12:00:00`);
    const week = Array.from({ length: 7 }, (_, index) => {
      const day = new Date(today);
      day.setDate(day.getDate() - (6 - index));
      const key = localDate(day);
      return { label: `${day.getMonth() + 1}/${day.getDate()}`, count: activeMemories.filter((memory) => memory.date === key).length };
    });
    const maxCount = Math.max(1, ...week.map((day) => day.count));
    const tagCounts = activeMemories.flatMap((memory) => memory.tags).reduce<Record<string, number>>((acc, tag) => {
      acc[tag] = (acc[tag] ?? 0) + 1;
      return acc;
    }, {});
    const topTag = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0];
    return (
      <>
        {renderHeader("一页小小的月度回顾", "只从你记录的真实日常里，整理这段时间的光。")}
        <div className="report-grid">
          <div className="report-stat"><span>这个月的回忆</span><strong>{monthMemories.length} 段</strong></div>
          <div className="report-stat"><span>被你珍藏的瞬间</span><strong>{monthMemories.filter((memory) => memory.favorite).length} 段</strong></div>
          <div className="report-stat"><span>最常出现的标签</span><strong>{topTag?.[0] ?? "—"}</strong></div>
        </div>
        <section className="panel chart-panel">
          <h2 className="chart-title">最近 7 天，记录的脚步</h2>
          <div className="week-chart">
            {week.map((day) => <div className="chart-day" key={day.label}><div className="chart-column"><div className="chart-bar" style={{ height: `${Math.max(8, (day.count / maxCount) * 100)}%` }} title={`${day.count} 段回忆`} /></div><span>{day.label}</span></div>)}
          </div>
          <div className="report-note">这是一份基于本地记录的简单回顾，不会替你定义心情。日子有起伏都很正常，愿你记得对自己温柔一点。</div>
        </section>
        <section className="panel recent-panel" style={{ marginTop: 15 }}>
          <div className="section-heading"><h2>本月留下的故事</h2><span className="tag-pill">{monthMemories.length} 条</span></div>
          {monthMemories.length ? <div className="memory-grid">{monthMemories.map((memory) => <MemoryCard key={memory.id} {...memoryActions(memory)} />)}</div> : <EmptyState title="这个月还没有记录" body="月度回顾只展示你亲自写下的真实内容。"><button type="button" className="button button-primary" onClick={() => openEditor()}>记下今天</button></EmptyState>}
        </section>
      </>
    );
  }

  function renderTrash() {
    return (
      <>
        {renderHeader("回收站", "移入回收站的回忆可以恢复；永久删除后将无法找回。")}
        <section className="content-panel">
          {trashMemories.length ? <div className="memory-grid">{trashMemories.map((memory) => <MemoryCard key={memory.id} {...memoryActions(memory, true)} />)}</div> : <EmptyState title="回收站是空的" body="删除的回忆会先放在这里，让你有机会重新找回。"><button type="button" className="button button-soft" onClick={() => setView("timeline")}>回到时间轴</button></EmptyState>}
        </section>
      </>
    );
  }

  function renderSettings() {
    return (
      <>
        {renderHeader("设置与数据", "照顾好你的回忆，也照顾好保存它们的方式。")}
        <section className="content-panel">
          <div className="settings-list">
            <div className="settings-row"><div><strong>本地数据备份</strong><p>导入或下载 JSON 文件；导入时保留现有回忆并跳过重复编号。备份包含回忆正文和回收站内容。</p></div><div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 8 }}><input ref={importInputRef} type="file" accept=".json,application/json" hidden aria-label="选择 MemoryJar JSON 备份文件" onChange={(event) => void importBackup(event.target.files?.[0])} /><button type="button" className="button button-soft" onClick={() => importInputRef.current?.click()}><Icon name="restore" size={15} />导入备份</button><button type="button" className="button button-soft" onClick={exportBackup}><Icon name="download" size={15} />导出备份</button></div></div>
            <div className="settings-row"><div><strong>当前保存位置</strong><p>此设备浏览器的本地存储；不会同步到其他设备或云端。</p></div><span className="tag-pill">{storageReady ? "可用" : "需检查"}</span></div>
            <div className="settings-row"><div><strong>回收站</strong><p>{trashMemories.length} 段回忆在回收站中，可恢复或永久删除。</p></div><button type="button" className="button button-soft" onClick={() => setView("trash")}>管理回收站 <Icon name="chevron" size={14} /></button></div>
            <div className="settings-row"><div><strong>数据重置</strong><p>清除当前设备里的所有 MemoryJar 记录。这不会影响已下载的备份。</p></div><button type="button" className="button button-danger" onClick={() => {
              if (!window.confirm("确定要清除当前浏览器中的所有回忆吗？建议先下载备份。")) return;
              setMemories([]);
              showToast("本地回忆已清空。");
            }}>清除本地数据</button></div>
          </div>
        </section>
        <section className="panel recent-panel" style={{ marginTop: 16 }}>
          <div className="section-heading"><h2>关于 MemoryJar 本地体验版</h2><Icon name="leaf" size={16} /></div>
          <p className="page-subtitle">MemoryJar 希望把生活里的小幸福，收藏成未来可以打开的礼物。当前版本以浏览器本地存储实现核心体验；暂不提供账号注册、云同步、照片上传、AI 服务、真实支付或服务端数据隔离。请勿在共享设备保存敏感信息。</p>
        </section>
      </>
    );
  }

  const content = {
    home: renderHome,
    jar: renderJar,
    timeline: renderTimeline,
    search: renderSearch,
    reports: renderReports,
    trash: renderTrash,
    settings: renderSettings,
  }[view]();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="jar" size={20} /></div>
          <div><p className="brand-name">MemoryJar</p><p className="brand-caption">KEEP THE LITTLE THINGS</p></div>
        </div>
        <p className="nav-label">你的空间</p>
        <nav className="nav-list" aria-label="主导航">
          {navItems.map((item) => <button key={item.id} type="button" className={`nav-item ${view === item.id ? "active" : ""}`} onClick={() => setView(item.id)}><Icon name={item.icon} size={17} />{item.label}{item.id === "jar" && <span className="nav-count">{activeMemories.length}</span>}</button>)}
          <button type="button" className={`nav-item ${view === "trash" ? "active" : ""}`} onClick={() => setView("trash")}><Icon name="trash" size={17} />回收站{trashMemories.length > 0 && <span className="nav-count">{trashMemories.length}</span>}</button>
          <button type="button" className={`nav-item ${view === "settings" ? "active" : ""}`} onClick={() => setView("settings")}><Icon name="settings" size={17} />设置与数据</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-note"><Icon name="lock" size={15} /><div><strong>回忆只留在这台设备</strong><span>本地体验版，暂不上传云端</span></div></div>
          <div className="user-chip"><div className="avatar">M</div><div><p className="user-name">我的回忆空间</p><p className="user-plan">个人体验版</p></div></div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">我的空间　/　<strong>{currentViewLabel}</strong></div>
          <div className="topbar-right"><span className="today-label">{todayLabel}</span><button type="button" className="icon-button" aria-label="打开设置" onClick={() => setView("settings")}><Icon name="user" size={16} /></button></div>
        </header>
        <header className="mobile-header">
          <div className="brand"><div className="brand-mark"><Icon name="jar" size={18} /></div><div><p className="brand-name">MemoryJar</p><p className="brand-caption">KEEP THE LITTLE THINGS</p></div></div>
          <button type="button" className="icon-button" aria-label="打开设置" onClick={() => setView("settings")}><Icon name="user" size={16} /></button>
        </header>
        <div className="main-content">{content}</div>
      </main>
      <nav className="mobile-nav" aria-label="移动端主导航">
        {mobileItems.map((item) => item.id === "create"
          ? <button className="mobile-nav-item create" key={item.id} type="button" onClick={() => openEditor()}><span><Icon name={item.icon} size={20} /></span><span>{item.label}</span></button>
          : <button className={`mobile-nav-item ${view === item.id ? "active" : ""}`} key={item.id} type="button" onClick={() => setView(item.id)}><Icon name={item.icon} size={19} /><span>{item.label}</span></button>)}
      </nav>
      {formOpen && <MemoryForm initial={editing} onClose={() => { setFormOpen(false); setEditing(undefined); }} onSave={saveMemory} />}
      {detail && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDetail(undefined); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><div className="modal-header"><div><h2 id="detail-title">{detail.title}</h2><p>{formatDate(detail.date)} · {detail.mood}{detail.tags.length ? ` · ${detail.tags.join(" / ")}` : ""}</p></div><button type="button" className="icon-button" onClick={() => setDetail(undefined)} aria-label="关闭"><Icon name="close" /></button></div><div className="memory-detail">{detail.content}</div><div className="modal-footer"><button type="button" className={`button ${detail.favorite ? "button-soft" : "button-primary"}`} onClick={() => { toggleFavorite(detail); setDetail({ ...detail, favorite: !detail.favorite }); }}><Icon name="heart" size={15} />{detail.favorite ? "取消珍藏" : "珍藏这段回忆"}</button><button type="button" className="button button-soft" onClick={() => { setDetail(undefined); openEditor(detail); }}><Icon name="edit" size={14} />编辑回忆</button></div></section></div>}
      {drawn && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDrawn(undefined); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="draw-title"><div className="modal-header"><div><p className="eyebrow">A LITTLE MEMORY FOR YOU</p><h2 id="draw-title">今天，和这段回忆重逢。</h2><p>{formatDate(drawn.date)} · {drawn.mood}</p></div><button type="button" className="icon-button" onClick={() => setDrawn(undefined)} aria-label="关闭"><Icon name="close" /></button></div><div className="memory-detail"><strong>{drawn.title}</strong><br /><br />{drawn.content}</div><div className="modal-footer"><button type="button" className="button button-soft" onClick={drawMemory}><Icon name="sparkle" size={15} />再抽一张</button><button type="button" className="button button-primary" onClick={() => { setDrawn(undefined); setDetail(drawn); }}>打开这段回忆 <Icon name="arrow" size={14} /></button></div></section></div>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
