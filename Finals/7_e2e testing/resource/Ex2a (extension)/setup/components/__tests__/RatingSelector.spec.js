/*
Component Test for RatingSelector.vue

    User behavior
    ↓
    Expected outcome
    ↓
    Test implementation

*/

import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import RatingSelector from '@/components/RatingSelector.vue'

describe('RatingSelector', () => {

    // The user should be presented with five rating choices.
    //  Verify that the component displays five rating buttons.
    it('renders five rating buttons', () => {
        const wrapper = mount(RatingSelector)
        expect(
            wrapper.findAll('button')
        ).toHaveLength(5)
    })

    // A low rating should display the appropriate feedback message.
    // Verify that selecting a rating of 1 displays the message "Poor".
    it('shows Poor when rating 1 is selected', async () => {
        const wrapper = mount(RatingSelector)
        await wrapper.findAll('button')[0]
            .trigger('click')

        expect(wrapper.text())
            .toContain('Poor')
    })

    // A medium rating should display the appropriate feedback message.
    // Verify that selecting a rating of 3 displays the message "Good".
    it('shows Good when rating 3 is selected', async () => {
        const wrapper = mount(RatingSelector)
        await wrapper.findAll('button')[2]
            .trigger('click')

        expect(wrapper.text())
            .toContain('Good')
    })

    // A high rating should display the appropriate feedback message.
    // Verify that selecting a rating of 5 displays the message "Excellent!".
    it('shows Excellent when rating 5 is selected', async () => {
        const wrapper = mount(RatingSelector)
        await wrapper.findAll('button')[4]
            .trigger('click')

        expect(wrapper.text())
            .toContain('Excellent!')
    })

    // The component should notify its parent when a rating is selected. 
    // Verify that when a rating is selected, the component emits a "rating-selected" event with the correct rating value.
    it('emits the selected rating', async () => {
        const wrapper = mount(RatingSelector)
        await wrapper.findAll('button')[3]   // 4th button clicked
            .trigger('click')

        expect(
            wrapper.emitted('rating-selected')
        ).toBeTruthy()

        expect(
            wrapper.emitted('rating-selected')[0]
        ).toEqual([4])
    })

})