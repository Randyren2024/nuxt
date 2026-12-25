<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'full' | 'mark'
  onDark?: boolean
  showTagline?: boolean
}>(), {
  variant: 'full',
  onDark: false,
  showTagline: false
})

const localePath = useLocalePath()
const config = useRuntimeConfig()
const logoUrl = computed(() => config.public.brandLogoUrl as string)
const markUrl = computed(() => config.public.brandMarkUrl as string)
const useDarkLockup = computed(() => props.onDark || props.variant === 'mark')
</script>

<template>
  <NuxtLink
    :to="localePath('/')"
    class="brand-logo"
    :class="{ 'brand-logo--dark': props.onDark }"
    aria-label="Drone World home"
  >
    <span class="brand-logo__lockup">
      <span v-if="!useDarkLockup" class="brand-logo__full-crop">
        <img
          class="brand-logo__full"
          :src="logoUrl"
          alt="drone world"
          width="1974"
          height="797"
        >
      </span>
      <template v-else>
        <span class="brand-logo__mark-crop">
          <img
            class="brand-logo__mark"
            :src="markUrl"
            alt="drone world"
            width="1254"
            height="1254"
          >
        </span>
        <span v-if="props.variant === 'full'" class="brand-logo__wordmark">drone world</span>
      </template>
    </span>
    <span v-if="props.showTagline" class="brand-logo__tagline">Parts. Drones. Solutions.</span>
  </NuxtLink>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  min-width: 0;
  min-height: 44px;
  align-items: center;
  gap: 16px;
  color: var(--brand-ink);
}

.brand-logo--dark {
  color: var(--brand-white);
}

.brand-logo__lockup {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.brand-logo__full-crop {
  position: relative;
  width: 194px;
  height: 34px;
  flex: none;
  overflow: hidden;
}

.brand-logo__full {
  position: absolute;
  top: -31px;
  left: -29px;
  width: 250px;
  height: auto;
  max-width: none;
}

.brand-logo__mark-crop {
  position: relative;
  width: 36px;
  height: 36px;
  flex: none;
  overflow: hidden;
  border-radius: 9px;
}

.brand-logo__mark {
  position: absolute;
  top: -6.85px;
  left: -6.85px;
  width: 50px;
  height: 50px;
  max-width: none;
}

.brand-logo__wordmark {
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  white-space: nowrap;
}

.brand-logo__tagline {
  padding-inline-start: 16px;
  border-inline-start: 1px solid var(--line-strong);
  color: var(--text-mute);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.5;
  white-space: nowrap;
}

@media (max-width: 720px) {
  .brand-logo__full-crop {
    width: 164px;
    height: 29px;
  }

  .brand-logo__full {
    top: -26.1px;
    left: -24.4px;
    width: 212px;
  }

  .brand-logo__tagline {
    display: none;
  }
}
</style>
