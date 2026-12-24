var minimumDeletions = function (nums) {
  let min = nums[0];
  let max = nums[0];

  for (let i = 0; i < nums.length; i++) {
    min = Math.min(min, nums[i]);
    max = Math.max(max, nums[i]);
  }

  let minIndex = nums.indexOf(min);
  let maxIndex = nums.indexOf(max);

  let left = Math.max(minIndex, maxIndex) + 1;
  // Math.max(5, 1) + 1 = 6

  let right = nums.length - Math.min(minIndex, maxIndex);
  // 8 - Math.min(5, 1) = 7

  let both =
    Math.min(minIndex, maxIndex) +
    1 +
    nums.length -
    Math.max(minIndex, maxIndex);

  // 1 + 1 + 8 - 5 = 5

  let sumOfDeletion = Math.min(left, right, both);

  return sumOfDeletion;
};

let nums = [2, 10, 7, 5, 4, 1, 8, 6];

console.log(minimumDeletions(nums));
