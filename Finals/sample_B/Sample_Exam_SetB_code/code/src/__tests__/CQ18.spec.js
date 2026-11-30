import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TipSelector from '../components/TipSelector.vue'

describe('TipSelector.vue', () => {

  it('emits tip-selected with payload 5 when \$5 button is clicked', async () => {

    const wrapper = mount(TipSelector)

    // find all buttons and get the 3rd one (\$5)
    const buttons = wrapper.findAll('button')
    const fiveDollarButton = buttons[2]

    // simulate the user clicking the button
    // await fiveDollarButton.____(A)____('click')
    await fiveDollarButton.trigger('click')

    // (a) verify the displayed feedback (behaviour the user sees)
    // expect(wrapper____(B)____).toContain('Thank you for your generosity')
    expect(wrapper.text()).toContain('Thank you for your generosity')

    // (b) verify the component notifies its parent
    // const emittedEvents = wrapper.____(C)____('tip-selected')
    const emittedEvents = wrapper.emitted('tip-selected')

    // the event should have been emitted exactly once
    // expect(emittedEvents).____(D)____(1)
    expect(emittedEvents).toHaveLength(1)
    

    // the first emission's first argument (payload) should be 5
    // expect(emittedEvents[0][0]).____(E)____(5)
    expect(emittedEvents[0][0]).toBe(5)
  })

})