var findKthPositive = function (arr, k) {
  let counter = 1,
    index = 0,
    messageIndex = 0;
  while (messageIndex < k) {
    if (arr[index] === counter) {
      counter++;
      index++;
    } else {
      messageIndex++;
      counter++;
    }
  }

  return --counter;
};
