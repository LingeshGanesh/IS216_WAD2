import { expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
// import ContractComponent from '@/views/Contract.vue'
import ContractComponent from '@/views/CQ17.vue'


it('does not show contact message initially', async () => {
  const contactMsg = 'We will contact you soon'
  const wrapper = mount(ContractComponent)

  const checkbox = await wrapper.find('input[type="checkbox"]')
  // checkbox exists
  expect(checkbox).toBeTruthy()

  // does not show contact message
  expect(wrapper.text()).not.toContain(contactMsg)
  expect(wrapper.text().includes(contactMsg)).toBeFalsy()
  expect(wrapper.text().indexOf(contactMsg) < 0).toBeTruthy()
})

it('show contact message when checkbox is checked', async () => {
  const contactMsg = 'We will contact you soon'
  const wrapper = mount(ContractComponent)

  const checkbox = await wrapper.find('input[type="checkbox"]')
  // checkbox exists
  expect(checkbox).toBeTruthy()

  // check the checkbox
  await checkbox.setValue(true)

  // show contact message
  expect(wrapper.text()).toContain(contactMsg)

})

it('does show contact message when checkbox is unchecked', async () => {
  const contactMsg = 'We will contact you soon'
  const wrapper = mount(ContractComponent)

  const checkbox = await wrapper.find('input[type="checkbox"]')
  // checkbox exists
  expect(checkbox).toBeTruthy()

  // check the checkbox
  await checkbox.setValue(true)

  // check the checkbox
  await checkbox.setValue(false)

  // does not show contact message
  expect(wrapper.text()).not.toContain(contactMsg)

})
