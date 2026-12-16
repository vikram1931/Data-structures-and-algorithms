function climbLeaderBoard2(leaderboard, playerscores) {
  const uniqueLeaderBoard = [...new Set(leaderboard)];

  const ranks = playerscores.map((score) => {
    let rank = 1;
    for (const value of uniqueLeaderBoard) {
      if (score >= value) {
        return rank;
      }
      rank++;
    }
    return rank;
  });

  return ranks;
}

console.log(climbLeaderBoard2([100, 90, 90, 80], [70, 80, 105]));
