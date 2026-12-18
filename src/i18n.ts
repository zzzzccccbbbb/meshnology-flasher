export type Lang = 'en' | 'zh';

export const STRINGS = {
  en: {
    // ===== Hero / nav =====
    // (eyebrow / heroTitle* / lead / ctaConnect / ctaHow / badges /
    //  navDocs removed in v0.3.1 — the user asked for a leaner page
    //  with no marketing copy. Only the language switcher remains in
    //  the header.)
    footer1: 'Meshnology · Web Flasher',
        footer2: 'Firmware never leaves this device · MIT License',

        // ===== 16302-style page head + two-column file box =====
        pageTitle: 'Firmware Flashing Tool',
        pageDesc: 'Flash local firmware straight from the browser with no extra software — supports the whole ESP32 family over Web Serial.',
        colDevice: 'Connect device',
        colFirmware: 'Select firmware',
        burnSingle: 'Flash single file',
                burnMulti: 'Flash multi file',
                burnCatalog: 'Flash device firmware',

    // ===== Step 1: Connect serial port =====
    step1Label: 'Step 01',
    step1Title: 'Connect your board',
    step1Desc: 'Use Chrome or Edge. Web Serial will prompt you to pick a USB-UART port (CH340, CP210x, FTDI, ESP32-S3 native USB, etc.).',
    step1Btn: 'Choose serial port',
    step1StatusDisc: 'Disconnected',
    step1StatusConn: 'Connected',
    step1StatusUnsup: 'Browser unsupported',
    step1LogChoose: 'Click "Choose serial port" to begin.',
    step1LogGranted: 'Port opened. Vendor: ',
    step1LogCancelled: 'Port selection cancelled.',
    step1LogFail: 'Cannot open port. Close other serial monitors and retry.',
    step1LogBoot: 'If the board is not detected, hold the <b>BOOT</b> button while plugging it in.',

    // ===== Step 2: Pick firmware (mode A: upload | mode B: catalog) =====
    step2Label: 'Step 02',
    step2Title: 'Pick firmware',
    // v0.3.4: step2DescUpload / step2DescCatalog were removed — the
        // per-mode description paragraph under the firmware column title was
        // redundant with the two source tabs right below it.
        tabSingle: 'Single merged .bin',
    tabMulti: 'Multiple files + offsets',
    dropTitle: 'Drop .bin files here',
    dropTitleNrf: 'Drop .hex, .dfu or .bin here',
    burnNrf: 'Flash over DFU',
    nrfModeNormal: 'Flash',
    nrfModeErase: 'Erase flash & flash',
    nrfModeHint: 'The flash command writes the firmware; the DFU start command erases the pages it covers. Erase flash & flash wipes every page the image covers first, which is what you want when the board holds stale data.',
    dropBrowse: 'browse from your computer',
    dropEmpty: 'No file selected yet.',
    browseCatalog: '…or pick from the device catalog',
        useLocalBin: '…or use a local .bin file',
        // v0.3.3: browseCatalog / useLocalBin are no longer referenced — the
        // ghost "...or pick from the device catalog" button was replaced by
        // a real two-tab source switch (srcUpload / srcCatalog).
        srcUpload: 'Local upload',
        srcCatalog: 'Pick a device',
    catalogDeviceLabel: 'Device',
    catalogFirmwareLabel: 'Firmware',
    catalogFirmwareName: (kind: string) =>
      kind === 'meshtastic' ? 'Meshtastic' : 'MeshCore',
    catalogVersionLabel: 'Firmware version',
    catalogLoading: 'Loading catalog…',
    catalogEmpty: 'No devices in the catalog yet.',
    catalogDeviceMissing: 'Device not found. Pick another.',
    catalogVersionMissing: 'Version not found. Showing latest 5.',
    catalogBackToPicker: '← back to device list',
    catalogPickAnother: 'Pick another version',
    catalogBack: '← switch mode',
    catalogSelected: (deviceName: string, version: string, size: string) =>
          `${deviceName} · ${version} · ${size}`,
    configTitle: 'Flash parameters',
    configMode: 'Mode',
    configFreq: 'Frequency',
    configSize: 'Flash size',
    configSizeDetect: 'Read it now',
    configSizeDetectedOk: 'This board reports {size}. The flash run reads it again anyway.',
    configSizeDetectedUnknown: 'This board reports {size}, which the dropdown has no entry for.',
    configAuto: 'Auto',
    configHint: 'Mode and frequency default to the safe ESP32-S3 values (DIO / 80 MHz). The flash size is read off the chip while it flashes, because esptool writes it into the bootloader header and the board will not boot if that header claims more flash than the chip has. Pick a size by hand to override it.',

    // ===== Step 3: Flash + terminal =====
    step3Label: 'Step 03',
    step3Title: 'Flash & monitor',
    step3Desc: 'Live output from esptool runs in the terminal below. Do not unplug during flashing.',
    chipLabel: 'Chip',
    // v0.3.7: chip family picker in the left column. ESP32 keeps the
    // esptool.js ROM path; nRF52840 uses the UF2 bootloader + WebUSB path,
    // which is a different transport and a different file format.
    chipFamilyLabel: 'Chip family',
    chipFamilyEsp32: 'ESP32 family',
    chipFamilyNrf: 'Nordic nRF52840',
    chipFamilyHintEsp: 'Firmware is .bin; the chip is detected when the board connects.',
    chipFamilyHintNrf: 'Firmware is .hex or .bin, flashed over Nordic DFU. No buttons needed — the board reboots into the bootloader by itself.',
    nrfBootBtn: 'Connect serial port',
    nrfBootHint: 'Plug in the board over USB. The 1200-baud touch reset puts it into DFU mode.',
    nrfBlocks: 'Flash pages',
    nrfFamilyMismatch: 'The bootloader reports a different chip than this firmware.',
    nrfNotReady: 'Not connected yet.',
    chipUnknown: '— (connect first)',
    flashBtn: 'Start flashing',
    flashBtnCatalog: (version: string) => `Flash ${version}`,
    abortBtn: 'Cancel',
    progressIdle: 'Ready.',
    progressConnecting: 'Opening serial port…',
    progressSyncing: 'Synchronizing with ROM bootloader…',
    progressDetecting: 'Detecting chip…',
    progressErasing: 'Erasing flash…',
    progressWriting: 'Writing',
    progressVerifying: 'Verifying…',
    progressRestarting: 'Restarting board…',
    progressDone: 'Done.',
    progressCancelled: 'Cancelled.',
    progressEmpty: 'Add a firmware file and connect a board to begin.',
    progressFetching: (sizeMB: string) => `Fetching firmware (${sizeMB} MB) and verifying SHA-256…`,
    terminalLabel: 'Terminal',
    terminalEmpty: 'No output yet.',

    // ===== Errors =====
    errBrowserUnsupported: 'Web Serial not available. Use Chrome 89+ or Edge 89+.',
    errNoPort: 'Connect a serial port first.',
    errNoFirmware: 'Add a .bin file first.',
    errSyncTimeout: 'ROM sync failed. Hold BOOT while plugging in, then retry.',
    errChipUnknown: 'Unknown chip — esptool.js could not identify this device.',
    errBinTooLarge: 'Firmware exceeds detected flash size.',
    errErase: 'Flash erase failed.',
    errWrite: 'Flash write failed.',
    errVerify: 'MD5 verification failed.',
    errPortDisconnect: 'Serial port disconnected during flash.',
    errAborted: 'Cancelled by user.',
    errPortAlreadyOpen: 'Serial port is already open. Close other apps using it (Arduino IDE, PuTTY, etc.) and retry.',
    errCatalogLoad: 'Failed to load the firmware catalog. Check your network and try again.',
    errCatalogInvalid: 'Catalog entry is invalid (bad version or sha256).',
    errFirmwareCorrupted: 'Firmware SHA-256 does not match the catalog entry. Refusing to flash.',
    errBinSizeMismatch: 'Downloaded size does not match the catalog. CDN may be serving a stale file.',
    errBinMissing: 'Firmware .bin is in the catalog but not in the deployment. Report this to the owner.',

    // ===== Misc =====
    removeAria: 'Remove',
    offsetLabel: 'offset',
    filesCount: (n: number) => `${n} file${n > 1 ? 's' : ''}`,
    bytes: (s: string, n: number) => `${s} · ${n}`,
    formatProgress: (written: number, total: number) => {
      const w = written < 1024 ? `${written} B` : `${(written / 1024 / 1024).toFixed(2)} MB`;
      const t = total < 1024 ? `${total} B` : `${(total / 1024 / 1024).toFixed(2)} MB`;
      const pct = total > 0 ? Math.floor((written / total) * 100) : 0;
      return `${w} / ${t} (${pct}%)`;
    },
    formatMb: (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`,
  },
  zh: {
    // ===== Hero / nav =====
    // (eyebrow / heroTitle* / lead / ctaConnect / ctaHow / badges /
    //  navDocs removed — see en above.)
    footer1: 'Meshnology · 网页烧录',
        footer2: '固件不会离开此设备 · MIT 开源',

        // ===== 16302 风格页头 + 双列 file-box =====
        pageTitle: '本地固件烧录工具',
        pageDesc: '无需安装任何软件，直接在浏览器里把本地固件烧录到设备中，支持 ESP32 全系芯片。',
        colDevice: '连接设备',
        colFirmware: '选择固件文件',
        burnSingle: '单文件烧录',
                burnMulti: '多文件烧录',
                burnCatalog: '烧录设备固件',

    // ===== Step 1: Connect serial port =====
    step1Label: '步骤 01',
    step1Title: '连接开发板',
    step1Desc: '请使用 Chrome 或 Edge。Web Serial 会弹出串口选择器（支持 CH340、CP210x、FTDI、ESP32-S3 原生 USB 等）。',
    step1Btn: '选择串口',
    step1StatusDisc: '未连接',
    step1StatusConn: '已连接',
    step1StatusUnsup: '浏览器不支持',
    step1LogChoose: '点击"选择串口"开始。',
    step1LogGranted: '串口已打开。芯片厂商：',
    step1LogCancelled: '已取消串口选择。',
    step1LogFail: '无法打开串口。请先关闭其他串口监视器后重试。',
    step1LogBoot: '若设备未被识别，请按住 <b>BOOT</b> 键后重新插入设备。',

    // ===== Step 2: Pick firmware (mode A: upload | mode B: catalog) =====
    step2Label: '步骤 02',
    step2Title: '选择固件',
    // v0.3.4: step2DescUpload / step2DescCatalog 已删除（见 en 说明）
        tabSingle: '单个合并 .bin',
    tabMulti: '多个文件 + 偏移',
    dropTitle: '拖放 .bin 文件到这里',
    dropTitleNrf: '拖放 .hex、.dfu 或 .bin 文件到这里',
    burnNrf: '通过 DFU 烧录',
    nrfModeNormal: '烧录',
    nrfModeErase: '擦除闪存并烧录',
    nrfModeHint: '「烧录」直接写入固件，DFU 的 start 命令会顺带擦掉它覆盖的页。「擦除闪存并烧录」会先把镜像覆盖的每一页都显式擦一遍，适合板上留着旧数据的情况。',
    dropBrowse: '从电脑选择',
    dropEmpty: '尚未选择文件。',
    browseCatalog: '…或从设备目录中选择',
        useLocalBin: '…或使用本地 .bin 文件',
        // 见上方 en 说明：browseCatalog / useLocalBin 已不再被引用
        srcUpload: '本地上传',
        srcCatalog: '选择设备',
    catalogDeviceLabel: '设备',
    catalogFirmwareLabel: '固件',
    catalogFirmwareName: (kind: string) =>
      kind === 'meshtastic' ? 'Meshtastic' : 'MeshCore',
    catalogVersionLabel: '固件版本',
    catalogLoading: '正在加载目录…',
    catalogEmpty: '目录中暂无设备。',
    catalogDeviceMissing: '未找到该设备，请选择其他。',
    catalogVersionMissing: '未找到该版本，显示最近 5 个。',
    catalogBackToPicker: '← 返回设备列表',
    catalogPickAnother: '选择其他版本',
    catalogBack: '← 切换模式',
    catalogSelected: (deviceName: string, version: string, size: string) =>
          `${deviceName} · ${version} · ${size}`,
    configTitle: 'Flash 参数',
    configMode: '模式',
    configFreq: '频率',
    configSize: '容量',
    configSizeDetect: '立即读取',
    configSizeDetectedOk: '这块板子报告的容量是 {size}。烧录时还会再读一次。',
    configSizeDetectedUnknown: '这块板子报告的容量是 {size}，下拉框里没有对应选项。',
    configAuto: '自动',
    configHint: '模式和频率默认用 ESP32-S3 的安全值（DIO / 80 MHz）。flash 容量会在烧录时从芯片读取——esptool 会把它写进 bootloader 头，如果那里写的容量超过芯片实际容量，板子就起不来。想手动指定可以自己选。',

    // ===== Step 3: Flash + terminal =====
    step3Label: '步骤 03',
    step3Title: '烧录与监控',
    step3Desc: 'esptool 的实时输出显示在下方终端。烧录过程中请勿断开连接。',
    chipLabel: '芯片',
    // 见上方 en 说明：nRF52840 走 UF2 bootloader + WebUSB
    chipFamilyLabel: '芯片系列',
    chipFamilyEsp32: 'ESP32 系列',
    chipFamilyNrf: 'Nordic nRF52840',
    chipFamilyHintEsp: '固件为 .bin，连接设备时自动识别芯片型号。',
    chipFamilyHintNrf: '固件为 .hex 或 .bin，通过 Nordic DFU 烧录。无需按键 —— 设备会自己复位进 bootloader。',
    nrfBootBtn: '连接串口',
    nrfBootHint: '用 USB 线连接开发板。1200 波特率触碰复位会让它进入 DFU 模式。',
    nrfBlocks: 'Flash 页数',
    nrfFamilyMismatch: 'bootloader 报告的芯片与固件不匹配。',
    nrfNotReady: '尚未连接。',
    chipUnknown: '—（请先连接）',
    flashBtn: '开始烧录',
    flashBtnCatalog: (version: string) => `烧录 ${version}`,
    abortBtn: '取消',
    progressIdle: '就绪。',
    progressConnecting: '正在打开串口…',
    progressSyncing: '正在与 ROM bootloader 同步…',
    progressDetecting: '正在识别芯片…',
    progressErasing: '正在擦除 flash…',
    progressWriting: '正在写入',
    progressVerifying: '正在校验…',
    progressRestarting: '正在重启开发板…',
    progressDone: '完成。',
    progressCancelled: '已取消。',
    progressEmpty: '请选择固件文件并连接开发板。',
    progressFetching: (sizeMB: string) => `正在下载固件（${sizeMB} MB）并校验 SHA-256…`,
    terminalLabel: '终端',
    terminalEmpty: '暂无输出。',

    // ===== Errors =====
    errBrowserUnsupported: '当前浏览器不支持 Web Serial。请使用 Chrome 89+ 或 Edge 89+。',
    errNoPort: '请先连接串口。',
    errNoFirmware: '请先选择 .bin 文件。',
    errSyncTimeout: 'ROM 同步失败。请按住 BOOT 键后重新插入设备再试。',
    errChipUnknown: '无法识别芯片 —— esptool-js 未能确认设备型号。',
    errBinTooLarge: '固件超出检测到的 flash 容量。',
    errErase: 'Flash 擦除失败。',
    errWrite: 'Flash 写入失败。',
    errVerify: 'MD5 校验失败。',
    errPortDisconnect: '烧录过程中串口已断开。',
    errAborted: '已取消。',
    errPortAlreadyOpen: '串口已被其他程序占用（Arduino IDE / PuTTY 等）。请关闭后重试。',
    errCatalogLoad: '目录加载失败。请检查网络后重试。',
    errCatalogInvalid: '目录项无效（版本号或 SHA-256 错误）。',
    errFirmwareCorrupted: '固件 SHA-256 与目录项不一致。拒绝烧录。',
    errBinSizeMismatch: '下载大小与目录项不一致，CDN 可能返回了旧文件。',
    errBinMissing: '固件 .bin 在目录中但部署里没有。请联系作者。',

    // ===== Misc =====
    removeAria: '移除',
    offsetLabel: '地址',
    filesCount: (n: number) => `${n} 个文件`,
    bytes: (s: string, n: number) => `${s} · ${n}`,
    formatProgress: (written: number, total: number) => {
      const w = written < 1024 ? `${written} B` : `${(written / 1024 / 1024).toFixed(2)} MB`;
      const t = total < 1024 ? `${total} B` : `${(total / 1024 / 1024).toFixed(2)} MB`;
      const pct = total > 0 ? Math.floor((written / total) * 100) : 0;
      return `${w} / ${t} (${pct}%)`;
    },
    formatMb: (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`,
  },
};
