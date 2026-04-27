<template>
  <div>
    <WelcomeModal v-if="showWelcomeModal" @close="showWelcomeModal = false" />
    <router-view />
  </div>
</template>

<script>
import WelcomeModal from './components/WelcomeModal.vue';

export default {
  name: 'App',
  components: {
    WelcomeModal
  },
  data() {
    return {
      showWelcomeModal: true
    };
  }
};
</script>
