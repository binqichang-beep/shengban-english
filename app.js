const courses = {
  ielts: [
  { topic: "Home & hometown", label: "IELTS SPEAKING · PART 1", prompt: "What do you like most about your hometown?", target: "目标：回答 3–4 句，给出理由和一个具体细节",
    english: "What I like most is the relaxed pace of life.",
    phonetic: "/wɒt aɪ laɪk məʊst ɪz ðə rɪˈlækst peɪs əv laɪf/",
    translation: "我最喜欢的是那里轻松的生活节奏。",
    tip: "用 What I like most is... 直接回答，再用 because 和 for example 展开。"
  },
  { topic: "Work & study", label: "IELTS SPEAKING · PART 1", prompt: "What do you enjoy about your work or studies?", target: "目标：观点 + 原因 + 例子，回答约 25 秒",
    english: "I enjoy it mainly because I get to solve practical problems.",
    phonetic: "/aɪ ɪnˈdʒɔɪ ɪt ˈmeɪnli bɪˈkɒz aɪ ɡet tə sɒlv ˈpræktɪkəl ˈprɒbləmz/",
    translation: "我喜欢它，主要因为我能解决实际问题。",
    tip: "mainly because 能清楚连接观点与理由；get to 表示“有机会做”。"
  },
  { topic: "A useful skill", label: "IELTS SPEAKING · PART 2", prompt: "Describe a useful skill you would like to learn.", target: "目标：准备 1 分钟，连续回答 1–2 分钟",
    english: "I'd like to learn public speaking because it would help me communicate with confidence.",
    phonetic: "/aɪd laɪk tə lɜːn ˈpʌblɪk ˈspiːkɪŋ bɪˈkɒz ɪt wʊd help mi kəˈmjuːnɪkeɪt wɪð ˈkɒnfɪdəns/",
    translation: "我想学习公众演讲，因为它能帮助我更自信地沟通。",
    tip: "Part 2 不要只背一句：继续补充何时学习、怎么学习、为什么重要。"
  },
  { topic: "Technology", label: "IELTS SPEAKING · PART 3", prompt: "How has technology changed the way people communicate?", target: "目标：明确观点，并比较过去与现在",
    english: "Technology has made communication faster, although it can sometimes feel less personal.",
    phonetic: "/tekˈnɒlədʒi hæz meɪd kəˌmjuːnɪˈkeɪʃən ˈfɑːstə ɔːlˈðəʊ ɪt kən ˈsʌmtaɪmz fiːl les ˈpɜːsənəl/",
    translation: "科技让沟通更快捷，尽管有时会让人感觉不那么有人情味。",
    tip: "Part 3 用 although 展示两面观点，比只给单一答案更有深度。"
  },
  { topic: "Future plans", label: "IELTS SPEAKING · PART 1", prompt: "What would you like to achieve in the next five years?", target: "目标：使用将来时，解释目标的重要性",
    english: "In the next five years, I hope to become more confident in an international workplace.",
    phonetic: "/ɪn ðə nekst faɪv jɪəz aɪ həʊp tə bɪˈkʌm mɔː ˈkɒnfɪdənt ɪn ən ˌɪntəˈnæʃənəl ˈwɜːkpleɪs/",
    translation: "未来五年，我希望能在国际化工作环境中变得更加自信。",
    tip: "用明确时间、具体目标和原因，避免只说笼统的 I want to be successful。"
  },
  { topic:"Daily routine", label:"IELTS SPEAKING · PART 1", prompt:"Is there anything you would like to change about your daily routine?", target:"目标：直接回答 + 原因 + 一个具体改变", english:"I'd like to spend less time on my phone and exercise more regularly.", phonetic:"/aɪd laɪk tə spend les taɪm ɒn maɪ fəʊn ænd ˈeksəsaɪz mɔː ˈreɡjələli/", translation:"我想少花些时间看手机，并更规律地锻炼。", tip:"Part 1 保持自然，不要背诵长篇答案；20–30 秒足够。" },
  { topic:"An influential person", label:"IELTS SPEAKING · PART 2", prompt:"Describe a person who has influenced you.", target:"目标：准备 1 分钟；人物 + 经历 + 影响 + 感受", english:"The person who has influenced me most is a former manager who taught me to stay calm under pressure.", phonetic:"/ðə ˈpɜːsən huː hæz ˈɪnfluənst miː məʊst ɪz ə ˈfɔːmə ˈmænɪdʒə huː tɔːt miː tə steɪ kɑːm ˈʌndə ˈpreʃə/", translation:"对我影响最大的是一位前经理，他教会我在压力下保持冷静。", tip:"用 who、when、why 串联故事；卡顿时用 What I remember most is... 继续。" },
  { topic:"A memorable journey", label:"IELTS SPEAKING · PART 2", prompt:"Describe a journey that you remember well.", target:"目标：连续说 1–2 分钟；时间顺序 + 细节 + 感受", english:"What made the journey memorable was the people I met along the way.", phonetic:"/wɒt meɪd ðə ˈdʒɜːni ˈmemərəbəl wəz ðə ˈpiːpəl aɪ met əˈlɒŋ ðə weɪ/", translation:"让这段旅程难忘的是我沿途遇到的人。", tip:"Part 2 用 first、after that、eventually 组织时间线，避免罗列关键词。" },
  { topic:"Education", label:"IELTS SPEAKING · PART 3", prompt:"Should schools focus more on practical skills?", target:"目标：观点 + 理由 + 例子 + 适度让步", english:"Schools should teach more practical skills, but academic subjects still provide an essential foundation.", phonetic:"/skuːlz ʃʊd tiːtʃ mɔː ˈpræktɪkəl skɪlz bət ˌækəˈdemɪk ˈsʌbdʒɪkts stɪl prəˈvaɪd ən ɪˈsenʃəl faʊnˈdeɪʃən/", translation:"学校应该教授更多实用技能，但学术科目仍提供重要基础。", tip:"用 but 或 however 给出平衡观点，随后用具体例子支撑主张。" },
  { topic:"Workplace communication", label:"IELTS SPEAKING · PART 3", prompt:"Why are communication skills important at work?", target:"目标：解释因果 + 举例 + 联系不同职业", english:"Clear communication reduces mistakes and helps people from different backgrounds work together effectively.", phonetic:"/klɪə kəˌmjuːnɪˈkeɪʃən rɪˈdjuːsɪz mɪˈsteɪks ænd helps ˈpiːpəl frəm ˈdɪfrənt ˈbækɡraʊndz wɜːk təˈɡeðər ɪˈfektɪvli/", translation:"清晰的沟通能减少错误，并帮助不同背景的人有效合作。", tip:"Part 3 避免只谈自己；扩展到 employees、companies 和 society。" }
  ],
  daily: [
    { topic:"Small talk", label:"DAILY ENGLISH · SMALL TALK", prompt:"和邻居在电梯里打招呼", target:"目标：自然开启对话并追问一句", english:"How's your day going?", phonetic:"/haʊz jɔː deɪ ˈɡəʊɪŋ/", translation:"你今天过得怎么样？", tip:"比 How are you? 更自然随意，适合和同事、朋友开启对话。" },
    { topic:"At a restaurant", label:"DAILY ENGLISH · DINING", prompt:"礼貌地点餐并提出一个要求", target:"目标：使用 could / would 等礼貌表达", english:"Could I have this without onions, please?", phonetic:"/kʊd aɪ hæv ðɪs wɪˈðaʊt ˈʌnjənz pliːz/", translation:"这份可以不放洋葱吗？", tip:"Could I have...? 是点餐和提出要求时非常自然的句型。" },
    { topic:"Asking for help", label:"DAILY ENGLISH · DIRECTIONS", prompt:"在陌生地方询问车站怎么走", target:"目标：问路并确认你理解了答案", english:"Could you show me how to get there?", phonetic:"/kʊd juː ʃəʊ miː haʊ tə ɡet ðeə/", translation:"你能告诉我怎么去那里吗？", tip:"没有听清时，可以接着说：Could you say that again?" },
    { topic:"Making plans", label:"DAILY ENGLISH · SOCIAL", prompt:"邀请朋友周末一起吃饭", target:"目标：提出时间，并准备一个替代方案", english:"Are you free this weekend?", phonetic:"/ɑː juː friː ðɪs ˌwiːkˈend/", translation:"你这周末有空吗？", tip:"先确认对方是否有空，再提出具体邀请，会更自然。" },
    { topic:"Solving a problem", label:"DAILY ENGLISH · SERVICE", prompt:"酒店房间的空调坏了，向前台说明", target:"目标：清楚描述问题并提出解决要求", english:"I'm afraid there's a problem with the air conditioning.", phonetic:"/aɪm əˈfreɪd ðeəz ə ˈprɒbləm wɪð ði eə kənˈdɪʃənɪŋ/", translation:"恐怕空调出了点问题。", tip:"I'm afraid... 能让投诉听起来更礼貌，而不是表示害怕。" },
    { topic:"Grab & transport", label:"DAILY ENGLISH · TRANSPORT", prompt:"向司机确认上车点和目的地", target:"目标：确认位置 + 路线 + 到达时间", english:"I'm waiting at the main entrance near the security desk.", phonetic:"/aɪm ˈweɪtɪŋ æt ðə meɪn ˈentrəns nɪə ðə sɪˈkjʊərəti desk/", translation:"我正在保安台附近的正门等候。", tip:"司机找不到你时，用 landmark 地标比只说 building name 更有效。" },
    { topic:"Home maintenance", label:"DAILY ENGLISH · PROPERTY", prompt:"向物业报修漏水，并预约检查", target:"目标：位置 + 严重程度 + 可上门时间", english:"There is a water leak under the kitchen sink, and it is getting worse.", phonetic:"/ðeər ɪz ə ˈwɔːtə liːk ˈʌndə ðə ˈkɪtʃɪn sɪŋk ænd ɪt ɪz ˈɡetɪŋ wɜːs/", translation:"厨房水槽下面漏水，而且越来越严重。", tip:"报修时说明 exact location、问题多久了，以及是否影响安全。" },
    { topic:"Banking", label:"DAILY ENGLISH · BANK", prompt:"银行卡交易失败，向银行柜台说明", target:"目标：问题 + 时间 + 金额 + 希望采取的行动", english:"My card was declined, but the amount still appears as pending.", phonetic:"/maɪ kɑːd wəz dɪˈklaɪnd bət ði əˈmaʊnt stɪl əˈpɪəz əz ˈpendɪŋ/", translation:"我的卡被拒付了，但该金额仍显示为待处理。", tip:"declined 是支付被拒；pending 是待处理；不要在公开场合说出完整卡号或密码。" },
    { topic:"Clinic visit", label:"DAILY ENGLISH · HEALTH", prompt:"向医生描述症状、持续时间和严重程度", target:"目标：症状 + 多久 + 诱因 + 过敏史", english:"I've had a sore throat and a mild fever for three days.", phonetic:"/aɪv hæd ə sɔː θrəʊt ænd ə maɪld ˈfiːvə fə θriː deɪz/", translation:"我喉咙痛并有轻微发烧，已经三天了。", tip:"用 I've had... for... 表达持续症状；就医时应准确陈述，不要用课程代替专业诊断。" },
    { topic:"Returns & refunds", label:"DAILY ENGLISH · SHOPPING", prompt:"商品有问题，带着收据要求更换", target:"目标：购买时间 + 问题 + 凭证 + 期望处理", english:"I bought this yesterday, but it doesn't seem to be working properly.", phonetic:"/aɪ bɔːt ðɪs ˈjestədeɪ bət ɪt ˈdʌzənt siːm tə biː ˈwɜːkɪŋ ˈprɒpəli/", translation:"我昨天买了这个，但它似乎不能正常使用。", tip:"保留礼貌语气，接着说：I have the receipt with me. Could I get a replacement?" },
    { topic:"Government counter", label:"DAILY ENGLISH · OFFICIAL SERVICES", prompt:"在政府柜台询问申请所需文件和处理时间", target:"目标：业务名称 + 文件清单 + 费用 + processing time", english:"Could you tell me which documents I need to submit with this application?", phonetic:"/kʊd juː tel miː wɪtʃ ˈdɒkjəmənts aɪ niːd tə səbˈmɪt wɪð ðɪs ˌæplɪˈkeɪʃən/", translation:"您能告诉我这项申请需要提交哪些文件吗？", tip:"听到文件名时复述确认：Just to confirm, I need the original and one copy, correct?" },
    { topic:"Phone appointment", label:"DAILY ENGLISH · PHONE CALL", prompt:"打电话预约，并在对方语速太快时请求重复", target:"目标：说明目的 + 日期 + 联系方式 + 复述确认", english:"I'm calling to make an appointment for next Tuesday afternoon.", phonetic:"/aɪm ˈkɔːlɪŋ tə meɪk ən əˈpɔɪntmənt fə nekst ˈtjuːzdeɪ ˌɑːftəˈnuːn/", translation:"我打电话是想预约下周二下午。", tip:"没听清时说：Could you repeat that a little more slowly, please?" },
    { topic:"Airport & immigration", label:"DAILY ENGLISH · TRAVEL", prompt:"行李没有到达，向服务柜台说明", target:"目标：航班 + 行李特征 + 标签号码 + 联系地址", english:"My checked baggage did not arrive on the carousel.", phonetic:"/maɪ tʃekt ˈbæɡɪdʒ dɪd nɒt əˈraɪv ɒn ðə ˌkærəˈsel/", translation:"我的托运行李没有出现在行李转盘上。", tip:"准备 baggage tag；描述行李的 colour、size、brand 和 distinctive features。" },
    { topic:"Social conversation", label:"DAILY ENGLISH · LOCAL LIFE", prompt:"与本地同事聚餐，聊周末和食物", target:"目标：分享经历 + 追问 + 表达兴趣", english:"I haven't tried that dish before. What does it taste like?", phonetic:"/aɪ ˈhævənt traɪd ðæt dɪʃ bɪˈfɔː wɒt dʌz ɪt teɪst laɪk/", translation:"我以前没吃过那道菜。它是什么味道？", tip:"用 follow-up questions 让对话继续，不需要每句都很复杂。" },
    { topic:"Emergency help", label:"DAILY ENGLISH · EMERGENCY", prompt:"发现紧急情况，电话说明地点和现场状况", target:"目标：准确位置 + 发生什么 + 人数 + 当前危险", english:"We need help at the main lobby. Someone has collapsed but is still breathing.", phonetic:"/wiː niːd help æt ðə meɪn ˈlɒbi ˈsʌmwʌn hæz kəˈlæpst bət ɪz stɪl ˈbriːðɪŋ/", translation:"我们需要有人到大堂帮忙。有人倒下了，但仍有呼吸。", tip:"紧急通话先说 location，再说 what happened；保持在线并遵从接线员指示。" }
  ],
  business: [
    { topic:"Property coordination", label:"POWER CABLE BUSINESS · PROPERTY MANAGEMENT", prompt:"与物业确认电缆送货、卸货位置和施工进场时间", target:"目标：确认日期 + loading bay + 进场许可 + 现场联系人", english:"Could you confirm the delivery slot, loading bay access and site contact person?", phonetic:"/kʊd juː kənˈfɜːm ðə dɪˈlɪvəri slɒt ˈləʊdɪŋ beɪ ˈækses ænd saɪt ˈkɒntækt ˈpɜːsən/", translation:"请确认送货时段、卸货区的进出安排以及现场联系人，可以吗？", tip:"物业沟通要一次确认四件事：时间、车辆限制、进场许可和负责签收的人。可追问：Is a work permit required before entry?" },
    { topic:"Regulatory submission", label:"POWER CABLE BUSINESS · MALAYSIA AUTHORITIES", prompt:"向 Suruhanjaya Tenaga、SIRIM 或 CIDB 询问电缆审批/认证文件状态", target:"目标：申请编号 + 产品规格 + 缺失文件 + 预计完成时间", english:"We are following up on the approval status for our low-voltage power cable submission.", phonetic:"/wiː ɑː ˈfɒləʊɪŋ ʌp ɒn ði əˈpruːvəl ˈsteɪtəs fər aʊə ləʊ ˈvəʊltɪdʒ ˈpaʊə ˈkeɪbəl səbˈmɪʃən/", translation:"我们想跟进低压电力电缆申请的审批状态。", tip:"先报 reference number，再询问：Could you advise if any supporting documents are still outstanding? 不要把 approval、certification 和 registration 混用。" },
    { topic:"Logistics & customs", label:"POWER CABLE BUSINESS · FORWARDER", prompt:"货代告知电缆货柜可能延误，确认船期、清关文件和送仓计划", target:"目标：ETA + customs clearance + HS code + delivery order", english:"Please update us on the vessel ETA, customs clearance and final delivery schedule.", phonetic:"/pliːz ʌpˈdeɪt ʌs ɒn ðə ˈvesəl ˌiː tiː ˈeɪ ˈkʌstəmz ˈklɪərəns ænd ˈfaɪnəl dɪˈlɪvəri ˈʃedjuːl/", translation:"请更新船舶预计到港时间、清关情况和最终送货安排。", tip:"电缆通常归入 HS 8544 类，但具体子目取决于电压、绝缘及连接器等条件；沟通时要求货代书面确认具体编码，避免自行猜测。" },
    { topic:"Cable specification", label:"POWER CABLE BUSINESS · TECHNICAL CLARIFICATION", prompt:"客户询问电缆是否符合项目规格，说明导体、绝缘、铠装和额定电压", target:"目标：复述规格 + 标准 + 测试报告 + 偏差说明", english:"The cable is rated at one kilovolt and comes with XLPE insulation and steel wire armour.", phonetic:"/ðə ˈkeɪbəl ɪz ˈreɪtɪd æt wʌn ˈkɪləvəʊlt ænd kʌmz wɪð eks el piː iː ˌɪnsjəˈleɪʃən ænd stiːl ˈwaɪər ˈɑːmə/", translation:"该电缆额定电压为一千伏，采用 XLPE 绝缘和钢丝铠装。", tip:"常用技术词：copper conductor 铜导体、XLPE insulation 交联聚乙烯绝缘、PVC sheath 聚氯乙烯护套、armoured 铠装、drum length 盘长。" },
    { topic:"Delivery & shortage", label:"POWER CABLE BUSINESS · SITE & LOGISTICS", prompt:"现场发现电缆盘数量或盘长与装箱单不一致，要求共同核对", target:"目标：陈述差异 + 引用文件 + 要求核查 + 给出截止时间", english:"There appears to be a discrepancy between the delivered drum lengths and the packing list.", phonetic:"/ðeər əˈpɪəz tə biː ə dɪsˈkrepənsi bɪˈtwiːn ðə dɪˈlɪvəd drʌm leŋθs ænd ðə ˈpækɪŋ lɪst/", translation:"实际交付的电缆盘长与装箱单之间似乎存在差异。", tip:"先用 appears to be 保持专业、避免直接指责；随后提出行动：Could we conduct a joint inspection and record the drum numbers?" },
    { topic:"Site access", label:"POWER CABLE BUSINESS · PROPERTY", prompt:"物业尚未批准施工准证，工程队已经到场", target:"目标：说明影响 + 确认缺失项 + 请求临时安排", english:"Our installation team is on site, but the work permit is still pending approval.", phonetic:"/aʊər ˌɪnstəˈleɪʃən tiːm ɪz ɒn saɪt bət ðə wɜːk ˈpɜːmɪt ɪz stɪl ˈpendɪŋ əˈpruːvəl/", translation:"我们的安装团队已经到现场，但施工准证仍在等待批准。", tip:"接着确认：Is there anything else you need from us to release the permit?" },
    { topic:"Document checklist", label:"POWER CABLE BUSINESS · COMPLIANCE", prompt:"向相关机构确认测试报告、证书和样品要求", target:"目标：产品型号 + 标准 + 文件有效期 + 样品数量", english:"Could you confirm whether the type test report must be issued by an accredited laboratory?", phonetic:"/kʊd juː kənˈfɜːm ˈweðə ðə taɪp test rɪˈpɔːt mʌst biː ˈɪʃuːd baɪ ən əˈkredɪtɪd ləˈbɒrətri/", translation:"请确认型式试验报告是否必须由认可实验室出具。", tip:"常用词：type test report、certificate of conformity、test sample、validity period。" },
    { topic:"Freight quotation", label:"POWER CABLE BUSINESS · LOGISTICS", prompt:"向物流公司询问电缆盘海运和陆运报价", target:"目标：尺寸重量 + 起运地 + 目的地 + 装卸条件", english:"Please quote based on the drum dimensions, gross weight and delivery location provided.", phonetic:"/pliːz kwəʊt beɪst ɒn ðə drʌm daɪˈmenʃənz ɡrəʊs weɪt ænd dɪˈlɪvəri ləʊˈkeɪʃən prəˈvaɪdɪd/", translation:"请根据所提供的电缆盘尺寸、毛重和送货地点报价。", tip:"大型电缆盘要额外确认 crane、forklift、tail lift 和 oversized cargo 限制。" },
    { topic:"Production lead time", label:"POWER CABLE BUSINESS · CUSTOMER UPDATE", prompt:"客户追问交期，说明生产、测试和运输节点", target:"目标：当前阶段 + 完成日期 + 测试 + ETD/ETA", english:"Production is on schedule, and final testing is expected to be completed by Friday.", phonetic:"/prəˈdʌkʃən ɪz ɒn ˈʃedjuːl ænd ˈfaɪnəl ˈtestɪŋ ɪz ɪkˈspektɪd tə biː kəmˈpliːtɪd baɪ ˈfraɪdeɪ/", translation:"生产进度正常，预计周五完成最终测试。", tip:"不要只说 soon；给出 milestone 和具体日期，并区分 ETD 与 ETA。" },
    { topic:"Technical meeting", label:"POWER CABLE BUSINESS · ENGINEER", prompt:"客户要求改变导体截面积，确认载流量和项目图纸", target:"目标：变更内容 + 技术影响 + 待确认资料", english:"Before revising the cable size, we need to verify the load current and installation method.", phonetic:"/bɪˈfɔː rɪˈvaɪzɪŋ ðə ˈkeɪbəl saɪz wiː niːd tə ˈverɪfaɪ ðə ləʊd ˈkʌrənt ænd ˌɪnstəˈleɪʃən ˈmeθəd/", translation:"在修改电缆规格前，我们需要核实负载电流和敷设方式。", tip:"技术沟通时用 verify 避免未经核算直接承诺；要求 updated drawing 或 cable schedule。" },
    { topic:"Non-conformance", label:"POWER CABLE BUSINESS · QUALITY", prompt:"测试结果存在偏差，召开会议讨论处理方案", target:"目标：事实 + 标准条款 + 影响 + corrective action", english:"The test result falls outside the specified tolerance, so we are investigating the root cause.", phonetic:"/ðə test rɪˈzʌlt fɔːlz ˌaʊtˈsaɪd ðə ˈspesɪfaɪd ˈtɒlərəns səʊ wiː ɑː ɪnˈvestɪɡeɪtɪŋ ðə ruːt kɔːz/", translation:"测试结果超出规定公差，因此我们正在调查根本原因。", tip:"质量问题避免推测责任；区分 containment、root cause 和 corrective action。" },
    { topic:"Commercial negotiation", label:"POWER CABLE BUSINESS · QUOTATION", prompt:"铜价变化导致报价有效期缩短，向客户解释", target:"目标：原因 + validity + 调价机制 + 替代建议", english:"Due to copper price volatility, this quotation is valid for seven days.", phonetic:"/djuː tə ˈkɒpə praɪs ˌvɒləˈtɪləti ðɪs kwəʊˈteɪʃən ɪz ˈvælɪd fə ˈsevən deɪz/", translation:"由于铜价波动，本报价有效期为七天。", tip:"可补充 price adjustment formula、payment terms 和交期，避免只谈单价。" },
    { topic:"Government meeting", label:"POWER CABLE BUSINESS · FORMAL CLARIFICATION", prompt:"在机构会议中澄清不同型号是否可以归入同一申请", target:"目标：背景 + 明确问题 + 技术差异 + 请求书面确认", english:"We would appreciate written clarification on whether these cable variants can be covered under one application.", phonetic:"/wiː wʊd əˈpriːʃieɪt ˈrɪtən ˌklærɪfɪˈkeɪʃən ɒn ˈweðə ðiːz ˈkeɪbəl ˈveəriənts kən biː ˈkʌvəd ˈʌndə wʌn ˌæplɪˈkeɪʃən/", translation:"如能书面澄清这些电缆变体能否纳入同一申请，我们将不胜感激。", tip:"政府或合规事项的重要结论要 request written confirmation，避免只依赖口头意见。" },
    { topic:"Incident coordination", label:"POWER CABLE BUSINESS · URGENT SITE CALL", prompt:"卸货时电缆盘受损，立即通知物流、物业和客户", target:"目标：确保安全 + 保存证据 + 隔离货物 + 联合检查", english:"One cable drum was damaged during unloading, and we have isolated it for inspection.", phonetic:"/wʌn ˈkeɪbəl drʌm wəz ˈdæmɪdʒd ˈdjʊərɪŋ ʌnˈləʊdɪŋ ænd wiː hæv ˈaɪsəleɪtɪd ɪt fər ɪnˈspekʃən/", translation:"一个电缆盘在卸货过程中受损，我们已将其隔离以待检查。", tip:"立即记录 drum number、照片、时间和参与人员；不要在调查完成前承认责任。" },
    { topic:"Project review", label:"POWER CABLE BUSINESS · MULTI-PARTY MEETING", prompt:"主持物业、承包商、物流和客户的交付协调会", target:"目标：议程 + 风险 + 责任人 + 截止日期 + 复盘", english:"Let's go through the open items and assign an owner and deadline to each one.", phonetic:"/lets ɡəʊ θruː ði ˈəʊpən ˈaɪtəmz ænd əˈsaɪn ən ˈəʊnər ænd ˈdedlaɪn tə iːtʃ wʌn/", translation:"我们逐项检查未完成事项，并为每项指定负责人和截止日期。", tip:"会议结束前口头总结 action items，会后发送 minutes of meeting 并要求确认。" }
  ]
};

