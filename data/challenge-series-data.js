// 季後挑戰賽勝負依歷年賽事結果整理；隊名使用該年度沿革資料中的原始名稱。
// 參考：https://zh.wikipedia.org/zh-tw/中華職棒季後挑戰賽
const challengeSeriesResults = {
    1998: { winner: '味全龍1', loser: '統一獅3', score: [2, 1], games: '●○○', winnerQualification: '單一球季全年第二名，依賽制取得挑戰賽資格。', loserQualification: '單一球季全年第三名，依賽制取得挑戰賽資格。' },
    1999: { winner: '味全龍1', loser: '統一獅3', score: [2, 1], games: '●○○', winnerQualification: '單一球季全年第二名，依賽制取得挑戰賽資格。', loserQualification: '單一球季全年第三名，依賽制取得挑戰賽資格。' },
    2005: { winner: '誠泰Cobras', loser: '統一獅4', score: [3, 1], games: '○●○○', winnerQualification: '上半季冠軍；兩支半季冠軍中全年勝率較低，先與外卡隊交手。', loserQualification: '外卡資格：兩支半季冠軍以外，全年戰績最佳的球隊。' },
    2006: { winner: '統一獅4', loser: '興農牛', score: [3, 0], games: '○○○', winnerQualification: 'La New 熊包辦上下半季冠軍後，統一獅以全年第二名取得資格。', loserQualification: 'La New 熊包辦上下半季冠軍後，興農牛以全年第三名取得資格。' },
    2007: { winner: '統一獅5', loser: '誠泰Cobras', score: [3, 0], games: '○○○', winnerQualification: '未取得半季冠軍，但以全年勝率第一取得外卡資格。', loserQualification: '上半季冠軍；在兩支半季冠軍中全年勝率較低，進入挑戰賽。' },
    2008: { winner: '兄弟象', loser: 'LaNew 熊', score: [3, 0], games: '○○○', winnerQualification: '外卡資格：以全年第三名取得兩支半季冠軍以外的最佳戰績。', loserQualification: '下半季冠軍；全年勝率低於上半季冠軍，先進行挑戰賽。' },
    2017: { winner: '中信兄弟', loser: '統一7-ELEVEn獅', score: [3, 1], games: '○●○○', winnerQualification: 'Lamigo 桃猿包辦上下半季冠軍後，中信兄弟以全年第二名取得資格。', loserQualification: 'Lamigo 桃猿包辦上下半季冠軍後，統一獅以全年第三名取得資格。' },
    2018: { winner: '統一7-ELEVEn獅', loser: '富邦悍將', score: [3, 1], games: '○●○○', winnerQualification: 'Lamigo 桃猿包辦上下半季冠軍後，統一獅以全年第二名取得資格。', loserQualification: 'Lamigo 桃猿包辦上下半季冠軍後，富邦悍將以全年第三名取得資格。' },
    2022: { winner: '中信兄弟', loser: '味全龍', score: [3, 1], games: '☆○●○', byeWins: 1, winnerQualification: '下半季冠軍，取得挑戰賽資格並先帶 1 勝；樂天桃猿以全年第一直接晉級台灣大賽。', loserQualification: '外卡資格：味全龍以全年第三名取得三隊季後賽的最後一席。' },
    2023: { winner: 'Rakuten Monkeys', loser: '統一7-ELEVEn獅', score: [3, 1], games: '★○○○', byeLosses: 1, winnerQualification: '外卡資格：非半季冠軍球隊中全年戰績最佳；味全龍以全年第一直接晉級台灣大賽。', loserQualification: '上半季冠軍；全年戰績低於下半季冠軍味全龍，進入挑戰賽。' },
    2024: { winner: '統一7-ELEVEn獅', loser: 'Rakuten Monkeys', score: [3, 1], games: '☆○●○', byeWins: 1, winnerQualification: '上半季冠軍；全年成績低於下半季冠軍中信兄弟，取得挑戰賽資格並先帶 1 勝。', loserQualification: '外卡資格：非半季冠軍球隊中全年戰績最佳。' },
    2025: { winner: 'Rakuten Monkeys', loser: '統一7-ELEVEn獅', score: [3, 2], games: '★●○○○', byeLosses: 1, winnerQualification: '外卡資格：非半季冠軍球隊中全年戰績最佳；中信兄弟以半季冠軍中較佳成績直接晉級。', loserQualification: '上半季冠軍；全年成績低於下半季冠軍中信兄弟，取得挑戰賽資格。' },
    2026: { winner: '中信兄弟', loser: '統一7-ELEVEn獅', score: [3, 2], games: '☆○●●○', byeWins: 1, winnerQualification: '下半季冠軍；全年成績低於上半季冠軍味全龍，先帶 1 勝參加挑戰賽。', loserQualification: '外卡資格：非半季冠軍球隊中全年戰績最佳。' }
};

