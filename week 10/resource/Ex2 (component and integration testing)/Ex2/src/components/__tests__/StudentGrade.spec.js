/* StudentGrade.spec.js
 Component tests for StudentGrade.vue.
 The component receives a numeric score via props &:
   1. Computes a letter grade (A, B, C, or F)
   2. Displays the computed grade
   3. Uses different text colors for passing & failing grades
*/

import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import StudentGrade from '../StudentGrade.vue'

describe('StudentGrade', () => {
    // Test case (1) Displays grade A when score is 85. Verify that a score of 85 is converted to grade A.
    it('displays grade A when score is 85', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 85
            }
        })

        expect(wrapper.text()).toContain('Grade: A')
    })

    // Test case (2) Displays grade B when score is 75. Verify that a score of 75 is converted to grade B.
    it('displays grade B when score is 75', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 75
            }
        })

        expect(wrapper.text()).toContain('Grade: B')
    })

    // Test case (3) Displays grade C when score is 65. Verify that a score of 65 is converted to grade C.
    it('displays grade C when score is 65', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 65
            }
        })

        expect(wrapper.text()).toContain('Grade: C')
    })

    // Test case (4) Displays grade F when score is 45. Verify that a score of 45 is converted to grade F.
    it('displays grade F when score is 45', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 45
            }
        })

        expect(wrapper.text()).toContain('Grade: F')
    })

    // Test case (5) Uses green text for passing grades. Verify that passing grades are displayed using green text.
    it('uses green text for passing grades', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 85
            }
        })

        expect(wrapper.attributes('style')).toContain('green')
    })

    // Test case (6) Uses red text for failing grades. Verify that failing grades are displayed using red text.
    // TODO
    it('uses red text for failing grades', () => {
        const wrapper = mount(StudentGrade, {
            props: {
                score: 45
            }
        })

        expect(wrapper.attributes('style')).toContain('red')
    })
})

