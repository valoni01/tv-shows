<template>
  <div v-if="visible" class="modal-overlay">
    <div class="modal-content">
      <h2>Welcome to Our App!</h2>
      <p>We're glad to have you here. Explore and enjoy the features we offer.</p>
      <button @click="dismiss">Close</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WelcomeModal',
  data() {
    return {
      visible: true
    };
  },
  methods: {
    dismiss() {
      this.visible = false;
    }
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background-color: #e0e0e0;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #d6d6d6;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #c0c0c0;
}
</style>
