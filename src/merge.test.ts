import { merge } from "./merge";

describe("merge", () => {

  test("merges three non-overlapping ascending/descending/ascending arrays", () => {
    const c1 = [1, 4, 7];          // ascending
    const c2 = [9, 6, 3];          // descending
    const c3 = [2, 5, 8];          // ascending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("merges overlapping ranges", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];
    const c3 = [1, 4, 7];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 3, 4, 4, 5, 6, 7]);
  });


  test("all arrays are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("only collection_1 has elements", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
  });

  test("only collection_2 has elements", () => {
    expect(merge([], [5, 3, 1], [])).toEqual([1, 3, 5]);
  });

  test("only collection_3 has elements", () => {
    expect(merge([], [], [2, 4, 6])).toEqual([2, 4, 6]);
  });

  test("single-element arrays", () => {
    expect(merge([3], [5], [1])).toEqual([1, 3, 5]);
  });

  test("arrays with duplicate values", () => {
    const c1 = [2, 2, 4];
    const c2 = [4, 2, 2];
    const c3 = [2, 4, 4];
    expect(merge(c1, c2, c3)).toEqual([2, 2, 2, 2, 2, 4, 4, 4, 4]);
  });

  test("all elements are the same", () => {
    expect(merge([7, 7], [7, 7], [7, 7])).toEqual([7, 7, 7, 7, 7, 7]);
  });


  test("negative numbers only", () => {
    const c1 = [-10, -5, -1];
    const c2 = [-2, -6, -9];
    const c3 = [-8, -4, -3];
    expect(merge(c1, c2, c3)).toEqual([-10, -9, -8, -6, -5, -4, -3, -2, -1]);
  });

  test("mixed negative and positive numbers", () => {
    const c1 = [-5, 0, 5];
    const c2 = [3, -3, -7];
    const c3 = [-1, 2, 6];
    expect(merge(c1, c2, c3)).toEqual([-7, -5, -3, -1, 0, 2, 3, 5, 6]);
  });


  test("arrays of different lengths", () => {
    const c1 = [1];
    const c2 = [10, 8, 6, 4, 2];
    const c3 = [3, 7];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 6, 7, 8, 10]);
  });

  test("two arrays empty, one large", () => {
    const c1 = [1, 3, 5, 7, 9];
    expect(merge(c1, [], [])).toEqual([1, 3, 5, 7, 9]);
  });
  test("result is sorted ascending for random-sized inputs", () => {
    const c1 = [0, 2, 11, 20];
    const c2 = [15, 9, 4, 1];
    const c3 = [3, 7, 13, 18];
    const result = merge(c1, c2, c3);

    for (let idx = 1; idx < result.length; idx++) {
      expect(result[idx]).toBeGreaterThanOrEqual(result[idx - 1]);
    }
    expect(result.length).toBe(c1.length + c2.length + c3.length);
  });
});
