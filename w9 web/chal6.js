let votes = ['A', 'B', 'C', 'C', 'c'];

function countVotes(votes) {
    let voteCount = {};
    for (let vote of votes) {
        if (voteCount[vote]) {
            voteCount[vote]++;
        } else {
            voteCount[vote] = 1;
        }
    }
    return voteCount;
}

function findWinner(votes) {
    let counts = countVotes(votes);
    let maxVotes = 0;
    let winner = [];
    
    for (let candidate in counts) {
        if (counts[candidate] > maxVotes) {
            maxVotes = counts[candidate];
        }
    }
    for (let candidate in counts) {
        if (counts[candidate] === maxVotes) {
            winner.push(candidate);
        }
    }
    if (winner.length > 1) {
        return "It's a tie";
    } else {
        return `${winner[0]} is the winner`;
    }
}
console.log(findWinner(votes));
