function climbLeaderBoard(rankedplayers, player) {
  const uniquerankedplayers = [...new Set(rankedplayers)].sort((a, b) => b - a);
  /* const playersRank = rankedplayers.map(
    (num) => uniquerankedplayers.indexOf(num) + 1,
  );*/

 return player.map((score) => {
    let rank = 1;
    for (const value of uniquerankedplayers) {
      if (score >= value) {
        return rank;
      }
      rank++;
    }
    return rank;
  });

  
}

console.log(climbLeaderBoard([100, 90, 90, 80], [70, 80, 105]));
