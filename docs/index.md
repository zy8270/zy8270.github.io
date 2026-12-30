---
layout: home

hero:
  name: 工程水印相机
  text: 拍完就是成片
  tagline: 取景器里看到什么，拍出来就是什么。<br>时间、地点、天气、施工部位，按下快门那一刻就画进照片里。<br>源码公开、无广告、不用登录。
  image:
    src: /icon.png
    alt: 工程水印相机
  actions:
    - theme: brand
      text: 下载安卓版
      link: /download
    - theme: alt
      text: 五分钟上手
      link: /tutorial/
    - theme: alt
      text: 说明书
      link: /wiki/start

features:
  - icon: 🏗️
    title: 水印可以放在照片下方
    details: 拍铭牌和仪表时，把文字、二维码和角标放到照片下方。画面完整保留，底色可以单独设置。
    link: /wiki/position#below
    linkText: 设置不遮挡水印
  - icon: 🗃️
    title: 按工程和日期整理相册
    details: 筛出一个工地的照片，整天选取或长按滑选。直接分享、拼图，或分文件夹导出。
    link: /wiki/gallery
    linkText: 查看相册用法
  - icon: 🪟
    title: 液态玻璃效果
    details: 像一块真的毛玻璃贴在照片上，边缘会折射后面的画面。需要安卓 13 以上，老系统自动换成普通半透明。
  - icon: 🗂️
    title: 17 款水印版式
    details: 经典工程蓝、今日·打卡、马克·工程、巡逻……点一下就换。每款的颜色、宽窄、位置都能自己调。
  - icon: 📍
    title: 自动填地址和天气
    details: 打开就能自动定位、自动查天气。定位不准可以手动填，填了就固定用你写的。
  - icon: 🔀
    title: 一个工地一套水印
    details: 跑几个工地就建几个"工程"，底栏点一下切换。照片文件名自动带工程名，不会拍混。
  - icon: ✏️
    title: 拍完能画圈标注
    details: 拍完先给你看，能画箭头、方框、涂画笔、写字，确认没问题再存。
  - icon: 🧩
    title: 拼好一页，实拍原图也能留
    details: 现场照片和相册图片可以混排。先预览成片，再决定是否另存实拍原图。
    link: /wiki/collage
    linkText: 查看拼图图解
  - icon: 🛡️
    title: 防伪码和品牌角标
    details: 照片右下角可以加 14 位防伪码，用来验证照片有没有被改过；角标可以换成你自己的名字或图片。
---

<div class="shot-grid">
  <figure>
    <img src="/shots/home-plain.webp" alt="主界面" />
    <figcaption>打开就是相机，水印已经在画面上了</figcaption>
  </figure>
  <figure>
    <img src="/shots/editor-plain.webp" alt="水印编辑器" />
    <figcaption>点水印改内容，点工程名切换工程</figcaption>
  </figure>
  <figure>
    <img src="/shots/annotate.webp" alt="拍照确认标注" />
    <figcaption>拍完画个箭头标问题</figcaption>
  </figure>
  <figure>
    <img src="/shots/addwatermark.webp" alt="批量加水印" />
    <figcaption>旧照片也能补上水印</figcaption>
  </figure>
</div>

## 拍清铭牌，交接时按工地分好照片

拍照前，打开「模板选项」→「水印位置」，点九宫格下方的「不遮挡水印」。收工后，点左下角缩略图，选工程组，再点日期右侧的圆圈。用「更多」→「按工程和日期导出」把照片分文件夹复制出来。

<div class="shot-trio" style="max-width:860px;margin-inline:auto">
  <figure>
    <img src="/shots/position-footer.webp" alt="水印位置中的不遮挡水印" loading="lazy" />
    <figcaption>在照片下方放水印</figcaption>
  </figure>
  <figure>
    <img src="/shots/footer-example.webp" alt="示例成片下方包含工程信息、导航码和右下角标" loading="lazy" />
    <figcaption>原画面和水印分开</figcaption>
  </figure>
  <figure>
    <img src="/shots/gallery-batch.webp" alt="相册按日期分组，已选七项" loading="lazy" />
    <figcaption>按工程和日期整理</figcaption>
  </figure>
</div>

[照片底栏和配色](/wiki/position#below) · [相册多选与导出](/wiki/gallery#export) · [自定义经纬度](/wiki/fields#coordinates)

## 一页巡检记录，两张现场原图

在「连拍拼图」中拍两张现场照片，再从相册补两张旧图。选 2 列，打开「保留拍照原图」，生成后就有一页记录和两张无水印原图。旧图不会重复保存。

<div class="shot-pair" style="max-width:720px;margin-inline:auto">
  <figure>
    <a href="/wiki/collage#templates"><img src="/shots/collage-template.webp" alt="两列拼图设置与保留拍照原图开关" width="780" height="1350" loading="lazy" /></a>
    <figcaption>选模板和列数，核对另存张数</figcaption>
  </figure>
  <figure>
    <a href="/wiki/collage#review"><img src="/shots/collage-preview.webp" alt="一号楼巡检记录的成片预览" width="780" height="1350" loading="lazy" /></a>
    <figcaption>保存前检查成片和水印</figcaption>
  </figure>
</div>

[查看完整拼图图解](/wiki/collage) · [下载安卓版](/download)

## 这个应用解决什么问题

工地拍照要留证据：这张照片是**什么时候**、**在哪个位置**、**哪个部位**拍的。以前的做法是拍完回办公室对着照片回忆，再一条条记到表格里——照片一多就全乱了。

这个应用的做法很简单：**拍照的时候就把这些信息画进照片里**。拍完就是成品，不用后期，不用对账。

- **不上传**：没有账号、没有云同步、没有广告，照片只在你手机里
- **不后期**：不用导出到别的软件加字，按快门就成片
- **不凑合**：定位、天气、方向、画质都按手机真实能力来，不虚标

::: tip 谁在用
施工、监理、装修、物业巡检、设备点检、安全巡查——**任何需要"照片自己说明时间地点"的场合**。
:::

## 都能干什么

| 能力 | 一句话说明 |
| --- | --- |
| 实时预览水印 | 取景器里看到的就是成片，不会错位 |
| 直接画进文件 | 照片画进 JPEG，视频逐帧画进去 |
| 17 款模板 | 点一下就换，颜色宽窄都能调 |
| 液态玻璃 | 真的折射画面，不是贴图 |
| 工程组 | 一个工地一套，底栏一键切换 |
| 字段系统 | 工程名/时间/位置/天气/备注/计数，能增删排序 |
| 定位和天气 | 自动定位自动查天气，不准可以手动填 |
| [导航二维码](/wiki/fields#navigation-qr) | 把目的地印在照片上，收图的人用微信扫码，选地图就能前往 |
| 拍完标注 | 箭头、方框、画笔、文字，能一笔一笔撤 |
| [连拍拼图](/wiki/collage) | 六种模板、1–4 列，实拍与相册混排，可另存实拍原图 |
| 防伪码 | 14 位内容指纹，验证照片有没有被改 |
| 品牌角标 | 右下角品牌标识，可换文字或图片 |
| 地址分级 | 地址层级可排序，坐标另起一行，支持四种格式 |
| 批量加水印 | 一次最多 30 个照片或视频，视频保画质 |
| 中英双语 | 界面和模板文字都能切 |
| 日夜主题 | 跟随系统或手动切 |
| 自定义保存位置 | 默认 `DCIM/Camera`，也能选别的文件夹 |

<div class="home-cta">
  <a class="VPButton medium brand" href="/download">⬇️ 下载安卓版</a>
</div>
