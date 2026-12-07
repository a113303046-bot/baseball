const matchFixingTimelineMilestones = {
    1990: {
        name: '中華職棒開打',
        detail: '3 月 17 日，職棒元年開幕戰揭開台灣職棒新頁。',
        sourceLabel: '國史館臺灣文獻館',
        url: 'https://www.th.gov.tw/Epaper_Content/238/7969/'
    },
    1997: {
        name: '三商虎七名球員遭挾持',
        detail: '8 月，三商虎七名球員在下榻飯店遭黑道挾持、威脅。',
        sourceLabel: '臺灣舊照片資料庫',
        url: 'https://catalog.digitalarchives.tw/item/00/32/11/90.html'
    }
};

const matchFixingTeamEvents = {
    1995: {
        name: '黑虎事件',
        teams: ['三商虎'],
        summary: '三商虎相關的早期假球疑雲，常與後續幾起重大簽賭案一併回顧。',
        development: '「黑虎」主要是早期疑雲的回顧稱呼。它和 1996 年後經檢調大規模偵辦的五次案件性質不同；媒體質疑、接受調查與法院定罪不能混為一談。',
        peopleByTeam: [
            {
                team: '三商虎',
                entries: [{ label: '司法紀錄', note: '回顧資料記載此事件沒有相關檢調偵辦，沒有可核實的涉案人名單，因此不列個人姓名。' }],
                sources: [{ label: '天下雜誌・假球案回顧', url: 'https://www.cw.com.tw/article/5111022' }]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E9%BB%91%E8%99%8E%E4%BA%8B%E4%BB%B6'
    },
    1996: {
        name: '黑鷹事件',
        teams: ['時報鷹', '統一獅', '兄弟象', '味全龍', '興農牛'],
        summary: '組頭與黑道介入、利誘或威脅球員的案件震撼職棒，時報鷹受到嚴重衝擊。',
        development: '1996 年 8 月兄弟象球員遭挾持事件後，檢調擴大偵辦並於 1997 年起訴 39 人。時報鷹透過各隊借將打完下半季，後於 1998 年宣布解散；案件也凸顯球員安全與聯盟治理的漏洞。',
        peopleByTeam: [
            {
                team: '時報鷹',
                entries: [
                    { role: '球員', allegation: '檢方起訴涉入職棒簽賭及打放水球案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決定讞，獲緩刑', people: ['郭建成', '卓琨原', '古勝吉', '張正憲', '楊章鑫', '陳慶國', '王光熙', '廖敏雄', '曾貴章', '李聰富', '陳執信', '黃裕登', '謝奇勳', '邱啟成', '曾政雄', '陳耿佑', '褚志遠', '黃俊傑', '吳俊賢'] },
                    { role: '球員', allegation: '檢方起訴涉入職棒簽賭及打放水球案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '無罪判決定讞', people: ['蔡明宏'] }
                ],
                sources: [
                    { label: '數位典藏・起訴名單報導', url: 'https://catalog.digitalarchives.tw/item/00/32/11/8d.html' },
                    { label: '自由體育・二審判決回顧', url: 'https://sports.ltn.com.tw/news/paper/26535' }
                ]
            },
            {
                team: '統一獅',
                entries: [{ role: '球員', allegation: '檢方起訴涉入職棒簽賭及打放水球案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決定讞，獲緩刑', people: ['江泰權', '郭尚豪（原名郭進興）', '鄭百勝'] }],
                sources: [{ label: '自由體育・二審判決回顧', url: 'https://sports.ltn.com.tw/news/paper/26535' }]
            },
            {
                team: '兄弟象',
                entries: [
                    { label: '球員｜遭挾持者（受害者，非假球案被告）', people: ['陳義信', '洪一中', '吳復連', '李文傳', '陳逸松'] },
                    { role: '球員', allegation: '遭承審法院依職權移送檢方，懷疑涉入打放水球；移送偵查不代表起訴或定罪。', prosecutorDisposition: '不起訴（2005 年確定；檢方認定欠缺放水或取得不法利益的證據）', people: ['陳義信', '林易增', '吳復連', '陳逸松', '李文傳', '洪一中'] }
                ],
                sources: [
                    { label: '自由體育・黑鷹事件回顧', url: 'https://sports.ltn.com.tw/news/paper/1278869' },
                    { label: '自由體育・27 人不起訴報導', url: 'https://sports.ltn.com.tw/news/paper/3069' },
                    { label: 'UDN・事件報導及五人名單', url: 'https://city.udn.com/54543/2114627?cate_no=61534&tpno=26' }
                ]
            },
            {
                team: '味全龍',
                entries: [
                    { role: '球員／洋將', allegation: '遭承審法院依職權移送檢方，懷疑涉入打放水球；移送偵查不代表起訴或定罪。', prosecutorDisposition: '不起訴（2005 年確定；檢方認定欠缺放水或取得不法利益的證據）', people: ['張泰山', '陳金茂', '黃文博', '陳大順', '葉君璋', '賈西（後改名凱撒）', '洪浩人（原名洪佩臻）'] },
                    { role: '球團管理', allegation: '遭承審法院依職權移送檢方調查；移送偵查不代表起訴或定罪。', prosecutorDisposition: '不起訴（2005 年報導列入不起訴名單）', people: ['黃清文'] }
                ],
                sources: [
                    { label: '自由體育・27 人不起訴報導', url: 'https://sports.ltn.com.tw/news/paper/3069' },
                    { label: '數位典藏・法院移送名單及球隊', url: 'https://catalog.digitalarchives.tw/item/00/32/13/bf.html' }
                ]
            },
            {
                team: '興農牛',
                entries: [{ role: '球員／洋將', allegation: '遭承審法院依職權移送檢方，懷疑涉入打放水球；移送偵查不代表起訴或定罪。', prosecutorDisposition: '不起訴（2005 年確定；檢方認定欠缺放水或取得不法利益的證據）', people: ['賴有亮', '黃杉楹', '白昆弘', '王傳家', '張協進', '張建勳', '克魯茲', '陳威成', '張文宗', '黃忠義', '張耀騰', '陳彥成', '廖俊銘（原名廖剛池）'] }],
                sources: [
                    { label: '自由體育・27 人不起訴報導', url: 'https://sports.ltn.com.tw/news/paper/3069' },
                    { label: '數位典藏・法院移送名單及球隊', url: 'https://catalog.digitalarchives.tw/item/00/32/13/bf.html' }
                ]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E9%BB%91%E9%B7%B9%E4%BA%8B%E4%BB%B6'
    },
    2005: {
        name: '黑熊事件',
        teams: ['LaNew 熊', '興農牛', '誠泰 Cobras', '前三商虎'],
        summary: '簽賭與操控比賽疑雲再起，La New 熊及其他球隊相關人士接受調查。',
        development: '案件涉及球員、教練與翻譯等職棒相關人士，報導記載共有 22 人涉案、7 人遭起訴；La New 熊相關人士較多，球團曾公開致歉。被調查或起訴不等於定罪，仍須以個別司法結果為準。',
        peopleByTeam: [
            {
                team: 'La New 熊',
                entries: [
                    { role: '球員', allegation: '疑涉職棒簽賭案；現有來源未列個別指控內容。', prosecutorDisposition: '起訴', people: ['陳昭穎', '戴龍水'] },
                    { role: '球員', allegation: '疑涉職棒簽賭案；現有來源未列個別指控內容。', prosecutorDisposition: '緩起訴', people: ['林建宏'] }
                ],
                sources: [
                    { label: 'UDN・起訴及緩起訴名單', url: 'https://city.udn.com/54543/2114627?cate_no=61534&tpno=26' },
                    { label: '自由體育・案件回顧', url: 'https://sports.ltn.com.tw/news/paper/1278869' }
                ]
            },
            {
                team: '興農牛',
                entries: [{ role: '球員', allegation: '疑涉職棒簽賭案；現有來源未列個別指控內容。', prosecutorDisposition: '起訴', people: ['楊仁明', '何紀賢'] }],
                sources: [{ label: '公視・起訴名單報導', url: 'https://news.pts.org.tw/article/59762' }]
            },
            {
                team: '誠泰 Cobras',
                entries: [{ role: '教練', allegation: '疑涉職棒簽賭案；現有來源未列個別指控內容。', prosecutorDisposition: '起訴', people: ['蔡生豐'] }],
                sources: [{ label: 'UDN・起訴名單', url: 'https://city.udn.com/54543/2114627?cate_no=61534&tpno=26' }]
            },
            {
                team: '前三商虎',
                entries: [{ role: '前球員', allegation: '疑涉職棒簽賭案；回顧報導記載遭判刑。', prosecutorDisposition: '起訴', courtOutcome: '回顧報導記載判刑', people: ['洪琮証'] }],
                sources: [{ label: 'UDN・起訴名單', url: 'https://city.udn.com/54543/2114627?cate_no=61534&tpno=26' }]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E8%81%B7%E6%A3%92%E7%B0%BD%E8%B3%AD%E4%BA%8B%E4%BB%B6_%282005%E5%B9%B4%29'
    },
    2007: {
        name: '黑鯨事件',
        teams: ['中信鯨', 'La New 熊'],
        summary: '中信鯨多名球員遭約談，職棒再次面對賭博勢力介入比賽的疑慮。',
        development: '中信鯨球團當時表示配合偵查，球員在沒有具體事證下回隊練球；回顧報導指出，多數相關球員最終不起訴或獲判無罪。中信鯨於 2008 年解散，時間相鄰不代表可單以本案解釋球隊退場。',
        peopleByTeam: [
            {
                team: '中信鯨',
                entries: [{ role: '球員', allegation: '疑涉職棒簽賭及打放水球案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '無罪判決定讞', people: ['曾漢州', '紀俊麟', '陳健偉', '黃貴裕', '鄭昌明'] }],
                sources: [
                    { label: '自由體育・判決報導', url: 'https://sports.ltn.com.tw/news/paper/431824' },
                    { label: '天下雜誌・案件回顧', url: 'https://www.cw.com.tw/article/5111022' }
                ]
            },
            {
                team: 'La New 熊',
                entries: [{ label: '同場賽事｜判決報導提及的熊隊球員；勿與中信鯨案被告名單混為一談', people: ['蔡英峰', '蔣智聰'] }],
                sources: [{ label: '自由體育・判決所述比賽', url: 'https://sports.ltn.com.tw/news/paper/431824' }]
            },
            {
                team: '簽賭集團／非球員',
                entries: [{ label: '涉案組織者｜詐欺部分判刑定讞', people: ['吳健保'] }],
                sources: [{ label: 'Newtalk・定讞報導', url: 'https://newtalk.tw/news/view/2011-12-13/20298' }]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E8%81%B7%E6%A3%92%E7%B0%BD%E8%B3%AD%E4%BA%8B%E4%BB%B6_%282007%E5%B9%B4%29'
    },
    2008: {
        name: '黑米事件',
        teams: ['米迪亞暴龍'],
        summary: '檢調偵辦範圍延伸至球團管理階層、教練與球員，是首次有球團管理階層涉案的假球案。',
        development: '米迪亞暴龍先遭聯盟停權、停賽，之後遭除名，成為中職首支被停權除名的球隊。檢方後續起訴 33 人；各人的責任仍須依個別司法判決區分。',
        peopleByTeam: [
            {
                team: '米迪亞暴龍',
                entries: [
                    { role: '球員', allegation: '檢方指稱涉收受利誘、配合操控球賽；個人指控仍以起訴內容為準。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決定讞', people: ['陳建輔', '胡仁偉'] },
                    { role: '球員', allegation: '檢方指稱涉收受利誘、配合操控球賽；個人指控仍以起訴內容為準。', prosecutorDisposition: '起訴', courtOutcome: '一審判刑、獲緩刑', people: ['潘忠孝', '賴俊男'] },
                    { role: '球員', allegation: '相關報導記載承認放水並繳回不法所得。', prosecutorDisposition: '緩起訴', people: ['陳克帆', '陳元甲', '鄭余亮'] },
                    { role: '洋將', allegation: '檢方指稱涉收受利誘、配合操控球賽；個人指控仍以起訴內容為準。', prosecutorDisposition: '起訴', people: ['力歐', '安立奎', '雷霸龍', '拿破崙'] },
                    { role: '球員', allegation: '檢方曾起訴，指稱涉入操控球賽案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '無罪判決定讞', people: ['顏志中'] },
                    { role: '教練', allegation: '檢方起訴指涉入米迪亞暴龍操控比賽案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '一審判刑、獲緩刑', people: ['吳昭輝'] }
                ],
                sources: [
                    { label: '自由體育・一審判決報導', url: 'https://sports.ltn.com.tw/news/breakingnews/415338' },
                    { label: '自由體育・球員判決報導', url: 'https://sports.ltn.com.tw/news/paper/431825' },
                    { label: '蕃新聞轉載中時・二審定讞名單', url: 'https://n.yam.com/Article/20130123164410' },
                    { label: 'TVBS・起訴名單', url: 'https://news.tvbs.com.tw/sports/190845' }
                ]
            },
            {
                team: '球團管理／投資人',
                entries: [
                    { label: '有罪判決定讞', people: ['包澄治', '林秉文', '陳嘉豪'] },
                    { label: '無罪定讞', people: ['施允澤（原名施建新）', '郭德志', '張宏暉'] }
                ],
                sources: [{ label: '蕃新聞轉載中時・二審定讞名單', url: 'https://n.yam.com/Article/20130123164410' }]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E8%81%B7%E6%A3%92%E7%B0%BD%E8%B3%AD%E4%BA%8B%E4%BB%B6_%282008%E5%B9%B4%29'
    },
    2009: {
        name: '黑象事件',
        teams: ['兄弟象', 'La New 熊', '中信鯨', '興農牛'],
        summary: '總冠軍賽結束後案件爆發，兄弟象與其他球隊球員遭調查，球迷信任受到重創。',
        development: '總冠軍賽結束後，檢調搜索兄弟象球員宿舍；報導記載，14 名遭約談球員中有 11 名來自兄弟象。事件後中職連續三年場均觀眾未達 3,000 人，反映整體信任流失，不應歸因於單一球隊或個別球員。',
        peopleByTeam: [
            {
                team: '兄弟象',
                entries: [
                    { role: '球員', allegation: '疑涉職棒簽賭案；檢方指控內容依起訴及判決資料認定。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決定讞', people: ['陳致遠', '蔡豐安', '楊博任'] },
                    { role: '總教練', allegation: '疑涉職棒簽賭案；檢方指控內容依起訴及判決資料認定。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決，緩刑定讞', people: ['中込伸'] },
                    { role: '球員', allegation: '疑涉職棒簽賭案；獲緩起訴者依來源記載認罪並繳回不法所得。', prosecutorDisposition: '緩起訴', people: ['吳保賢', '王勁力', '李濠任', '廖于誠', '朱鴻森', '莊瑋全', '郭一峰', '黃正偉', '劉俊男'] },
                    { role: '球員', allegation: '曾列入職棒簽賭案調查；現有來源未列個別嫌疑內容。', prosecutorDisposition: '職權不起訴', people: ['黃榮義', '汪竣泰', '曾嘉敏', '田顯明', '陳懷山', '買嘉瑞', '楊宗範', '劉耿欣'] }
                ],
                sources: [
                    { label: 'UDN・起訴、緩起訴及不起訴名單', url: 'https://blog.udn.com/article/article_print.jsp?f_ART_ID=3768442&f_CODE=1791663332256&uid=giveman' },
                    { label: '公視・二審定讞報導', url: 'https://news.pts.org.tw/article/276659' },
                    { label: '聯合報・案件回顧', url: 'https://udn.com/news/amp/story/7321/9233348' }
                ]
            },
            {
                team: 'La New 熊',
                entries: [
                    { role: '球員', allegation: '疑涉職棒簽賭案；檢方指控內容依起訴及判決資料認定。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決定讞', people: ['張誌家'] },
                    { role: '球員', allegation: '疑涉職棒簽賭案；起訴內容屬指控。', prosecutorDisposition: '起訴', courtOutcome: '無罪判決定讞', people: ['陳峰民'] },
                    { role: '球員', allegation: '疑涉職棒簽賭案；獲緩起訴者依來源記載認罪並繳回不法所得。', prosecutorDisposition: '緩起訴', people: ['黃俊中', '蔡英峰', '蔡宗佑', '蔣智聰', '許文雄', '許志昌', '許志華', '黃小偉', '林津平'] }
                ],
                sources: [
                    { label: 'UDN・緩起訴名單', url: 'https://blog.udn.com/article/article_print.jsp?f_ART_ID=3768442&f_CODE=1791663332256&uid=giveman' },
                    { label: '公視・二審定讞報導', url: 'https://news.pts.org.tw/article/276659' },
                    { label: '自由體育・陳峰民無罪定讞', url: 'https://sports.ltn.com.tw/news/paper/480258' }
                ]
            },
            {
                team: '中信鯨',
                entries: [
                    { role: '前球員', allegation: '疑涉職棒簽賭案；判決報導記載有罪。', prosecutorDisposition: '起訴', courtOutcome: '有罪判決', people: ['許人介'] },
                    { role: '球員', allegation: '疑涉職棒簽賭案；獲緩起訴者依來源記載認罪並繳回不法所得。', prosecutorDisposition: '緩起訴', people: ['杜章偉', '陳永哲', '柳裕展', '陳嘉宏', '李義偉', '高俊強'] },
                    { role: '球員', allegation: '曾列入職棒簽賭案調查；現有來源未列個別嫌疑內容。', prosecutorDisposition: '職權不起訴', people: ['黃政琦', '黃宏任', '林永坤'] }
                ],
                sources: [
                    { label: 'UDN・不起訴及緩起訴名單', url: 'https://blog.udn.com/article/article_print.jsp?f_ART_ID=3768442&f_CODE=1791663332256&uid=giveman' },
                    { label: '知新聞・判決回顧', url: 'https://www.knews.com.tw/news/0FB7FA9DF894562F8C8BDD9B56C541EE' }
                ]
            },
            {
                team: '興農牛',
                entries: [{ role: '球員', allegation: '曾列入職棒簽賭案調查；報導指出檢方未將其列為被告。', prosecutorDisposition: '不起訴', people: ['謝佳賢'] }],
                sources: [{ label: 'TVBS・處分報導', url: 'https://news.tvbs.com.tw/sports/82221' }]
            },
            {
                team: '簽賭集團／非球團人士',
                entries: [{ label: '主謀｜有罪判決定讞', people: ['蔡政宜', '吳健保'] }],
                sources: [{ label: '聯合報・判決回顧', url: 'https://udn.com/news/amp/story/7321/9233348' }]
            }
        ],
        url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E8%81%B7%E6%A3%92%E7%B0%BD%E8%B3%AD%E4%BA%8B%E4%BB%B6_%282009%E5%B9%B4%29'
    }
};
