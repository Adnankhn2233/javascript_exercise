// Linear search: O(n) time, O(1) extra space
export function linearSearch(items: number[], target: number): number {
  for (let i = 0; i < items.length; i++) {
    if (items[i] === target) {
      return i;
    }
  }
  return -1;
}

// Binary search: O(log n) time, O(1) extra space. The list must be sorted.
export function binarySearch(items: number[], target: number): number {
  let start = 0;
  let end = items.length - 1;
  while (start <= end) {
    const mid = Math.floor((start + end) / 2);
    if (target === items[mid]) {
      return mid;
    } else if (target > items[mid]) {
      start = mid + 1;
    } else if (target < items[mid]) {
      end = mid - 1;
    }
  }
  return -1;
}

/// merge sort
export function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) {
    return arr;
  }
  const mid = Math.floor(arr.length / 2);
  const leftarr = arr.slice(0, mid);
  const rightarr = arr.slice(mid);
  return merge(mergeSort(leftarr), mergeSort(rightarr));
}

function merge(left: number[], right: number[]): number[] {
  const sorted: number[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      sorted.push(left[i]);
      i++;
    } else {
      sorted.push(right[j]);
      j++;
    }
  }

  while (i < left.length) {
    sorted.push(left[i]);
    i++;
  }

  while (j < right.length) {
    sorted.push(right[j]);
    j++;
  }

  return sorted;
}
