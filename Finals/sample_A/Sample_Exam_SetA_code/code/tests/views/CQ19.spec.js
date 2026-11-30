import { describe, it, expect } from 'vitest';
import { getPassedGrades } from '@/composables/CQ19';


describe('CQ19.vue', () => {

    it('Test #students passed', () => {
        // only the first assertion is expected to pass
        expect(getPassedGrades([40, 55, 70])).toHaveLength(2);
    })


    it('Test #students passed', () => {
        expect(getPassedGrades([40, 55, 70])).toBe(2);    
    })

    it('Test #students passed', () => {
        expect(getPassedGrades([40, 55, 70])).toHaveLength(3);
    })

    it('Test #students passed', () => {
        // this test passes but it does not correctly verify that two students passed
        expect(getPassedGrades([40, 55, 70])).toBeTruthy(2);
    })

    it('Test #students passed', () => {
        expect(getPassedGrades([40, 55, 70])).toBeFalsy(0);
    })

});
