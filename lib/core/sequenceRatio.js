export function sequenceRatio(a, b) {
    if (!a || !b) return 0;
  
    const la = a.length;
    const lb = b.length;
  
    const dp = Array.from({ length: la + 1 }, () =>
      Array(lb + 1).fill(0)
    );
  
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        dp[i][j] =
          a[i - 1] === b[j - 1]
            ? dp[i - 1][j - 1] + 1
            : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  
    return (2 * dp[la][lb]) / (la + lb);
  }
  