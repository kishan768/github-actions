var isPalindrome = function (head) {
  if (!head || !head.next) return true;

  // 1. Find middle
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  console.log(slow.val);
  console.log(fast.val);
};
isPalindrome([1, 2]);