const words = [
  ["effortless", "adj. 不费力的，轻松自如的"],
  ["curious", "adj. 好奇的，求知欲强的"],
  ["confident", "adj. 自信的，有把握的"],
  ["improve", "v. 改进，提高"],
  ["habit", "n. 习惯"]
];

const $ = (id) => document.getElementById(id);
const state = JSON.parse(localStorage.getItem("shengban-state") || "{}") || {};
state.index = Number.isInteger(state.index) ? state.index : 0;
state.track = courses[state.track] ? state.track : "ielts";
state.practices = state.practices || 0;
state.sentences = state.sentences || 0;
state.studyDates = state.studyDates || [];

const todayKey = new Date().toISOString().slice(0, 10);
const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

function save() { localStorage.setItem("shengban-state", JSON.stringify(state)); }
function dailyIndex(track = state.track) {
  const days = Math.floor(new Date(`${todayKey}T00:00:00`).getTime() / 86400000);
  return days % courses[track].length;
}

if (state.lastOpenedDate !== todayKey) {
  state.index = dailyIndex();
  state.lastOpenedDate = todayKey;
  save();
}

function renderLesson() {
  const lessons = courses[state.track];
  const lesson = lessons[state.index];
  $("lessonTitle").textContent = lesson.topic;
  $("englishText").textContent = lesson.english;
  $("phoneticText").textContent = lesson.phonetic;
  $("translationText").textContent = lesson.translation;
  $("tipText").textContent = lesson.tip;
  $("promptLabel").textContent = lesson.label;
  $("promptText").textContent = lesson.prompt;
  $("answerTarget").textContent = lesson.target;
  const stage = state.index < Math.ceil(lessons.length / 3) ? ["基础", "A2"] : state.index < Math.ceil(lessons.length * 2 / 3) ? ["进阶", "B1"] : ["实战", "B1–B2"];
  $("difficultyBadge").textContent = `${stage[0]} · ${stage[1]}`;
  $("lessonProgress").textContent = `${state.index + 1} / ${lessons.length}`;
  const word = words[state.index % words.length];
  $("wordText").textContent = word[0];
  $("wordMeaning").textContent = word[1];
  $("speechResult").classList.add("hidden");
  $("correctionBox").classList.add("hidden");
  document.querySelector(".phrase-copy").classList.remove("listening-hidden");
  $("listenQuizButton").textContent = "听力挑战";
  $("prevButton").disabled = state.index === 0;
  $("prevButton").style.opacity = state.index === 0 ? ".45" : "1";
  $("nextButton").innerHTML = state.index === lessons.length - 1 ? "完成今日学习 <span>✓</span>" : "下一句 <span>→</span>";
}

