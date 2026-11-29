import { describe, expect, it } from 'vitest';
import { examYears, scoreAnswers } from '@/lib/catalog';
describe('Study preview rules', () => {
  it('contains exam years 2012 through 2017', () => { expect([...examYears]).toEqual([2012, 2013, 2014, 2015, 2016, 2017]); });
  it('scores only correct answers', () => { expect(scoreAnswers([0, 2, 1])).toBe(3); expect(scoreAnswers([1, 2, 0])).toBe(1); expect(scoreAnswers([])).toBe(0); });
});
