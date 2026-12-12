# 從好奇心到科學發展

科展的精神、態度與研究方法。這是一份教師研習／學生入門用的HTML簡報：新增一張同風格封面，接續原有40張，共41張。

## 開啟與播放

直接用瀏覽器開啟 `index.html`，並讓 `assets`、`styles.css`、`slides.js`、`app.js` 保持同一份資料夾結構。沒有外部CDN、分析追蹤或網路字型，全部內容可離線使用。

若要以本機網站檢視，在這個資料夾執行 `python -m http.server 8000`，再開啟 `http://localhost:8000`。此步驟並非播放的必要條件。

- 左右方向鍵、PageUp／PageDown、空白鍵：換頁；Shift＋空白鍵：上一頁。
- Home／End：第一頁／最後一頁。
- G：縮圖導覽，可搜尋標題與小標題。
- N：教師備忘與來源。Esc可關閉備忘或導覽。
- F：瀏覽器全螢幕；不支援時改用隱藏控制列的投影模式。
- P：投影模式；移動滑鼠或鍵盤聚焦可重新顯示控制列。
- 觸控：在簡報圖像上左右滑動換頁。
- 頁數欄可直接跳頁。網址 `#slide=29` 可直接開啟指定頁，頁碼包含新增封面。
- 教師備忘下方可列印全部41頁。

新增封面是第1頁，原簡報第1–40頁對應HTML第2–41頁。原有40頁的圖表、標題、小標題與編排保持不變；教師備忘直接從原PPTX的備忘稿擷取。

## 檔案

`index.html` 是播放介面，`slides.js` 保存頁序、文字索引與教師備忘，`assets/slide-00.webp` 是新增封面，`assets/slide-01.webp` 至 `slide-40.webp` 為原簡報的完整匯出畫面。

`docs/teacher-guide.md` 提供四個活動與20組提示詞。`docs/source-manifest.json` 記錄來源簡報SHA256與轉換方式。`docs/cover-generation.md` 保存新封面生圖提示詞。

原有40頁採PowerPoint匯出圖像，保留投影效果；文字索引及備忘可在 `slides.js` 編輯。若要改動既有頁面的投影文字或圖表，請先修改原PowerPoint，再替換對應頁圖像。新封面的標題與小標題在 `index.html` 中。

## 內容與來源

全部科展情境圖皆為AI教學示意，包含圖中海報、照片樣式與筆記，不是真實研究證據。模擬圖表在畫面與備忘中明確標示；不得把它當成實測結果。實際植物辨識與操作，另依實物、權威資料及教師審核。

第67屆等正式參賽規範、AI使用與展示規格依當屆官方原始文件核對。本教材不宣告符合全部送件規格。

內容源自使用者提供及核准的科展指南與40頁圖像簡報。相關來源保留於各頁教師備忘，包含 [NParks物種資料](https://www.nparks.gov.sg/florafaunaweb/flora/2/4/2404)、[ISEF規則參考](https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/) 與[科教館文件下載](https://twsf.ntsec.gov.tw/Article.aspx?a=42&lang=1)。ISEF規則不直接替代臺灣賽事規範。

## 公開網站

使用者已授權將GitHub儲存庫設為公開，並透過GitHub Pages發布靜態HTML簡報。

網站網址：https://prayer168.github.io/from-curiosity-to-scientific-development/

封面左側教師已依使用者要求改為男性黑熊老師，移除原女性人類教師與背景重複黑熊。