function calculateStreak() {
  const dates = new Set(state.studyDates);
  let streak = 0;
  const d = new Date();
  if (!dates.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (dates.has(d.toISOString().slice(0, 10))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function renderCalendar() {
  const strip = $("weekStrip");
  strip.innerHTML = "";
  const now = new Date();
  const mondayOffset = (now.getDay() + 6) % 7;
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - mondayOffset + i);
    const key = d.toISOString().slice(0, 10);
    const el = document.createElement("div");
    el.className = `day ${state.studyDates.includes(key) ? "done" : ""} ${key === todayKey ? "today" : ""}`;
    el.innerHTML = `<div>周${weekdays[d.getDay()]}</div><span>${d.getDate()}</span>`;
    strip.append(el);
  }
  $("streakCount").textContent = calculateStreak();
}

function speak(text, rate = .82) {
  if (!("speechSynthesis" in window)) return alert("当前浏览器不支持语音播放，请使用 Chrome、Edge 或 Safari。");
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  const voice = speechSynthesis.getVoices().find(v => v.lang.startsWith("en") && /Samantha|Google|Natural|Premium/i.test(v.name));
  if (voice) utterance.voice = voice;
  $("speakButton").classList.add("speaking");
  utterance.onend = () => $("speakButton").classList.remove("speaking");
  speechSynthesis.speak(utterance);
}

function similarity(a, b) {
  const clean = s => s.toLowerCase().replace(/[^a-z\s]/g, "").trim().split(/\s+/);
  const target = clean(a), heard = clean(b);
  const matched = target.filter(word => heard.includes(word)).length;
  return Math.round((matched / Math.max(target.length, 1)) * 100);
}

function correctionAdvice(targetText, heardText) {
  const words = text => text.toLowerCase().replace(/[^a-z\s]/g, "").trim().split(/\s+/).filter(Boolean);
  const targetWords = words(targetText), heardWords = words(heardText);
  const missing = targetWords.filter(word => !heardWords.includes(word));
  const extra = heardWords.filter(word => !targetWords.includes(word));
  const notes = [];
  if (missing.length) notes.push(`重点重读：${[...new Set(missing)].join(" · ")}`);
  if (extra.length) notes.push(`识别到的不同词：${[...new Set(extra)].join(" · ")}`);
  if (!missing.length && !extra.length) notes.push("单词完整。下一次注意连读、重音和自然节奏。尝试不看文本再说一遍。");
  else notes.push("先听慢速原声，按意群停顿跟读，再用正常速度完整复述。");
  return notes.join("；");
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.onresult = event => {
    const heard = Array.from(event.results).map(r => r[0].transcript).join("");
    const score = similarity(courses[state.track][state.index].english, heard);
    $("speechResult").classList.remove("hidden");
    $("scoreText").textContent = score >= 80 ? `很棒！匹配度 ${score}%` : score >= 55 ? `不错，再试一次 · ${score}%` : `慢一点，再来一次 · ${score}%`;
    $("heardText").textContent = `识别到：${heard}`;
    $("correctionBox").classList.remove("hidden");
    $("correctionText").textContent = correctionAdvice(courses[state.track][state.index].english, heard);
  };
  recognition.onerror = event => {
    $("speechResult").classList.remove("hidden");
    $("scoreText").textContent = event.error === "not-allowed" ? "需要麦克风权限" : "这次没有听清";
    $("heardText").textContent = "请允许使用麦克风，并在安静环境中重试。";
  };
}

function startRecording(event) {
  event.preventDefault();
  $("recordButton").classList.add("recording");
  $("recordLabel").textContent = "正在听…松开结束";
  if (recognition) {
    try { recognition.start(); } catch (_) {}
  } else {
    $("practiceHint").textContent = "此浏览器暂不支持语音识别，但你仍可跟着原声练习";
    speak(courses[state.track][state.index].english);
  }
}

function stopRecording(event) {
  event.preventDefault();
  if (!$("recordButton").classList.contains("recording")) return;
  $("recordButton").classList.remove("recording");
  $("recordLabel").textContent = "按住跟读";
  if (recognition) { try { recognition.stop(); } catch (_) {} }
  state.practices++;
  save();
}

function completeToday() {
  const lessons = courses[state.track];
  if (!state.studyDates.includes(todayKey)) state.studyDates.push(todayKey);
  state.sentences = Math.max(state.sentences, lessons.length);
  state.index = 0;
  save();
  renderCalendar();
  renderLesson();
  showStats();
}

function showStats() {
  $("statDays").textContent = state.studyDates.length;
  $("statPractices").textContent = state.practices;
  $("statSentences").textContent = state.sentences;
  $("statsDialog").showModal();
}

$("speakButton").addEventListener("click", () => speak(courses[state.track][state.index].english));
$("slowSpeakButton").addEventListener("click", () => speak(courses[state.track][state.index].english, .68));
$("normalSpeakButton").addEventListener("click", () => speak(courses[state.track][state.index].english, .95));
$("listenQuizButton").addEventListener("click", () => {
  const copy = document.querySelector(".phrase-copy");
  const hidden = copy.classList.toggle("listening-hidden");
  $("listenQuizButton").textContent = hidden ? "显示答案" : "听力挑战";
  if (hidden) speak(courses[state.track][state.index].english, .9);
});
$("wordSpeakButton").addEventListener("click", () => speak(words[state.index % words.length][0], .72));
$("nextButton").addEventListener("click", () => {
  const lessons = courses[state.track];
  state.sentences = Math.max(state.sentences, state.index + 1);
  if (state.index < lessons.length - 1) state.index++;
  else return completeToday();
  save(); renderLesson();
});
$("prevButton").addEventListener("click", () => { if (state.index > 0) { state.index--; save(); renderLesson(); } });
$("recordButton").addEventListener("pointerdown", startRecording, { passive: false });
$("recordButton").addEventListener("pointerup", stopRecording, { passive: false });
$("recordButton").addEventListener("pointercancel", stopRecording, { passive: false });
$("progressButton").addEventListener("click", showStats);
$("streakButton").addEventListener("click", showStats);
$("closeDialog").addEventListener("click", () => $("statsDialog").close());
$("bookButton").addEventListener("click", () => document.querySelector(".word-bank").scrollIntoView({ behavior: "smooth" }));
$("goalSwitch").addEventListener("click", event => {
  const button = event.target.closest("button[data-track]");
  if (!button) return;
  state.track = button.dataset.track;
  state.index = dailyIndex(state.track);
  save();
  document.querySelectorAll("#goalSwitch button").forEach(el => el.classList.toggle("active", el === button));
  renderLesson();
});

const hour = new Date().getHours();
document.querySelector(".hero h1").innerHTML = `${hour < 11 ? "早上好" : hour < 18 ? "下午好" : "晚上好"}，<br><em>开口说英语吧。</em>`;
$("todayLabel").textContent = `TODAY · DAY ${Math.max(1, state.studyDates.length + (state.studyDates.includes(todayKey) ? 0 : 1))}`;
renderCalendar();
document.querySelectorAll("#goalSwitch button").forEach(el => el.classList.toggle("active", el.dataset.track === state.track));
renderLesson();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
