import { shallowMount } from '@vue/test-utils';
import WelcomeModal from '@/components/WelcomeModal.vue';

describe('WelcomeModal.vue', () => {
  it('renders correctly when visible', () => {
    const wrapper = shallowMount(WelcomeModal);
    expect(wrapper.text()).toContain('Welcome to Our App!');
  });

  it('can be dismissed', async () => {
    const wrapper = shallowMount(WelcomeModal);
    await wrapper.find('button').trigger('click');
    expect(wrapper.vm.visible).toBe(false);
  });
});
