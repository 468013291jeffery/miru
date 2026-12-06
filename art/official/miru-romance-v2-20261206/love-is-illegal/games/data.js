const EDEN_GAMES = {
  letters: {
    name: "Nine Letters", event: "eden_01", scene: "bg_c01s03", type: "order", tag: "EXHIBIT 01",
    line: "Cassian laid the letters out in reach. Order the highlighted envelopes using the note attached to the evidence tray.",
    cue: "Sort the four marked envelopes from earliest writing date to latest. Tomorrow is last. No romance choice is made.",
    entries: [["tomorrow","Tomorrow · 09:00"],["aug","August 12"],["mar","March 04"],["jan","January 18"]],
    correct: ["jan","mar","aug","tomorrow"], win: "The final envelope is dated tomorrow. Keep it as evidence or leave it unopened."
  },
  mementos: {
    name: "Before the Labels", event: "eden_04", scene: "bg_c04s02", type: "match", tag: "EXHIBIT 02",
    line: "Aiden gives you public event records and a place to sit. Match photographs only to evidence they actually contain.",
    cue: "Select an image description, then its strongest public provenance clue.",
    left: [["c","Old courtyard gathering"],["f","Open flower-shop doorway"],["b","Window seat with a musician"]],
    right: [["b","Bar's printed program matches the stage and window"],["c","Original event archive identifies the same courtyard tiles"],["f","Florist's public exhibition lists the matching shopfront"]],
    win: "Three public records are matched. None of them says what you should feel."
  },
  melody: {
    name: "The Old-Era Song", event: "eden_09", scene: "bg_c09s01", type: "melody", tag: "EXHIBIT 03",
    line: "Oliver plays a familiar interval on the terrace, pausing so you can find the notes yourself.",
    cue: "Play Oliver's phrase or use its printed note guide. Then select five notes in that order.",
    entries: [["D","D"],["F","F"],["A","A"],["C","C"]],
    correct: ["D","F","A","C","A"], win: "Oliver repeats your phrase. You may stay for the song, invite someone, or explore alone."
  },
  archive: {
    name: "Two Histories", event: "eden_10", scene: "bg_c10s01", type: "compare", tag: "EXHIBIT 04",
    line: "Lucien and the archivist show two records of the same event. Flag only incompatible claims on the same point.",
    cue: "Compare each row. A wording change or corroborating detail is not a contradiction. These compact evidence cards are minigame puzzles, not new canon.",
    rows: [
      ["a","Authorization","Consent was granted before intervention","No consent was granted before intervention",true],
      ["b","Location","Records held in the public archive","Filed in the public archive",false],
      ["c","Timing","Intervention recorded on the eighth date","No intervention recorded on the eighth date",true],
      ["d","Source","Original and reviewed copies exist","Reviewed copy cites the original",false]
    ], win: "You identified the disagreements without deciding which witness to believe."
  },
  appeal: {
    name: "No Signature", event: "eden_12", scene: "bg_c12s01", type: "form", tag: "EXHIBIT 05",
    line: "The ninth notice is still pending and the consent field is blank. Build an independent evidence packet without signing for anyone.",
    cue: "Choose exactly three records necessary to establish status, consent, and review rights.",
    entries: [["status","Pending treatment notice"],["rank","Matching popularity ranking"],["blank","Unsigned patient-consent field"],["review","Independent review contact"],["bio","Inspector's personal biography"]],
    correct: ["blank","review","status"], win: "The packet is ready. Only you decide whether to appeal, seek a delay, or walk away."
  },
  relief: {
    name: "The City Stays Open", event: "eden_14", scene: "bg_c14s02", type: "budget", tag: "EXHIBIT 06",
    line: "Aiden and Riven are helping the volunteers. Use the station's shift tokens to meet three immediate needs.",
    cue: "Spend at most 7 tokens. Supply at least 3 food, 2 advice, and 2 housing. Adjust levels anytime.",
    rows: [["food","Food",3],["advice","Advice",2],["housing","Housing",2]], limit: 7,
    win: "The station has enough for the shift. Helping doesn't sign you up for anyone's political position."
  }
};
if(typeof module!=="undefined") module.exports=EDEN_GAMES;
