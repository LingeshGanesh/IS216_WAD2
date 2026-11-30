import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import CQ18 from '@/views/CQ18.vue';

describe('CQ18.vue', () => {

  it('show the grade correctly', () => {
    const wrapper = mount(CQ18, {
        props: { score : 75}
    });
   
    expect(wrapper.text()).toContain('Grade: B');
  })

});
