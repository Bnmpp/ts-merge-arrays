export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {

  // make collection_3 ascending
  const arr3 = [...collection_3].reverse();

  const result: number[] = [];

  let i = 0;
  let j = 0;
  let k = 0;

  while (i < collection_1.length || j < collection_2.length || k < arr3.length) {

    let smallest = Infinity;

    if (i < collection_1.length) {
      smallest = Math.min(smallest, collection_1[i]);
    }

    if (j < collection_2.length) {
      smallest = Math.min(smallest, collection_2[j]);
    }

    if (k < arr3.length) {
      smallest = Math.min(smallest, arr3[k]);
    }

    if (i < collection_1.length && collection_1[i] === smallest) {
      result.push(collection_1[i]);
      i++;
    } else if (j < collection_2.length && collection_2[j] === smallest) {
      result.push(collection_2[j]);
      j++;
    } else {
      result.push(arr3[k]);
      k++;
    }
  }

  return result;
}