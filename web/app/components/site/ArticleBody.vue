<!-- Text styles for articles and simple text pages (max 720px). -->
<template>
  <div class="article-body mx-auto flex max-w-prose flex-col gap-6 text-[17px] leading-[1.7] md:text-[19px]">
    <slot />
  </div>
</template>

<style scoped>
.article-body :deep(p) { margin: 0; }
.article-body :deep(h2) {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-weight: 800;
  font-stretch: 87.5%;
  letter-spacing: 0.01em;
  line-height: 0.95;
  color: var(--color-purple);
  font-size: 28px;
  margin: 16px 0 0;
}
@media (min-width: 768px) {
  .article-body :deep(h2) { font-size: 36px; }
}
.article-body :deep(ul),
.article-body :deep(ol) { margin: 0; padding-left: 1.4em; display: flex; flex-direction: column; gap: 8px; }
.article-body :deep(ul) { list-style: disc; }
.article-body :deep(ol) { list-style: decimal; }
.article-body :deep(li::marker) { color: var(--color-purple); }
.article-body :deep(figure) { margin: 16px 0; }
.article-body :deep(figcaption) { font-size: 14px; color: var(--color-grey); line-height: 1.5; }
.article-body :deep(blockquote) { margin: 16px 0; display: flex; flex-direction: column; gap: 14px; }
.article-body :deep(a) { text-underline-offset: 3px; }
/* SanityContent renders blocks without a wrapper; keep the flex gap working if it adds one */
.article-body > :deep(div:only-child) { display: contents; }
</style>
