const ballparkData = [
    {
        name: '臺北大巨蛋', region: '北部', district: '臺北市信義區', category: '跨隊賽事場地',
        homeClub: '六隊皆會安排賽事', capacity: '約 40,000 人', address: '臺北市信義區忠孝東路四段515號',
        highlight: '臺灣首座大型室內棒球場，2024 年起成為中職正式賽事場地，賽事不受戶外降雨影響。',
        sourceLabel: '遠雄大巨蛋・場館資訊', sourceUrl: 'https://www.farglorydome.com.tw/park-detail/taipeidome__1/'
    },
    {
        name: '臺北市立天母棒球場', region: '北部', district: '臺北市士林區', category: '球團主場',
        homeClub: '味全龍', capacity: '約 10,000 人', address: '臺北市士林區忠誠路二段77號',
        highlight: '座落在市區街廓的戶外球場，沒有外野看台，觀眾席集中在內野周圍。',
        sourceLabel: '臺北市體育局・場館資訊', sourceUrl: 'https://vbs.sports.taipei/venues/?K=61'
    },
    {
        name: '新莊棒球場', region: '北部', district: '新北市新莊區', category: '球團主場',
        homeClub: '富邦悍將', capacity: '約 12,150 人', address: '新北市新莊區和興街66號',
        highlight: '位於新莊體育園區，內外野看台相連，是北台灣主要的職棒比賽場地。',
        sourceLabel: '新北市體育處・場館資訊', sourceUrl: 'https://www.t-sports.ntpc.gov.tw/home.jsp?id=f57762b740db24e7'
    },
    {
        name: '樂天桃園棒球場', region: '北部', district: '桃園市中壢區', category: '球團主場',
        homeClub: '樂天桃猿', capacity: '約 20,000 人', address: '桃園市中壢區領航北路一段1號',
        highlight: '以完整的主場經營與球迷應援聞名，外野看台啟用後可容納約兩萬名觀眾。',
        sourceLabel: '桃園市體育局・場館資訊', sourceUrl: 'https://www.dst.tycg.gov.tw/News_Content.aspx?n=11850&s=1470474&sms=14842'
    },
    {
        name: '臺中洲際棒球場', region: '中部', district: '臺中市北屯區', category: '球團主場',
        homeClub: '中信兄弟', capacity: '約 20,000 人', address: '臺中市北屯區崇德路三段835號',
        highlight: '大型雙層看台球場，曾舉辦國際賽事，也是中信兄弟主要主場。',
        sourceLabel: '全國運動場館資訊網・洲際球場', sourceUrl: 'https://iplay.sports.gov.tw/gyminfo/index/16702'
    },
    {
        name: '雲林縣斗六棒球場', region: '中部', district: '雲林縣斗六市', category: '巡迴賽事場地',
        homeClub: '各隊巡迴安排', capacity: '約 15,000 人', address: '雲林縣斗六市明德北路二段320號',
        highlight: '雙層看台的中台灣大型球場，近年也承辦一軍巡迴賽事與冬季聯盟比賽。',
        sourceLabel: 'CPBL・斗六棒球場介紹', sourceUrl: 'https://cpbl.com.tw/field/cont?sid=0M062384198076732468'
    },
    {
        name: '臺南亞太國際棒球訓練中心成棒主球場', region: '南部', district: '臺南市安南區', category: '球團主場',
        homeClub: '統一7-ELEVEn獅', capacity: '約 25,000 人', address: '臺南市安南區環館路505號',
        highlight: '2026 年啟用的成棒主球場，為臺灣大型戶外球場之一，也是統一獅新的台南主場。',
        sourceLabel: '臺南市體育局・成棒主球場資訊', sourceUrl: 'https://sports.tainan.gov.tw/html2/sportsvenues_site?sid=616a4e91f30cc&spo_guid=',
        additionalSources: [
            { label: 'iPlay・場館容量', url: 'https://iplay.sports.gov.tw/gyminfo/IndexPrint/29874' }
        ]
    },
    {
        name: '高雄澄清湖棒球場', region: '南部', district: '高雄市鳥松區', category: '球團主場',
        homeClub: '台鋼雄鷹', capacity: '約 20,000 人', address: '高雄市鳥松區大埤路113號',
        highlight: '南台灣具代表性的職棒球場，周邊有澄清湖風景區，長年承辦職棒賽事。',
        sourceLabel: 'CPBL・澄清湖球場容量', sourceUrl: 'https://cpbl.com.tw/xmdoc/cont?sid=0L132508457357374504'
    },
    {
        name: '嘉義市立棒球場', region: '南部', district: '嘉義市東區', category: '巡迴賽事場地',
        homeClub: '各隊巡迴安排', capacity: '依賽事配置', address: '嘉義市東區山仔頂249-1號',
        highlight: '嘉義的重要棒球場地，2026 年納入一軍例行賽賽程，延續在地深厚的棒球記憶。',
        sourceLabel: '全國運動場館資訊網・嘉義市立棒球場', sourceUrl: 'https://iplay.sports.gov.tw/gyminfo/index/20207'
    },
    {
        name: '花蓮縣棒球場', region: '東部', district: '花蓮縣花蓮市', category: '巡迴賽事場地',
        homeClub: '各隊巡迴安排', capacity: '約 5,500 人', address: '花蓮市達古湖灣大路1號',
        highlight: '位於花蓮棒球園區，球場周邊可望見中央山脈，曾多次承辦職棒賽事。',
        sourceLabel: 'CPBL・花蓮縣棒球場介紹', sourceUrl: 'https://cpbl.com.tw/field/cont?SId=0M062515367114014178'
    },
    {
        name: '臺東縣棒球場', region: '東部', district: '臺東縣臺東市', category: '巡迴賽事場地',
        homeClub: '各隊巡迴安排', capacity: '約 6,500 人', address: '臺東市興安路一段525號',
        highlight: '鄰近臺東車站，球場主看台可遠望都蘭山，兼具球賽與東部山海景觀。',
        sourceLabel: 'CPBL・臺東縣棒球場介紹', sourceUrl: 'https://cpbl.com.tw/field/cont?sid=0M062533314743104681'
    }
];
