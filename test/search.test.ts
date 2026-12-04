import { expect, it, describe } from "vitest";
import { linearSearch, binarySearch, mergeSort } from "../src/practice/Timecomplexity";

describe("linearSearch", () => {
  const list = [1, 3, 5, 7, 9, 11];

  it("finds an item in the middle", () => {
    expect(linearSearch(list, 7)).toBe(3);
  });

  it("finds the first item", () => {
    expect(linearSearch(list, 1)).toBe(0);
  });

  it("finds the last item", () => {
    expect(linearSearch(list, 11)).toBe(5);
  });

  it("returns -1 when the item is not in the list", () => {
    expect(linearSearch(list, 4)).toBe(-1);
  });

  it("returns -1 for an empty list", () => {
    expect(linearSearch([], 3)).toBe(-1);
  });

  it("finds a single item", () => {
    expect(linearSearch([5], 5)).toBe(0);
  });

  it("returns -1 when a single item does not match", () => {
    expect(linearSearch([5], 2)).toBe(-1);
  });

  it("returns the first match when there are duplicates", () => {
    expect(linearSearch([2, 2, 2], 2)).toBe(0);
  });

  it("can find -1 as a value without confusing it with not found", () => {
    expect(linearSearch([4, -1, 6], -1)).toBe(1);
  });
});

describe("binearySearch", () => {
  const list = [1, 2, 3, 4, 5, 6];

  it("find an item in the middle", () => {
    expect(binarySearch(list, 3)).toBe(2);
  });

  it("find the first item", () => {
    expect(binarySearch(list, 1)).toBe(0);
  });

  it("find the last item", () => {
    expect(binarySearch(list, 6)).toBe(5);
  });
});

describe("mergeSort", () => {
  it("return the sorted array for the unsorted array", () => {
    expect(mergeSort([9, 2, 5, 1, 3])).toEqual([1, 2, 3, 5, 9]);
  });

  it("return the array for the 1 elements", () => {
    expect(mergeSort([1])).toEqual([1]);
  });

  it("for the odd length", () => {
    expect(mergeSort([3, 1, 2])).toEqual([1, 2, 3]);
  });

  it("for the already sorted array", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
  });

  it("for the reverse array", () => {
    expect(mergeSort([3, 2, 1])).toEqual([1, 2, 3]);
  });

  it("for the duplicates", () => {
    expect(mergeSort([2, 1, 2, 1])).toEqual([1, 1, 2, 2]);
  });

  it("for the negative ", () => {
    expect(mergeSort([0, -3, 2, -1])).toEqual([-3, -1, 0, 2]);
  });

  it("for the empty array", () => {
    expect(mergeSort([])).toBeNull;
  });
});
