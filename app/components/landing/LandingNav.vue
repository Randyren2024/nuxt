<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface NavLink {
  label: string
  href: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t } = useI18n()
const resolveLink = useLandingLink()
const links = computed<NavLink[]>(() =>
  (Array.isArray(d.value.links) ? d.value.links : []).filter((l: NavLink) => l && l.label && l.href)
)
</script>

<template>
  <nav class="landing-subnav" :aria-label="d.aria_label || d.name || t('landing.sections')">
    <div class="container landing-subnav__inner">
      <span v-if="d.name" class="landing-subnav__name">{{ d.name }}</span>
      <div v-if="links.length" class="landing-subnav__links">
        <a v-for="(link, i) in links" :key="i" :href="resolveLink(link.href)">{{ link.label }}</a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.landing-subnav {
  position: sticky;
  top: var(--nav-h);
  z-index: 90;
  border-bottom: 1px solid var(--line);
  background: rgba(13, 13, 13, 0.86);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.landing-subnav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  height: var(--subnav-h);
}

.landing-subnav__name {
  flex: none;
  color: #fff;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.landing-subnav__links {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.4vw, 30px);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.landing-subnav__links::-webkit-scrollbar {
  display: none;
}

.landing-subnav__links a {
  flex: none;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  transition: color var(--duration-fast) ease;
}

.landing-subnav__links a:hover {
  color: #fff;
}

@media (max-width: 640px) {
  .landing-subnav__name {
    font-size: 0.98rem;
  }

  .landing-subnav__links {
    gap: 18px;
    font-size: 0.8rem;
  }
}
</style>
