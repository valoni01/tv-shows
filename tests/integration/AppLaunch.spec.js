import { mount } from '@vue/test-utils';
import App from '@/App.vue';
import WelcomeModal from '@/components/WelcomeModal.vue';

describe('App.vue', () => {
  it('displays WelcomeModal on launch', () => {
    const wrapper = mount(App);
    const modal = wrapper.findComponent(WelcomeModal);
    expect(modal.exists()).toBe(true);
  });

  it('closes WelcomeModal when dismissed', async () => {
    const wrapper = mount(App);
    const modal = wrapper.findComponent(WelcomeModal);
    await modal.find('button').trigger('click');
    expect(wrapper.vm.showWelcomeModal).toBe(false);
  });
});
