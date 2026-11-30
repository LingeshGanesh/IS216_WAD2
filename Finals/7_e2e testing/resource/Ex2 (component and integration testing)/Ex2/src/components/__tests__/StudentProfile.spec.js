/* StudentProfile.spec.js

 Component tests for StudentProfile.vue.

 StudentProfile is responsible for:
 1. Receiving name and score via props.
 2. Passing name to StudentName.
 3. Passing score to StudentGrade.
 4. Rendering both child components.

 The child components are stubbed so that only the behavior of StudentProfile is tested.
*/

import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import StudentProfile from '../StudentProfile.vue'

describe('StudentProfile', () => {

    // Verify that the student's name is passed to StudentName.
    it('passes the correct name to StudentName', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Alice',
                score: 85
            },
            global: {
                stubs: {
                    StudentName: {
                        props: ['name'],
                        template: '<div>Name: {{ name }}</div>'
                    },
                    StudentGrade: true
                }
            }
        })

        expect(wrapper.text()).toContain('Name: Alice')
    })

    // Verify that the student's score is passed to StudentGrade.
    it('passes the correct score to StudentGrade', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Alice',
                score: 85
            },
            global: {
                stubs: {
                    StudentName: true,
                    StudentGrade: {
                        props: ['score'],
                        template: '<div>Score: {{ score }}</div>'
                    }
                }
            }
        })

        expect(wrapper.text()).toContain('Score: 85')
    })

    // Verify that StudentName receives different names correctly.
    it('passes a different name to StudentName', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Bob',
                score: 85
            },
            global: {
                stubs: {
                    StudentName: {
                        props: ['name'],
                        template: '<div>Name: {{ name }}</div>'
                    },
                    StudentGrade: true
                }
            }
        })

        expect(wrapper.text()).toContain('Name: Bob')
    })

    // Verify that StudentGrade receives different scores correctly.
    it('passes a different score to StudentGrade', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Alice',
                score: 75
            },
            global: {
                stubs: {
                    StudentName: true,
                    StudentGrade: {
                        props: ['score'],
                        template: '<div>Score: {{ score }}</div>'
                    }
                }
            }
        })

        expect(wrapper.text()).toContain('Score: 75')
    })

    // Verify that both child components are rendered.
    it('renders both child components', () => {
        const wrapper = mount(StudentProfile, {
            props: {
                name: 'Alice',
                score: 85
            },
            global: {
                stubs: {
                    StudentName: {
                        props: ['name'],
                        template: '<div>Name: {{ name }}</div>'
                    },
                    StudentGrade: {
                        props: ['score'],
                        template: '<div>Score: {{ score }}</div>'
                    }
                }
            }
        })

        expect(wrapper.text()).toContain('Name: Alice')
        expect(wrapper.text()).toContain('Score: 85')
    })
})