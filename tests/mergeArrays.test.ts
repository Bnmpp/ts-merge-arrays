import { merge } from "../src/merge";

test("merge basic case", () => {
  const c1 = [1, 4];
  const c2 = [2, 5];
  const c3 = [6, 3];

  expect(merge(c1, c2, c3)).toEqual([1,2,3,4,5,6]);
});

test("empty arrays", () => {
  expect(merge([], [], [])).toEqual([]);
});
