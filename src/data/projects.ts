export interface ProjectMetadata {
  slug: string;
  name: string;
  description: string;
  descriptionFa: string;
  tags: string[];
  status: string;
  role: string;
}

/**
 * Optional presentation metadata for repositories that need a curated title,
 * description, or role. Repository discovery itself is always live from
 * GitHub; this map never controls visibility or repository membership.
 */
export const projectMetadata: Record<string, ProjectMetadata> = {
  'glandjs/gland': {
    slug: 'glandjs',
    name: 'GlandJS',
    description: 'An event-driven Node.js framework for modular server-side applications. Its message-oriented architecture keeps feature modules independent from the transport and implementation behind them.',
    descriptionFa: 'چارچوبی رویدادمحور برای ساخت برنامه‌های سمت سرور با Node.js. معماری پیام‌محور آن کمک می‌کند بخش‌های مختلف برنامه مستقل بمانند و به جزئیات انتقال پیام یا پیاده‌سازی یکدیگر وابسته نشوند.',
    tags: ['Node.js', 'Event-driven', 'Framework'],
    status: 'Active development',
    role: 'Creator / maintainer',
  },
  'cdin-editor/cdin': {
    slug: 'cdin',
    name: 'CDIN',
    description: 'A modular cross-platform editor ecosystem built from independently maintained components. Work spans editor architecture and its surrounding runtime and tooling.',
    descriptionFa: 'اکوسیستمی ماژولار برای یک ویرایشگر چندسکویی که از اجزای جداگانه و قابل‌نگه‌داری تشکیل شده است؛ از معماری خود ویرایشگر تا محیط اجرا و ابزارهای پیرامونی.',
    tags: ['Editor', 'Cross-platform', 'Modular'],
    status: 'Active development',
    role: 'Contributor',
  },
  'm-mdy-m/idios': {
    slug: 'idios',
    name: 'IDIOS',
    description: 'A local-first personal workspace for learning, planning, repositories, notes, reading, and development, with CLI and installable web interfaces.',
    descriptionFa: 'محیط کاری شخصی و local-first برای یادگیری، برنامه‌ریزی، مدیریت مخزن‌ها، یادداشت‌برداری، مطالعه و توسعه؛ با رابط خط فرمان و نسخهٔ وب قابل نصب.',
    tags: ['Local-first', 'Workspace', 'SQLite'],
    status: 'In development',
    role: 'Creator',
  },
  'm-mdy-m/log.c': {
    slug: 'log-c',
    name: 'log.c',
    description: 'A C11 logging library with explicit logger instances, structured records, configurable output sinks, and a versioned C ABI.',
    descriptionFa: 'کتابخانهٔ ثبت گزارش برای C11 با نمونه‌های مستقل logger، رکوردهای ساخت‌یافته، مقصدهای خروجی قابل تنظیم و رابط ABI نسخه‌بندی‌شده.',
    tags: ['Library', 'C ABI', 'Systems'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/pipeline': {
    slug: 'pipeline',
    name: 'Pipeline',
    description: 'A compact task runner and reusable CI workflow toolkit. The same task graph can run locally or through GitHub Actions and GitLab CI.',
    descriptionFa: 'ابزاری سبک برای اجرای وظایف و مجموعه‌ای از گردش‌کارهای CI قابل استفادهٔ مجدد؛ یک گراف وظیفه می‌تواند هم روی سیستم شخصی و هم در GitHub Actions یا GitLab CI اجرا شود.',
    tags: ['CI/CD', 'Automation', 'Build'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/gix': {
    slug: 'gix',
    name: 'GIX',
    description: 'A small cross-platform command-line tool that makes a Git branching workflow repeatable and safer by default.',
    descriptionFa: 'ابزار خط فرمانی کوچک و چندسکویی برای منظم‌تر و امن‌تر کردن روند کار با شاخه‌های Git؛ با آن می‌توان یک روال شاخه‌سازی تکرارپذیر داشت.',
    tags: ['Git', 'CLI', 'Developer tools'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/psx': {
    slug: 'psx',
    name: 'PSX',
    description: 'A command-line tool for inspecting project structures and working with project layouts.',
    descriptionFa: 'ابزار خط فرمان برای بررسی ساختار پروژه‌ها و کار با چیدمان پوشه‌ها و فایل‌های آن‌ها.',
    tags: ['CLI', 'Tooling'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/agas': {
    slug: 'agas',
    name: 'Agas',
    description: 'An HTTP client for making and inspecting requests directly from the terminal.',
    descriptionFa: 'کلاینت HTTP برای فرستادن درخواست و بررسی پاسخ‌ها مستقیماً از داخل ترمینال؛ بدون نیاز به خروج از محیط خط فرمان.',
    tags: ['HTTP', 'CLI', 'Networking'],
    status: 'Experimental',
    role: 'Creator',
  },
  'm-mdy-m/ftx.vim': {
    slug: 'ftx-vim',
    name: 'FTX.vim',
    description: 'A lightweight file-tree explorer for Vim and Neovim workflows.',
    descriptionFa: 'مرورگر سبک درخت فایل برای گردش‌کارهای Vim و Neovim؛ برای جابه‌جایی و دیدن ساختار پروژه از داخل ویرایشگر.',
    tags: ['Vim', 'Editor tooling'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/Talken': {
    slug: 'talken',
    name: 'Talken',
    description: 'A minimal phone and operating-system concept, beginning with a software simulator and a deliberately constrained interface.',
    descriptionFa: 'ایده‌ای برای یک تلفن و سیستم‌عامل مینیمال با رابطی آگاهانه ساده و محدود؛ مسیر کار از شبیه‌ساز نرم‌افزاری شروع می‌شود تا پیش از ساخت سخت‌افزار، رفتار و تجربهٔ کاربری آن آزموده شود.',
    tags: ['Embedded', 'Simulation', 'Product design'],
    status: 'Exploration',
    role: 'Creator',
  },
  'm-mdy-m/shelf': {
    slug: 'shelf',
    name: 'Shelf',
    description: 'A local-first reading environment for PDF documents and study notes.',
    descriptionFa: 'محیطی local-first برای خواندن اسناد PDF و نگه‌داری یادداشت‌های مطالعه؛ با تمرکز بر دسترسی و مدیریت محلی محتوا.',
    tags: ['PDF', 'Reading', 'Local-first'],
    status: 'In development',
    role: 'Creator',
  },
  'medishen/qiks': {
    slug: 'qiks',
    name: 'QIKS',
    description: 'A compact cache library in the TypeScript and JavaScript package ecosystem.',
    descriptionFa: 'کتابخانه‌ای جمع‌وجور برای cache در اکوسیستم بسته‌های TypeScript و JavaScript.',
    tags: ['Caching', 'npm', 'Library'],
    status: 'Maintained',
    role: 'Organization repository',
  },
};
