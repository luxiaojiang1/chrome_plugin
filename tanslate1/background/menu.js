// 创建右键菜单项
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "translateText",
        title: "翻译: %s",  // %s 会自动替换为选中的文本
        contexts: ["selection"]  // 仅在选中文本时显示
    });
});

// 监听右键菜单点击
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "translateText" && info.selectionText) {
        const text = info.selectionText.trim();

        try {
            // 发送 HTTP 请求到你的翻译服务器
            const response = await fetch("https://your-translation-api.com/translate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text })
            });

            const result = await response.json();

            // 在页面上显示翻译结果（通过 content script）
            chrome.tabs.sendMessage(tab.id, {
                action: "showTranslation",
                translation: result.translatedText
            });

        } catch (error) {
            console.error("翻译失败:", error);
        }
    }
});
