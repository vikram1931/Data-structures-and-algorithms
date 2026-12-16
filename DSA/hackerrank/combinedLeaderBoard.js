function combinedLeaderBoard(leaderBoard, playerScores) {
  const allScores = [...leaderBoard, ...playerScores];
  const uniqueSorted = [...new Set(allScores)].sort((a, b) => b - a);

  const rankMap = {};

  uniqueSorted.forEach((score, index) => {
    rankMap[score] = index + 1;
  });
  const leaderBoardRank = leaderBoard.map((rank) => rankMap[rank]);

  const playerRanks = playerScores.map((rank) => rankMap[rank]);

  return `leader board ranks:  + ${leaderBoardRank}, playerRanks:${playerRanks} `;
}

console.log(combinedLeaderBoard([100, 90, 90, 80], [70, 80, 105]));
