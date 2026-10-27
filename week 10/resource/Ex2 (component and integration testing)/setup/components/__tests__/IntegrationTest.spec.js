/* IntegrationTest.spec.js
 Integration tests for StudentProfile.vue, StudentName.vue, and StudentGrade.vue.
 These tests verify that StudentProfile, StudentName, and StudentGrade work correctly together.

 Unlike the component tests, the child components are not stubbed. 
 The real components are mounted & exercised as a group.

 The tests verify:
   1. StudentProfile passes props to StudentName.
   2. StudentProfile passes props to StudentGrade.
   3. StudentGrade computes the correct letter grade.
 There is no need to check the color of the text displayed since that is the job of StudentGrade.spec.js. 
 This integration tests will focus on component collaboration rather than CSS details.
*/
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import StudentProfile from '../StudentProfile.vue'

describe('StudentProfile Integration', () => {

    // Verify that a student with score 85 is displayed
    // with the correct name and grade A.
    it('displays grade A for score 85', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Alice',
                score: 85
            }
        })

        expect(wrapper.text()).toContain('Alice')
        expect(wrapper.text()).toContain('Grade: A')
    })

    // Verify that a student with score 75 is displayed
    // with the correct name and grade B.
    it('displays grade B for score 75', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Bob',
                score: 75
            }
        })

        expect(wrapper.text()).toContain('Bob')
        expect(wrapper.text()).toContain('Grade: B')
    })

    // Verify that a student with score 65 is displayed
    // with the correct name and grade C.
    it('displays grade C for score 65', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Charlie',
                score: 65
            }
        })

        expect(wrapper.text()).toContain('Charlie')
        expect(wrapper.text()).toContain('Grade: C')
    })

    // Verify that a student with score 45 is displayed
    // with the correct name and grade F.
    it('displays grade F for score 45', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'David',
                score: 45
            }
        })

        expect(wrapper.text()).toContain('David')
        expect(wrapper.text()).toContain('Grade: F')
    })
})
