import { describe, it, expect, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import HelloWorld from '../HelloWorld.vue'

describe('state is not shared', () => {
  const { useCounterMock } = vi.hoisted(() => {
    return {
      useCounterMock: vi.fn(() => {
        return {
          isPositive: (): boolean => false,
        }
      }),
    }
  })

  vi.mock('../../composables/useCounter', () => {
    return {
      useCounter: useCounterMock,
    }
  })

  it('is negative', () => {
    const wrapper = mount(HelloWorld)
    expect(wrapper.text()).toContain('The counter is not positive')
  })

  it('is positive', () => {
    useCounterMock.mockRestore()
    useCounterMock.mockImplementation(() => {
      return {
        isPositive: (): boolean => true,
      }
    })
    const wrapper = mount(HelloWorld)
    expect(wrapper.text()).toContain('The counter is positive')
  })
})
