---
title: 高雄市議員鄭安秝｜個人網站與選民服務系統
description: 從對外介紹議員與服務處，到民眾地圖陳情、服務處派案與進度追蹤，整合成一套網站。
date: 2026-12-15
order: 1
tags: [個人網站, 選民服務]
link: https://zheng-an-li.com
coverImage: /images/portfolio/zheng-an-li.webp
---

這個案子把對外的議員個人網站和供民眾、服務處使用的選民服務系統做成一整套。個人介紹站已上線，選民服務系統已開發完成，目前尚未對外開放。

## 先讓鳳山民眾找得到服務處

首頁用鳳山地標的線稿帶出服務區域，也提供服務處地址、電話與 LINE 聯絡入口。想進一步認識議員或查詢服務處資訊，都可以從導覽直接進入對應頁面。

## 從民眾標點到服務處跟進

民眾遇到路面、路燈等問題時，可以在地圖上標出位置，填寫問題類別與描述後送出陳情。附近已有相同問題的回報時，也可以在原案件上加一。

<figure>
  <img src="/images/portfolio/zheng-an-li-demo-petition.webp" alt="陳情表單的地圖標點步驟，橘色圖釘標示問題位置" />
  <figcaption>示範資料：民眾在地圖上標出問題的位置。</figcaption>
</figure>

服務處收到陳情後，可以從後台地圖查看案件位置，將案件分派給承辦人，再更新處理狀態。民眾可以在「我的陳情」查看進度及服務處公開的處理紀錄。

<figure>
  <img src="/images/portfolio/zheng-an-li-demo-dispatch.webp" alt="服務處後台的派案地圖與案件清單，列出待派案與處理中的示範案件" />
  <figcaption>示範資料：服務處從地圖與清單掌握案件位置、派案對象與處理狀態。</figcaption>
</figure>

系統也有可發文、留言並供服務處審核的動態牆，以及讓民眾和服務處對話的即時聊天。介紹站以 Nuxt 產出靜態頁面，選民服務系統同樣使用 Nuxt，並以 PostGIS 儲存案件位置。
