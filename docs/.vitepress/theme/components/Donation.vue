<template>
  <section class="donation" aria-label="捐赠">
    <h2 class="no-outline">捐赠</h2>
    <p>感谢你支持工程水印相机的开发与维护。</p>
    <a href="/donate-alipay.jpg" target="_blank" rel="noopener" aria-label="查看支付宝捐赠二维码原图（新窗口）">
      <img src="/donate-alipay.jpg" width="1080" height="1620" alt="支付宝捐赠二维码" />
    </a>
    <p>捐赠完全自愿，不影响工具下载与使用。付款前请核对收款方信息。</p>
    <p>点击图片可查看原图。</p>
  </section>
</template>

<style scoped>
.donation {
  margin: 24px auto;
  padding-top: 18px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
  max-width: 360px;
}
.donation h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 18px;
  font-weight: 600;
}
.donation p {
  margin: 6px 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}
.donation a {
  display: block;
  max-width: 210px;
  margin: 14px auto;
  cursor: zoom-in;
}
.donation img {
  width: 100%;
  height: auto;
  border-radius: 8px;
}
@media (min-width: 1280px) {
  .vp-doc .donation { display: none; }
  .donation { text-align: left; }
  .donation p { font-size: 13px; }
  .donation a { margin-inline: 0; max-width: 180px; }
}
</style>
