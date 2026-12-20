var payloadsPath = "./includes/payloads/Bins/";
var legacyPayloadsPath = "./includes/payloads/Legacy/";
var homebrewPath = "./includes/payloads/Homebrew/";
var linuxPath = "./includes/payloads/Linux/";

var payloadsList = [
  {
    id: "FTP",
    name: "FTP",
    author: "Scene Collective",
    description: "فعال‌کردن دسترسی سرور FTP برای انتقال فایل‌ها.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-ftp.bin",
    legacySrc: legacyPayloadsPath + "ps4-ftp-legacy.bin"
    
  },
  {
    id: "ExploitBinLoader",
    name: "Exploit Bin Loader",
    author: "Exploit",
    description: "راه‌اندازی سرور BinLoader روی درگاه ۹۰۲۰ برای دریافت پیلودهای BIN.",
    specificFW: "4.50 - 5.07, 7.00 - 9.60",
    category: "tools",
    src: undefined,
    legacySrc: undefined
  },
  {
    id: "ElfLoader",
    name: "Elf Loader",
    author: "John T&#246;rnblom and ItsJokerZz",
    description: "راه‌اندازی سرور Elf Loader روی درگاه ۹۰۲۱ برای دریافت پیلودهای ELF.",
    specificFW: "4.71 - latest",
    category: "tools",
    src: payloadsPath + "elfldr.elf"
  },
  {
    id: "DisableUpdates",
    name: "Disable Updates",
    author: "Scene Collective",
    description: "غیرفعال‌کردن به‌روزرسانی خودکار نرم‌افزار سیستم.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-disable-updates.bin",
    legacySrc: legacyPayloadsPath + "ps4-disable-updates-legacy.bin"
  },
  {
    id: "EnableUpdates",
    name: "Enable Updates",
    author: "Scene Collective",
    description: "فعال‌کردن به‌روزرسانی خودکار نرم‌افزار سیستم.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-enable-updates.bin",
    requiresInternet: true
  },
  {
    id: "DBRebuilder",
    name: "Database Rebuilder",
    author: "4GAMER",
    description: "بازسازی پایگاه دادهٔ FPKG کنسول PS4 برای بازگرداندن نمادهای هوم‌برو به صفحهٔ اصلی.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "db-rebuilder-v0.2.bin",
    needsPayloadLoader: true
  },
  {
    id: "DetectSouthbridge",
    name: "Detect Southbridge",
    author: "ArabPixel",
    description: "شناسایی Southbridge کنسول PS4؛ برای راه‌اندازی لینوکس روی PS4 کاربرد دارد.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-southbridge-detector.bin"
  },
  {
    id: "EnableBrowser",
    name: "PS4 Enable Browser",
    author: "Scene Collective",
    description: "فعال‌سازی دائمی مرورگر بدون نیاز به ورود به حساب PSN.",
    specificFW: "4.50 - 5.07",
    category: "tools",
    legacySrc: legacyPayloadsPath + "ps4-enable-browser-legacy.bin"
  },
  {
    id: "FanThreshold",
    name: "Fan Threshold",
    author: "Scene Collective",
    description: "تنظیم الگوی کارکرد فن خنک‌کنندهٔ PlayStation 4.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: null
  },
  {
    id: "WebSrv",
    name: "PS4 Websrv",
    author: "ArabPixel",
    description: "راه‌اندازی وب‌سرور روی درگاه ۸۰ کنسول PS4 برای بارگذاری پیلود از دستگاه‌های دیگر.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-websrv.bin",
    needsPayloadLoader: true,
  },
  {
    id: "NpFakeSignin",
    name: "NP Fake Signin",
    author: "earthonion",
    description: "وضعیت PSN را پس از فعال‌سازی آزمایشی به «واردشده» تغییر می‌دهد؛ برای Vue After Free کاربرد دارد.",
    specificFW: "4.71 - 14.00",
    category: "tools",
    src: payloadsPath + "np-fake-signin-ps4.elf",
    needsPayloadLoader: true
  },
  {
    id: "BackupDB",
    name: "Backup DB",
    author: "Stooged",
    description: "تهیهٔ نسخهٔ پشتیبان از پایگاه‌های داده، مجوزها و اطلاعات کاربر در PS4. پس از راه‌اندازی مجدد کارخانه‌ای ممکن است کلیدها تغییر کنند و نسخهٔ پشتیبان قابل استفاده نباشد.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-backup.bin"
  },
  {
    id: "RestoreDB",
    name: "Restore DB",
    author: "Stooged",
    description: "بازیابی اطلاعات ذخیره‌شده با پیلود Backup.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-restore.bin"
  },
  {
    id: "ExitIDU",
    name: "Exit IDU",
    author: "Scene Collective",
    description: "خروج از حالت IDU و راه‌اندازی دوبارهٔ کنسول.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-exit-idu.bin",
    requiresInternet: true,
    requiresInternet: true
  },
  {
    id: "WebRTE",
    name: "WebRTE",
    author: "Made by golden<br>updated by EchoStretch",
    description: "موتور اعمال تغییرات و کدهای کمکی در لحظه از طریق وب.",
    specificFW: "5.05, 6.72, 7.00 - 11.00",
    category: "tools",
    src: payloadsPath + "WebRTE.bin"
  },
  {
    id: "HistoryBlocker",
    name: "History Blocker",
    author: "Stooged",
    description: "جلوگیری از ذخیره و بازکردن دوبارهٔ آخرین صفحه در شروع مرورگر. برای روشن یا خاموش‌کردن دوباره اجرا کنید.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-history-blocker.bin"
  },
  {
    id: "App2USB",
    name: "App2USB",
    author: "Stooged",
    description: "انتقال غیررسمی برنامه‌های نصب‌شده به حافظهٔ USB خارجی.",
    specificFW: "4.73 - latest",
    category: "tools",
    src: payloadsPath + "ps4-app2usb.bin"
  },
  {
    id: "Linux512mb",
    name: "Linux Loader 512MB (recommended)",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ پیشنهادشده به‌دلیل پایداری روی کرنل‌های جدید با VRAM پویا (GTT).<br>اختصاص ۵۱۲ مگابایت حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-512mb.elf",
    needsPayloadLoader: true
  },
  {
    id: "Linux1024mb",
    name: "Linux Loader 1GB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 1GB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-1024mb.elf",
    needsPayloadLoader: true
  },
  {
    id: "Linux2048mb",
    name: "Linux Loader 2GB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 2GB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-2048mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux2560mb",
    name: "Linux Loader 2.5GB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 2.5GB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-2560mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux3072mb",
    name: "Linux Loader 3GB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 3GB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-3072mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux4096mb",
    name: "Linux Loader 4GB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 4GB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-4096mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux256mb",
    name: "Linux Loader 256MB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 256MB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-256mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Linux128mb",
    name: "Linux Loader 128MB",
    author: "ps4boot<br>ArabPixel, rmux",
    description: "بارگذار لینوکس برای همهٔ کنسول‌ها؛ اختصاص 128MB حافظهٔ گرافیکی.",
    specificFW: "5.05, 6.72 - 14.04",
    category: "linux",
    src: linuxPath + "linux-128mb.elf",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "PS4DebugNG",
    name: "PS4Debug-NG",
    author: "golden, Pharaoh2k",
    description: "نسخهٔ نسل جدید ps4debug برای کنسول PlayStation 4.",
    specificFW: "5.05 - 14.02",
    category: "advanced",
    src: payloadsPath + "ps4debug-ng_v1.3.4.bin"
  },
  {
    id: "PUPDecrypt",
    name: "PUP Decrypt",
    author: "andy-man",
    description: "Decrypt the contents of a firmware update file (PUP) on the PS4 to a USB<br>Needs an internet connection",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-pup-decrypt.bin",
    requiresInternet: true
  },
  {
    id: "ModuleDumper",
    name: "Module Dumper",
    author: "SocraticBliss",
    description: "Dumps the decrypted modules from /system, /system_ex, /update and the root of the filesystem to a USB device.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-module-dumper.bin",
    requiresInternet: true
  },
  {
    id: "KernelDumper",
    name: "Kernel Dumper",
    author: "Eversion",
    description: "Dumps the PS4 kernel.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-kernel-dumper.bin",
    requiresInternet: true
  },
  {
    id: "DisableASLR",
    name: "Disable ASLR",
    author: "Scene Collective",
    description: "Disables the ASLR (Address space layout randomization) to make working with memory easier/repeatable.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-disable-aslr.bin",
    requiresInternet: true
  },
  {
    id: "PermanentUART",
    name: "Permanent UART",
    author: "JTAG7371",
    description: "Enabled hardware based UART without a kernel patch, persists though updates.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-permanent-uart.bin"
  },
  {
    id: "RIFRenamer",
    name: "RIF Renamer",
    author: "Al Azif",
    description: "Renames 'fake' RIFs to 'free' RIFs for better HEN compatibility. Use this if your PKGs only work with Mira+HEN.",
    specificFW: "4.73 - latest",
    category: "advanced",
    src: payloadsPath + "ps4-rif-renamer.bin",
    requiresInternet: true
  },
  {
    id: "PSVue",
    name: "PlayStation Vue v1.24",
    author: "Sorny",
    description: "For setting up PlayStation Vue exploit.<br><strong>To setup Vue-After-Free, use vaf-install payload</strong>",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PlayStationVue-base-installer.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "vaf-install-bin",
    name: "Vue-After-Slop (vaf-install)",
    author: "TheVorkMan",
    description: "Installs PlayStation Vue exploit. Uses Vue-After-Free fork.",
    specificFW: "7.00 - 13.04",
    category: "homebrew",
    src: homebrewPath + "vaf-install-slop.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "OnlineStoreInstall",
    name: "Homebrew Store",
    author: "LightningMods",
    description: "Online Installer for the PS4 Homebrew Store.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "online-store-installer.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "ApolloSaveTool",
    name: "Apollo Save Tool",
    author: "Bucanero",
    description: "Apollo Save Tool is an application to manage save-game files on the PlayStation 4.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "ApolloSaveToolv232.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "Itemzflow",
    name: "Itemzflow Installer",
    author: "LightningMods",
    description: "Itemzflow is a Free and Open source PS4 home menu alternative Itemzflow expands the beyond limits of Sony's ShellUI.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PS4-Itemzflow-v109.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  },
  {
    id: "PS4Xplorer2.10",
    name: "File Xplorer 2.0",
    author: "Lapy",
    description: "A File Manager for the PlayStation 4 console.",
    specificFW: "4.73 - latest",
    category: "homebrew",
    src: homebrewPath + "PS4-Xplorer-210.bin",
    needsPayloadLoader: true,
    requiresInternet: true
  }
];
