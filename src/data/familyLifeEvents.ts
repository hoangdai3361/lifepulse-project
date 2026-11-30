import type { MultiStageEventSpec } from '../types';

/**
 * Family Life Multi-Stage Branching Event Pack (13 Complete Core Trees + 2 Delayed Arcs).
 * Covers Parents & Extended Family (5), Marriage/Partners & In-Laws (4), and Parenting & Legacy (4).
 * Uses {holiday} cultural context tokens (Tết, Thanksgiving, Chuseok, Obon, Christmas) and
 * {usd:AMOUNT} currency tokens so Vietnamese mode converts all amounts cleanly to VND (1 USD = 25,000 VND).
 */
export const FAMILY_LIFE_EVENTS: MultiStageEventSpec[] = [
  // ==================== PARENTS & EXTENDED FAMILY — 5 TREES ====================
  {
    id: 'family_dinner_comparison',
    category: 'family_life',
    icon: 'familyDinner',
    title: {
      en: 'Family Dinner & Constant Comparison',
      vi: 'Bữa Cơm Gia Đình & Áp Lực So Sánh',
    },
    minAge: 12,
    maxAge: 28,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Over a Sunday dinner at home, {parent} brings up a family friend’s child who supposedly won a major award or doubled their starting salary, then asks quietly when you will match that standard.',
          vi: 'Trong bữa cơm gia đình tối Chủ nhật, {parent} lại nhắc tới con của người quen vừa đạt thành tích lớn hoặc thu nhập vượt trội, rồi nhẹ nhàng hỏi bao giờ bạn mới đạt được như vậy.',
        },
        choices: [
          {
            id: 'respond_calm_boundaries',
            label: {
              en: 'Acknowledge their care while calmly explaining your own timeline and progress',
              vi: 'Ghi nhận sự kỳ vọng của gia đình nhưng điềm tĩnh chia sẻ lộ trình riêng của bạn',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 75,
                modifiers: { karmaHigh: 20, smartsHigh: 15 },
                text: {
                  en: '{parent} pauses, softens their tone, and admits they only worry about your long-term security.',
                  vi: '{parent} lắng nghe một lúc, dịu giọng lại và chia sẻ rằng gia đình chỉ lo lắng cho tương lai lâu dài của bạn.',
                },
                effects: { happiness: 4, stress: -4, karma: 3 },
                parentRelDelta: 6,
                nextNodeId: 'stage2_bridge',
              },
              {
                weight: 25,
                text: {
                  en: '{parent} still insists comparisons are meant to motivate you, though the dinner remains respectful.',
                  vi: '{parent} vẫn cho rằng so sánh chỉ để tạo động lực, nhưng không khí bữa cơm vẫn giữ được sự tôn trọng.',
                },
                effects: { stress: 3 },
                nextNodeId: 'stage2_bridge',
              },
            ],
          },
          {
            id: 'argue_defensively',
            label: {
              en: 'Push back sharply and leave the dining table early',
              vi: 'Phản ứng gay gắt và đứng dậy rời bàn ăn sớm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'An uncomfortable silence settles over the house for several days after the abrupt exit.',
                  vi: 'Không khí lạnh nhạt bao trùm cả nhà suốt mấy ngày sau khi bạn rời bàn ăn trong bức xúc.',
                },
                effects: { happiness: -5, stress: 6 },
                parentRelDelta: -10,
                nextNodeId: 'stage2_cool_down',
              },
            ],
          },
          {
            id: 'channel_into_drive',
            label: {
              en: 'Stay silent at dinner and pour the frustration into late-night self-improvement',
              vi: 'Im lặng lắng nghe rồi biến áp lực thành động lực tự học buổi tối',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You keep peace at the table and channel your focus into measurable growth, though the unspoken weight lingers.',
                  vi: 'Bạn giữ hòa khí trong bữa ăn và dồn sức rèn luyện năng lực, dù áp lực trong lòng vẫn còn đọng lại.',
                },
                effects: { smarts: 4, stress: 4, happiness: -1 },
                parentRelDelta: 2,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_bridge: {
        id: 'stage2_bridge',
        stageNumber: 2,
        prompt: {
          en: 'Later that week, {parent} invites you for an evening tea and asks what concrete support would genuinely help your current goals.',
          vi: 'Cuối tuần đó, {parent} pha trà mời bạn ngồi trò chuyện riêng và hỏi gia đình có thể hỗ trợ điều gì thiết thực nhất cho kế hoạch của bạn.',
        },
        choices: [
          {
            id: 'share_concrete_plan',
            label: {
              en: 'Walk through your realistic milestones for the coming year',
              vi: 'Chia sẻ cụ thể từng mục tiêu thực tế trong năm tới',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Seeing your clear structure transforms nagging into steady encouragement at home.',
                  vi: 'Nhìn thấy kế hoạch rõ ràng của bạn, những lời thúc ép dần chuyển thành sự đồng hành và tin tưởng.',
                },
                effects: { happiness: 6, stress: -5, smarts: 2 },
                parentRelDelta: 8,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_cool_down: {
        id: 'stage2_cool_down',
        stageNumber: 2,
        prompt: {
          en: 'Three days later, you cross paths with {parent} in the kitchen before breakfast. Neither of you has spoken much since Sunday.',
          vi: 'Ba ngày sau, bạn chạm mặt {parent} trong bếp trước bữa sáng. Cả hai vẫn còn khá kiệm lời kể từ tối Chủ nhật.',
        },
        choices: [
          {
            id: 'apologize_for_tone',
            label: {
              en: 'Apologize for raising your voice while reaffirming mutual respect',
              vi: 'Xin lỗi vì đã nóng nảy nhưng vẫn bày tỏ mong muốn được tôn trọng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{parent} accepts the olive branch and promises to measure their words more carefully in the future.',
                  vi: '{parent} đón nhận thiện chí của bạn và hứa sẽ tế nhị hơn khi góp ý trong tương lai.',
                },
                effects: { happiness: 4, karma: 4, stress: -4 },
                parentRelDelta: 7,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'stay_distant',
            label: {
              en: 'Grab breakfast quietly and keep emotional distance',
              vi: 'Ăn sáng nhanh gọn và tiếp tục giữ khoảng cách',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Routine resumes, though the warmth between you and {parent} takes longer to mend.',
                  vi: 'Nhịp sinh hoạt trở lại bình thường nhưng sự gần gũi giữa bạn và {parent} vẫn còn khoảng lặng.',
                },
                effects: { happiness: -2, stress: 2 },
                parentRelDelta: -4,
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_holiday_reunion',
    category: 'family_life',
    icon: 'holidayReunion',
    title: {
      en: 'Holiday Reunion & Intrusive Relatives',
      vi: 'Tết / Lễ Lớn & Câu Hỏi Kém Duyên',
    },
    minAge: 16,
    maxAge: 65,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'The annual {holiday} gathering fills your family’s living room with relatives. Within ten minutes, an outspoken uncle loudly asks about your exact salary, relationship plans, and when you will buy property.',
          vi: 'Dịp sum họp {holiday} đông kín họ hàng trong phòng khách. Chưa đầy mười phút, một người chú thẳng tính hỏi lớn giữa bàn về mức lương cụ thể, chuyện lập gia đình và kế hoạch mua nhà của bạn.',
        },
        choices: [
          {
            id: 'deflect_with_grace',
            label: {
              en: 'Offer a composed, polite non-answer and redirect the table to family stories',
              vi: 'Trả lời khéo léo, giữ phép lịch sự rồi chuyển câu chuyện sang kỷ niệm gia đình',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20, karmaHigh: 15 },
                text: {
                  en: 'Your poise draws quiet admiration from the room, and {parent} smiles with visible pride at your maturity.',
                  vi: 'Cách ứng xử điềm đạm của bạn khiến cả bàn nể phục, còn {parent} mỉm cười tự hào trước sự chững chạc của bạn.',
                },
                effects: { happiness: 5, karma: 4, stress: -3 },
                parentRelDelta: 6,
                nextNodeId: 'stage2_gifts',
              },
              {
                weight: 15,
                text: {
                  en: 'The uncle chuckles and drops the topic, though another cousin mutters a comparison nearby.',
                  vi: 'Người chú cười xòa rồi đổi chủ đề, dù một người họ hàng khác vẫn kịp nói thêm vài câu so sánh.',
                },
                effects: { stress: 2, karma: 2 },
                nextNodeId: 'stage2_gifts',
              },
            ],
          },
          {
            id: 'set_blunt_boundary',
            label: {
              en: 'State firmly that personal finances and life timelines are private matters',
              vi: 'Nói thẳng rằng thu nhập và kế hoạch cá nhân là chuyện riêng tư',
            },
            outcomes: [
              {
                weight: 60,
                text: {
                  en: 'The table falls quiet for a beat, then moves on—nobody presses intrusive questions for the rest of {holiday}.',
                  vi: 'Cả bàn lặng đi một nhịp rồi chuyển chủ đề khác; suốt dịp {holiday} không ai còn hỏi những câu thiếu tế nhị nữa.',
                },
                effects: { happiness: 3, stress: -2 },
                parentRelDelta: -2,
                nextNodeId: 'stage2_gifts',
              },
              {
                weight: 40,
                text: {
                  en: 'The older relatives take offense at your bluntness, leaving {parent} smoothing things over afterward.',
                  vi: 'Mấy bậc lớn tuổi hơi phật lòng vì câu nói quá thẳng, khiến {parent} phải đứng ra dàn hòa sau đó.',
                },
                effects: { stress: 4, happiness: -2 },
                parentRelDelta: -6,
                nextNodeId: 'stage2_gifts',
              },
            ],
          },
          {
            id: 'host_generous_table',
            label: {
              en: 'Step into the host role and pick up the holiday specialty tray ({usd:180})',
              vi: 'Chủ động đứng ra tiếp khách và biếu gia đình mâm quà đặc sản dịp lễ ({usd:180})',
            },
            costUsd: 180,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your thoughtful generosity shifts the entire mood of {holiday} from interrogation to warm appreciation.',
                  vi: 'Sự chu đáo và rộng rãi của bạn lập tức xoay chuyển bầu không khí {holiday} từ dò hỏi sang sự trân quý ấm áp.',
                },
                effects: { cash: -180, happiness: 7, karma: 6 },
                parentRelDelta: 10,
                nextNodeId: 'stage2_gifts',
              },
            ],
          },
        ],
      },
      stage2_gifts: {
        id: 'stage2_gifts',
        stageNumber: 2,
        prompt: {
          en: 'Before relatives depart, traditional {holiday} gifts and lucky envelopes are exchanged, and younger cousins gather around looking up to you.',
          vi: 'Trước khi họ hàng ra về, mọi người trao nhau quà chúc mừng và phong bao dịp {holiday}, còn các em nhỏ quây quần đầy hào hứng.',
        },
        choices: [
          {
            id: 'share_thoughtful_envelopes',
            label: {
              en: 'Prepare modest holiday gifts or lucky envelopes for elders and kids ({usd:120})',
              vi: 'Chuẩn bị quà biếu người lớn tuổi và lì xì nhỏ cho các em ({usd:120})',
            },
            costUsd: 120,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your respectful gesture wins genuine warmth across generations and leaves {parent} beaming.',
                  vi: 'Cử chỉ lễ nghĩa của bạn mang lại niềm vui trọn vẹn cho nhiều thế hệ và khiến {parent} rất hài lòng.',
                },
                effects: { cash: -120, happiness: 7, karma: 6 },
                parentRelDelta: 7,
                familyRelDelta: 5,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'help_clean_and_chat',
            label: {
              en: 'Stay back to help {parent} clear the dining table and wash up',
              vi: 'Ở lại phụ {parent} thu dọn bàn tiệc và trò chuyện cuối ngày',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'In the quiet kitchen after the guests leave, {parent} slips you a warm blessing and {usd:150} for the year ahead.',
                  vi: 'Trong căn bếp yên ắng sau khi khách về, {parent} gửi lời chúc bình an và biếu bạn {usd:150} lấy may cho năm mới.',
                },
                effects: { cash: 150, happiness: 6, karma: 4 },
                parentRelDelta: 8,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_parent_layoff',
    category: 'family_life',
    icon: 'familyCrisis',
    title: {
      en: 'Parental Layoff & Household Squeeze',
      vi: 'Biến Cố Tài Chính Gia Đình',
    },
    minAge: 14,
    maxAge: 40,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresLivingParent: true,
    requiresMiddleClassOrBelow: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: '{parent} calls a serious household meeting after their employer downsizes their department. Monthly household bills are tightening, and an immediate shortfall of {usd:1800} looms.',
          vi: '{parent} tổ chức cuộc họp gia đình nghiêm túc sau khi công ty nơi họ làm việc cắt giảm nhân sự. Chi phí sinh hoạt trong nhà đang rất căng và trước mắt thiếu hụt khoảng {usd:1800}.',
        },
        choices: [
          {
            id: 'contribute_savings',
            label: {
              en: 'Contribute {usd:1800} from your own savings to stabilize the household',
              vi: 'Góp {usd:1800} từ tiền tiết kiệm cá nhân để ổn định chi tiêu gia đình',
            },
            costUsd: 1800,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your steady support lifts an immense burden off {parent}’s shoulders and buys precious time for a calm job search.',
                  vi: 'Sự hỗ trợ kịp thời của bạn trút bỏ gánh nặng lớn cho {parent} và tạo khoảng đệm bình tĩnh tìm việc mới.',
                },
                effects: { cash: -1800, karma: 10, happiness: 5, stress: -2 },
                parentRelDelta: 15,
                nextNodeId: 'stage2_recovery',
              },
            ],
          },
          {
            id: 'cut_expenses_help_resume',
            label: {
              en: 'Trim personal spending and help {parent} reorganize resumes and budget sheets',
              vi: 'Thắt chặt chi tiêu cá nhân và cùng {parent} rà soát ngân sách, chuẩn bị hồ sơ xin việc',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20 },
                text: {
                  en: 'Together you cut unnecessary subscriptions and polish {parent}’s professional portfolio, bringing immediate order to the household.',
                  vi: 'Hai người cùng cắt gọn các khoản chi chưa cần thiết và chỉnh chu hồ sơ ứng tuyển, giúp kinh tế gia đình lập tức ổn định trở lại.',
                },
                effects: { smarts: 3, karma: 6, stress: 2 },
                parentRelDelta: 10,
                nextNodeId: 'stage2_recovery',
              },
              {
                weight: 15,
                text: {
                  en: 'Tightening the belt feels stressful for everyone, yet your willingness to stand alongside {parent} keeps morale intact.',
                  vi: 'Việc thắt lưng buộc bụng khiến cả nhà khá căng thẳng, nhưng sự đồng lòng của bạn giúp tinh thần gia đình không suy sụp.',
                },
                effects: { stress: 5, karma: 4 },
                parentRelDelta: 6,
                nextNodeId: 'stage2_recovery',
              },
            ],
          },
          {
            id: 'stay_uninvolved',
            label: {
              en: 'Keep your own finances strictly separate while things settle',
              vi: 'Giữ tách bạch tài chính cá nhân để tránh bị cuốn vào khó khăn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{parent} shoulders the squeeze quietly on their own, though a subtle distance grows between you.',
                  vi: '{parent} lặng lẽ tự xoay xở vượt qua giai đoạn khó khăn, nhưng giữa hai người hình thành một khoảng cách khó nói.',
                },
                effects: { karma: -5, happiness: -3 },
                parentRelDelta: -12,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage2_recovery: {
        id: 'stage2_recovery',
        stageNumber: 2,
        prompt: {
          en: 'Four months later, {parent} receives two offers: a steady modest role with dependable hours, or a higher-risk commission position. They ask for your perspective.',
          vi: 'Bốn tháng sau, {parent} nhận được hai lời mời: một công việc ổn định với thu nhập vừa phải, hoặc vị trí kinh doanh ăn hoa hồng rủi ro cao hơn. {parent} hỏi ý kiến bạn.',
        },
        choices: [
          {
            id: 'advise_steady_role',
            label: {
              en: 'Recommend the dependable role for long-term family stability',
              vi: 'Khuyên chọn công việc ổn định để bảo đảm sự an tâm lâu dài',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{parent} settles smoothly into the new team. Household finances recover steadily and family trust is stronger than ever.',
                  vi: '{parent} hòa nhập nhanh với môi trường mới. Kinh tế gia đình phục hồi vững chắc và sự gắn kết thêm bền chặt.',
                },
                effects: { happiness: 7, stress: -5, karma: 4 },
                parentRelDelta: 8,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'advise_commission_role',
            label: {
              en: 'Encourage the commission track if they feel energized for the upside',
              vi: 'Ủng hộ hướng thu nhập theo hiệu quả nếu {parent} tự tin vào sức bật',
            },
            outcomes: [
              {
                weight: 60,
                text: {
                  en: 'The gamble pays off! {parent} exceeds quarterly targets and thanks you with a heartfelt {usd:900} family gift.',
                  vi: 'Lựa chọn táo bạo thành công! {parent} vượt chỉ tiêu quý và gửi tặng bạn {usd:900} để cảm ơn sự tin tưởng.',
                },
                effects: { cash: 900, happiness: 8 },
                parentRelDelta: 10,
                tone: 'milestone',
              },
              {
                weight: 40,
                text: {
                  en: 'Early months prove uneven, forcing another careful budget reset before earnings stabilize.',
                  vi: 'Những tháng đầu khá bấp bênh, khiến gia đình phải tiếp tục chi tiêu dè sẻn trước khi thu nhập ổn định.',
                },
                effects: { stress: 4, happiness: -2 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_relative_bailout',
    category: 'family_life',
    icon: 'familyCrisis',
    title: {
      en: 'Relative’s Urgent Emergency Bailout',
      vi: 'Người Thân Gặp Rắc Rối Vay Tiền Gấp',
    },
    minAge: 20,
    maxAge: 68,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresLivingFamilyOrSibling: true,
    requiresMiddleClassOrBelow: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A close relative arrives at your door late in the evening after a failed business venture left them facing overdue supplier debts. They ask urgently to borrow {usd:4500}, promising to repay within two years.',
          vi: 'Một người thân trong gia đình tìm đến bạn vào tối muộn sau khi việc làm ăn thua lỗ khiến họ bị nhà cung cấp đòi nợ gấp. Họ tha thiết xin vay {usd:4500} và hứa hoàn trả trong hai năm.',
        },
        choices: [
          {
            id: 'lend_full_with_terms',
            label: {
              en: 'Lend the full {usd:4500} with a clear written repayment timeline',
              vi: 'Cho vay đủ {usd:4500} kèm giấy hẹn hoàn trả rõ ràng',
            },
            costUsd: 4500,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You wire the funds and sign a straightforward schedule together. Your relative leaves deeply relieved.',
                  vi: 'Bạn chuyển khoản hỗ trợ và cùng ký giấy xác nhận lộ trình trả nợ rõ ràng. Người thân ra về trong sự nhẹ nhõm.',
                },
                effects: { cash: -4500, karma: 8 },
                parentRelDelta: 5,
                scheduleArc: {
                  arcEventId: 'arc_relative_bailout_payback',
                  delayMinYears: 2,
                  delayMaxYears: 3,
                },
                nextNodeId: 'stage2_follow',
              },
            ],
          },
          {
            id: 'offer_smaller_gift',
            label: {
              en: 'Give {usd:1000} you can afford to lose with zero repayment expectation',
              vi: 'Hỗ trợ thẳng {usd:1000} trong khả năng và không tính chuyện vay nợ',
            },
            costUsd: 1000,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Setting a clean limit protects both your savings and long-term family harmony.',
                  vi: 'Việc đặt giới hạn rõ ràng giúp bảo vệ cả tiền tiết kiệm lẫn tình cảm gia đình lâu dài.',
                },
                effects: { cash: -1000, karma: 6, stress: -2 },
                parentRelDelta: 3,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_loan_firmly',
            label: {
              en: 'Decline politely and help them review formal bank restructuring options',
              vi: 'Từ chối khéo và chỉ giúp họ cách làm việc giãn nợ với ngân hàng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your relative feels stung by the refusal, though your own financial foundation remains completely intact.',
                  vi: 'Người thân hơi chạnh lòng trước lời từ chối, nhưng nền tảng tài chính của bạn được bảo toàn trọn vẹn.',
                },
                effects: { karma: -1, stress: 2 },
                parentRelDelta: -5,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_follow: {
        id: 'stage2_follow',
        stageNumber: 2,
        prompt: {
          en: 'Six months later, you notice the relative posting photos from an upscale weekend resort while no first installment has been mentioned.',
          vi: 'Sáu tháng sau, bạn tình cờ thấy người thân ấy đăng ảnh nghỉ dưỡng cuối tuần khá sang trọng trong khi vẫn chưa đả động gì đến kỳ trả nợ đầu tiên.',
        },
        choices: [
          {
            id: 'send_polite_reminder',
            label: {
              en: 'Send a calm, factual message referencing your agreed schedule',
              vi: 'Gửi tin nhắn điềm tĩnh nhắc lại đúng lịch hoàn trả đã thỏa thuận',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They respond quickly explaining the trip was work-sponsored and reaffirm their repayment commitment.',
                  vi: 'Họ nhanh chóng phản hồi giải thích chuyến đi do đối tác tài trợ và xác nhận vẫn giữ đúng cam kết trả nợ.',
                },
                effects: { stress: -2, karma: 2 },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'wait_until_due_date',
            label: {
              en: 'Wait patiently until the agreed two-year mark before raising the topic',
              vi: 'Kiên nhẫn chờ đến đúng thời hạn hai năm rồi mới trao đổi thẳng thắn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You preserve calm family dinners for now and decide to judge by their actions when the due date arrives.',
                  vi: 'Bạn giữ hòa khí trong các buổi họp mặt gia đình và chờ xem thiện chí thực sự của họ khi đến hạn.',
                },
                effects: { karma: 3, stress: 2 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_aging_parent_health',
    category: 'family_life',
    icon: 'familyCrisis',
    title: {
      en: 'Aging Parent’s Health Crisis',
      vi: 'Cha Mẹ Tuổi Cao Lâm Bệnh',
    },
    minAge: 28,
    maxAge: 75,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiresAgingParentMinAge: 60,
    requiresMiddleClassOrBelow: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A late-night call from the municipal hospital informs you that {parent} collapsed from a sudden cardiovascular episode and requires an immediate specialist procedure.',
          vi: 'Cuộc gọi lúc đêm muộn từ bệnh viện báo tin {parent} vừa ngất do biến cố tim mạch đột ngột và cần tiến hành can thiệp chuyên khoa ngay.',
        },
        choices: [
          {
            id: 'fund_top_specialist',
            label: {
              en: 'Authorize the top specialist surgical unit and private recovery suite ({usd:6500})',
              vi: 'Đăng ký kíp chuyên gia đầu ngành cùng phòng hồi sức chuyên biệt ({usd:6500})',
            },
            costUsd: 6500,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The specialist team operates smoothly before dawn. Doctors report strong vital signs and an encouraging recovery outlook.',
                  vi: 'Ê-kíp chuyên khoa tiến hành can thiệp thành công trước bình minh. Bác sĩ thông báo chỉ số sinh tồn ổn định và tiên lượng hồi phục rất tốt.',
                },
                effects: { cash: -6500, karma: 10, stress: -4, happiness: 5 },
                parentRelDelta: 15,
                nextNodeId: 'stage2_recovery_care',
              },
            ],
          },
          {
            id: 'coordinate_public_care',
            label: {
              en: 'Use standard hospital insurance ({usd:1800}) and stay by their bedside overnight',
              vi: 'Điều trị theo tuyến bảo hiểm bệnh viện ({usd:1800}) và túc trực chăm sóc suốt đêm',
            },
            costUsd: 1800,
            outcomes: [
              {
                weight: 80,
                text: {
                  en: 'The public cardiology ward handles the procedure competently. Waking up to see you beside the bed brings tears of relief to {parent}.',
                  vi: 'Khoa tim mạch xử lý ca can thiệp an toàn. Tỉnh dậy thấy bạn túc trực bên giường, {parent} vô cùng xúc động và yên lòng.',
                },
                effects: { cash: -1800, health: -2, karma: 8, stress: 3 },
                parentRelDelta: 12,
                nextNodeId: 'stage2_recovery_care',
              },
              {
                weight: 20,
                text: {
                  en: 'Waiting room delays stretch your nerves thin, yet {parent} pulls through the critical window safely.',
                  vi: 'Thời gian chờ đợi ở hành lang bệnh viện khiến bạn vô cùng căng thẳng, nhưng {parent} đã vượt qua giai đoạn nguy kịch.',
                },
                effects: { cash: -1800, stress: 7, health: -3 },
                parentRelDelta: 8,
                nextNodeId: 'stage2_recovery_care',
              },
            ],
          },
          {
            id: 'coordinate_remotely',
            label: {
              en: 'Arrange basic coverage ({usd:900}) and ask relatives to monitor shifts',
              vi: 'Lo thủ tục cơ bản ({usd:900}) và nhờ họ hàng thay phiên túc trực',
            },
            costUsd: 900,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{parent} stabilizes safely, though they quietly notice your absence during the hardest nights.',
                  vi: '{parent} dần qua cơn nguy hiểm nhưng lặng lẽ chạnh lòng khi không thấy bạn trong những đêm mệt mỏi nhất.',
                },
                effects: { cash: -900, karma: -4, stress: 2 },
                parentRelDelta: -10,
                nextNodeId: 'stage2_recovery_care',
              },
            ],
          },
        ],
      },
      stage2_recovery_care: {
        id: 'stage2_recovery_care',
        stageNumber: 2,
        prompt: {
          en: 'Upon discharge, the physician recommends six months of supervised physiotherapy and daily medication monitoring for {parent}.',
          vi: 'Khi xuất viện, bác sĩ khuyến nghị {parent} cần sáu tháng tập phục hồi chức năng và theo dõi thuốc đều đặn mỗi ngày.',
        },
        choices: [
          {
            id: 'hire_home_nurse',
            label: {
              en: 'Hire a licensed visiting home-care nurse ({usd:2400})',
              vi: 'Thuê điều dưỡng chuyên môn đến chăm sóc tại nhà ({usd:2400})',
            },
            costUsd: 2400,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Professional home care ensures every exercise and prescription stays on track without exhausting your household.',
                  vi: 'Sự chăm sóc bài bản tại nhà giúp lịch uống thuốc và tập luyện đạt hiệu quả cao mà bạn vẫn giữ được nhịp sống ổn định.',
                },
                effects: { cash: -2400, karma: 6, stress: -4 },
                parentRelDelta: 10,
                nextNodeId: 'stage3_reflection',
              },
            ],
          },
          {
            id: 'personally_manage_rehab',
            label: {
              en: 'Adjust your schedule to drive {parent} to rehab sessions yourself',
              vi: 'Tự sắp xếp công việc để trực tiếp đưa đón {parent} đi tập phục hồi',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Early morning drives are tiring, yet the quiet conversations on the way home become cherished memories.',
                  vi: 'Những buổi sáng đưa đón khá vất vả, nhưng các cuộc trò chuyện ấm áp dọc đường trở thành kỷ niệm không thể quên.',
                },
                effects: { health: -2, happiness: 6, karma: 9 },
                parentRelDelta: 14,
                nextNodeId: 'stage3_reflection',
              },
            ],
          },
        ],
      },
      stage3_reflection: {
        id: 'stage3_reflection',
        stageNumber: 3,
        prompt: {
          en: 'At the six-month checkup, the cardiologist clears {parent} for normal daily walks. Outside the clinic, {parent} takes your hand gratefully.',
          vi: 'Trong buổi tái khám sau sáu tháng, bác sĩ xác nhận {parent} đã hồi phục tốt và có thể đi dạo hằng ngày. Ra khỏi phòng khám, {parent} nắm tay bạn đầy biết ơn.',
        },
        choices: [
          {
            id: 'celebrate_quiet_meal',
            label: {
              en: 'Share a quiet celebratory meal and schedule regular annual checkups',
              vi: 'Cùng ăn một bữa ấm cúng và đặt lịch khám sức khỏe định kỳ hằng năm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The scare reshapes your priorities for the better, deepening family gratitude across the years ahead.',
                  vi: 'Biến cố sức khỏe khiến cả nhà thêm trân trọng từng năm tháng bên nhau và gắn bó sâu sắc hơn.',
                },
                effects: { happiness: 9, karma: 5, stress: -6 },
                parentRelDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== MARRIAGE, PARTNERS & IN-LAWS — 4 TREES ====================
  {
    id: 'family_inlaws_move_in',
    category: 'family_life',
    icon: 'familyDinner',
    title: {
      en: 'In-Laws Requesting to Move In',
      vi: 'Bố Mẹ Hai Bên Muốn Chuyển Đến Sống Chung',
    },
    minAge: 22,
    maxAge: 65,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresPartnerOrSpouse: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: '{partner} shares that their parents are downsizing and hope to move into your home for a full year to save costs and stay close. Your home space is already fairly cozy.',
          vi: '{partner} trao đổi rằng bố mẹ bên ấy đang muốn thu gọn chỗ ở và chuyển sang sống chung với hai bạn trong một năm để tiết kiệm chi phí và gần gũi con cháu, dù không gian nhà hiện tại khá vừa vặn.',
        },
        choices: [
          {
            id: 'welcome_with_ground_rules',
            label: {
              en: 'Welcome them warmly after agreeing on clear privacy and household routines',
              vi: 'Đón tiếp chu đáo sau khi thống nhất nhẹ nhàng về không gian riêng và nếp sinh hoạt',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 75,
                modifiers: { karmaHigh: 20 },
                text: {
                  en: 'Clear communication prevents friction; home-cooked dinners and mutual help make the arrangement surprisingly pleasant.',
                  vi: 'Sự trao đổi rõ ràng từ đầu giúp tránh va chạm; những bữa cơm ấm cúng và sự san sẻ việc nhà khiến cuộc sống chung rất dễ chịu.',
                },
                effects: { happiness: 5, karma: 6, cash: 600 },
                partnerRelDelta: 10,
                nextNodeId: 'stage2_living',
              },
              {
                weight: 25,
                text: {
                  en: 'Differing daily habits spark small kitchen misunderstandings, testing everyone’s patience.',
                  vi: 'Thói quen sinh hoạt khác biệt thỉnh thoảng gây chút bất đồng nhỏ trong bếp, đòi hỏi sự kiên nhẫn của cả hai bên.',
                },
                effects: { stress: 6, happiness: -2 },
                partnerRelDelta: 4,
                nextNodeId: 'stage2_living',
              },
            ],
          },
          {
            id: 'subsidize_nearby_flat',
            label: {
              en: 'Offer {usd:3000} toward a modest rental apartment ten minutes away instead',
              vi: 'Đề xuất hỗ trợ {usd:3000} thuê một căn hộ nhỏ cách nhà mười phút đi bộ',
            },
            costUsd: 3000,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Close enough for Sunday dinners yet far enough for daily independence—{partner} praises your thoughtful solution.',
                  vi: 'Đủ gần để sum họp mỗi cuối tuần nhưng vẫn giữ sự tự do sinh hoạt hằng ngày—{partner} rất trân trọng giải pháp tinh tế này.',
                },
                effects: { cash: -3000, happiness: 7, karma: 7, stress: -4 },
                partnerRelDelta: 12,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'refuse_firmly',
            label: {
              en: 'Decline outright to preserve your couple’s privacy',
              vi: 'Từ chối dứt khoát để bảo vệ sự riêng tư của hai vợ chồng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your home stays quiet, though {partner} feels caught awkwardly between you and their parents.',
                  vi: 'Ngôi nhà giữ được sự yên tĩnh, nhưng {partner} cảm thấy khó xử giữa bạn và gia đình bên ấy.',
                },
                effects: { stress: 4, happiness: -3 },
                partnerRelDelta: -10,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage2_living: {
        id: 'stage2_living',
        stageNumber: 2,
        prompt: {
          en: 'Halfway through the year, {partner}’s parents insist on covering utility bills and ask if you mind them hosting extended relatives for a weekend.',
          vi: 'Sau nửa năm sống chung, bố mẹ của {partner} ngỏ ý phụ đóng tiền điện nước và hỏi có tiện mời thêm vài người họ hàng sang chơi cuối tuần không.',
        },
        choices: [
          {
            id: 'host_graciously',
            label: {
              en: 'Welcome the weekend gathering and thank them for their generosity',
              vi: 'Vui vẻ đồng ý đón khách cuối tuần và trân trọng sự đóng góp của ông bà',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The weekend dinner cements deep mutual respect between both sides of the family.',
                  vi: 'Bữa tiệc cuối tuần gắn kết sâu sắc tình cảm và sự tôn trọng giữa hai bên gia đình.',
                },
                effects: { happiness: 6, karma: 5, stress: -3 },
                partnerRelDelta: 8,
                familyRelDelta: 6,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'suggest_restaurant_dinner',
            label: {
              en: 'Suggest meeting at a neighborhood restaurant ({usd:220}) to save housework',
              vi: 'Gợi ý đặt bàn tại nhà hàng gần nhà ({usd:220}) để mọi người đỡ vất vả dọn dẹp',
            },
            costUsd: 220,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Everyone enjoys a relaxed evening without kitchen fatigue.',
                  vi: 'Cả nhà có một buổi tối thư thái, vui vẻ mà không ai phải mệt nhoài dọn bếp.',
                },
                effects: { cash: -220, happiness: 6, stress: -4 },
                partnerRelDelta: 7,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_joint_financial_fork',
    category: 'family_life',
    icon: 'familyParenting',
    title: {
      en: 'Major Joint Financial Fork',
      vi: 'Ngã Rẽ Tài Chính Vợ Chồng',
    },
    minAge: 22,
    maxAge: 65,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresPartnerOrSpouse: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'You and {partner} sit down to review household savings. You have enough room to either deploy {usd:8000} into a disciplined long-term investment reserve, upgrade your daily lifestyle, or back {partner}’s small side venture.',
          vi: 'Bạn và {partner} ngồi lại tổng kết kế hoạch tài chính chung. Hai người có thể dành {usd:8000} cho quỹ đầu tư dài hạn an toàn, nâng cấp tiện nghi sinh hoạt, hoặc góp vốn cho dự án kinh doanh nhỏ của {partner}.',
        },
        choices: [
          {
            id: 'back_partner_venture',
            label: {
              en: 'Back {partner}’s small business venture with a milestone plan ({usd:8000})',
              vi: 'Ủng hộ vốn ({usd:8000}) cho dự án riêng của {partner} kèm mốc kiểm soát rõ ràng',
            },
            costUsd: 8000,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 20 },
                text: {
                  en: 'The venture finds loyal local customers in {city} quickly, returning {usd:13500} in net proceeds over the year.',
                  vi: 'Dự án nhanh chóng có lượng khách hàng ổn định tại {city}, mang về {usd:13500} lợi nhuận ròng trong năm.',
                },
                effects: { cash: 5500, happiness: 9, smarts: 2 },
                partnerRelDelta: 12,
                nextNodeId: 'stage2_review',
              },
              {
                weight: 35,
                text: {
                  en: 'Operating costs run higher than projected, returning only {usd:4200}—yet your calm teamwork avoids blame.',
                  vi: 'Chi phí vận hành cao hơn dự tính nên chỉ thu hồi {usd:4200}, nhưng cách hai bạn cùng rút kinh nghiệm giúp tình cảm không rạn nứt.',
                },
                effects: { cash: -3800, stress: 5, smarts: 2 },
                partnerRelDelta: 4,
                nextNodeId: 'stage2_review',
              },
            ],
          },
          {
            id: 'balanced_index_reserve',
            label: {
              en: 'Place {usd:5000} into conservative index savings and set aside {usd:1000} for a family treat',
              vi: 'Dành {usd:5000} cho quỹ tích lũy an toàn và trích {usd:1000} chăm lo đời sống gia đình',
            },
            costUsd: 6000,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The balanced compromise satisfies both prudence and enjoyment, yielding a calm {usd:850} annual return.',
                  vi: 'Phương án dung hòa làm hài lòng cả tính an toàn lẫn niềm vui sống, mang lại thêm {usd:850} tiền lãi ổn định.',
                },
                effects: { cash: -150, happiness: 6, stress: -4 },
                partnerRelDelta: 8,
                nextNodeId: 'stage2_review',
              },
            ],
          },
          {
            id: 'hold_cash_strictly',
            label: {
              en: 'Keep every dollar strictly in emergency cash without changes',
              vi: 'Giữ nguyên toàn bộ tiền mặt dự phòng, chưa đầu tư hay chi tiêu thêm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your emergency cushion stays safe, though {partner} wishes you were slightly more open to shared ambitions.',
                  vi: 'Quỹ dự phòng hoàn toàn an toàn, nhưng {partner} mong bạn cởi mở hơn với các kế hoạch phát triển chung.',
                },
                effects: { stress: -2, happiness: -1 },
                partnerRelDelta: -4,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_review: {
        id: 'stage2_review',
        stageNumber: 2,
        prompt: {
          en: 'At year-end, {partner} suggests instituting a transparent quarterly budget check-in so both of you always stay aligned on big purchases.',
          vi: 'Cuối năm, {partner} đề nghị duy trì buổi rà soát tài chính minh bạch mỗi quý để hai người luôn đồng thuận trước các quyết định lớn.',
        },
        choices: [
          {
            id: 'adopt_quarterly_budget',
            label: {
              en: 'Adopt the quarterly household finance check-in together',
              vi: 'Thống nhất duy trì buổi tổng kết tài chính gia đình định kỳ hằng quý',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Shared financial clarity eliminates money anxiety and strengthens your partnership for years to come.',
                  vi: 'Sự minh bạch tài chính giúp xóa bỏ lo âu về tiền bạc và làm mối quan hệ ngày càng bền vững.',
                },
                effects: { happiness: 6, stress: -5, smarts: 2 },
                partnerRelDelta: 8,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_vacation_mishap',
    category: 'family_life',
    icon: 'holidayReunion',
    title: {
      en: 'Family Vacation Gone Wrong',
      vi: 'Chuyến Du Lịch Gia Đình Gặp Sự Cố',
    },
    minAge: 20,
    maxAge: 72,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresPartnerOrSpouse: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'On day one of a long-planned getaway with {partner}, a coastal storm cancels your ferry and the hotel informs you the booking agency failed to confirm your room.',
          vi: 'Ngay ngày đầu tiên trong chuyến du lịch đã lên kế hoạch từ lâu cùng {partner}, bão biển làm hủy chuyến phà còn khách sạn báo đơn vị đặt phòng chưa xác nhận giữ chỗ.',
        },
        choices: [
          {
            id: 'upgrade_local_inn',
            label: {
              en: 'Keep smiling, book a warm boutique inn nearby ({usd:650}), and improvise a cozy food tour',
              vi: 'Giữ tâm trạng vui vẻ, đặt một khách sạn nhỏ ấm cúng gần đó ({usd:650}) và chuyển sang khám phá ẩm thực địa phương',
            },
            costUsd: 650,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your steady humor rescues the trip instantly. Rain outside makes the local seafood stew and harbor views feel unforgettable.',
                  vi: 'Sự bình tĩnh và hài hước của bạn lập tức cứu vãn chuyến đi. Cơn mưa bên ngoài càng làm bữa ăn địa phương và khung cảnh trở nên đáng nhớ.',
                },
                effects: { cash: -650, happiness: 8, stress: -4 },
                partnerRelDelta: 10,
                familyRelDelta: 5,
                nextNodeId: 'stage2_agency',
              },
            ],
          },
          {
            id: 'negotiate_compensation',
            label: {
              en: 'Document every receipt calmly and press the booking agency for an immediate rebooking',
              vi: 'Lưu giữ đầy đủ chứng từ và yêu cầu đơn vị đặt phòng bố trí chỗ ở thay thế ngay lập tức',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Your calm persistence secures an upgraded suite at zero extra cost plus a {usd:300} travel voucher.',
                  vi: 'Sự kiên trì điềm đạm của bạn giúp nhận được phòng nâng hạng miễn phí kèm khoản hoàn bù {usd:300}.',
                },
                effects: { cash: 300, happiness: 6, smarts: 2 },
                partnerRelDelta: 8,
                nextNodeId: 'stage2_agency',
              },
              {
                weight: 20,
                text: {
                  en: 'Hours on hold leave everyone tired, though a basic standard room is finally arranged by nightfall.',
                  vi: 'Hàng giờ chờ tổng đài khiến cả nhà khá mệt, nhưng cuối cùng vẫn có phòng tiêu chuẩn trước khi trời tối.',
                },
                effects: { stress: 5, happiness: -2 },
                nextNodeId: 'stage2_agency',
              },
            ],
          },
          {
            id: 'vent_in_lobby',
            label: {
              en: 'Lose patience in the lobby and debate who chose the agency',
              vi: 'Mất kiên nhẫn ngay tại sảnh và tranh cãi xem ai là người đặt dịch vụ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The blame game dampens the entire weekend far more than the weather ever could.',
                  vi: 'Những lời trách móc làm mất vui cả kỳ nghỉ còn nặng nề hơn cả cơn mưa bão ngoài trời.',
                },
                effects: { happiness: -6, stress: 7 },
                partnerRelDelta: -10,
                familyRelDelta: -5,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage2_agency: {
        id: 'stage2_agency',
        stageNumber: 2,
        prompt: {
          en: 'The skies clear completely on your final morning. You have half a day left before heading back to {city}.',
          vi: 'Sáng cuối cùng trời quang mây tạnh hoàn toàn. Cả nhà còn nửa ngày trước khi quay lại {city}.',
        },
        choices: [
          {
            id: 'enjoy_sunrise_walk',
            label: {
              en: 'Take a relaxed sunrise walk and capture a family portrait',
              vi: 'Cùng nhau dạo biển đón bình minh và chụp tấm ảnh kỷ niệm gia đình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You return home refreshed, laughing about how well your household handles unexpected detours.',
                  vi: 'Bạn trở về nhà tràn đầy năng lượng và thêm trân quý sự ăn ý của gia đình mỗi khi gặp tình huống bất ngờ.',
                },
                effects: { happiness: 7, health: 3, stress: -5 },
                partnerRelDelta: 6,
                familyRelDelta: 4,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_spouse_hidden_debt',
    category: 'family_life',
    icon: 'familyCrisis',
    title: {
      en: 'Partner’s Undisclosed Pre-Marriage Debt',
      vi: 'Phát Hiện Khoản Nợ Ẩn Của Bạn Đời',
    },
    minAge: 22,
    maxAge: 65,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiresPartnerOrSpouse: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'While sorting mail for an insurance renewal, you open a final notice addressed to {partner} revealing an undisclosed {usd:9500} debt from before your relationship began.',
          vi: 'Trong lúc sắp xếp giấy tờ gia hạn bảo hiểm, bạn phát hiện thông báo nhắc nợ cuối cùng gửi cho {partner} với khoản nợ cũ {usd:9500} chưa từng được chia sẻ trước khi hai người đến với nhau.',
        },
        choices: [
          {
            id: 'talk_openly_tonight',
            label: {
              en: 'Sit down calmly tonight and ask for complete financial transparency',
              vi: 'Ngồi lại trao đổi thẳng thắn vào tối nay và yêu cầu minh bạch toàn bộ giấy tờ',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{partner} apologizes sincerely, explaining they felt ashamed of an old family medical loan and were trying to pay it off quietly.',
                  vi: '{partner} chân thành xin lỗi, giải thích rằng đó là khoản vay chữa bệnh cũ cho gia đình và họ ngại làm bạn lo nên định tự trả âm thầm.',
                },
                effects: { stress: 4 },
                nextNodeId: 'stage2_plan',
              },
            ],
          },
          {
            id: 'confront_angrily',
            label: {
              en: 'Confront {partner} immediately over the breach of trust',
              vi: 'Chất vấn gay gắt {partner} vì đã che giấu sự thật quan trọng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A painful late-night argument erupts. Though {partner} reveals every statement, trust hangs by a thin thread.',
                  vi: 'Cuộc tranh cãi nặng nề kéo dài suốt đêm. Dù {partner} đã đưa ra toàn bộ sao kê, niềm tin giữa hai người bị tổn thương nghiêm trọng.',
                },
                effects: { happiness: -7, stress: 9 },
                partnerRelDelta: -14,
                nextNodeId: 'stage2_plan',
              },
            ],
          },
        ],
      },
      stage2_plan: {
        id: 'stage2_plan',
        stageNumber: 2,
        prompt: {
          en: 'The statements sit on the table in full view. You must decide how your household will address the {usd:9500} obligation and rebuild honesty.',
          vi: 'Toàn bộ bảng kê công nợ đã đặt rõ trước mặt. Bạn cần quyết định cách xử lý khoản nợ {usd:9500} này và hướng đi tiếp theo của mối quan hệ.',
        },
        choices: [
          {
            id: 'clear_debt_together',
            label: {
              en: 'Pay off the {usd:9500} balance cleanly together and institute full joint transparency',
              vi: 'Cùng tất toán dứt điểm {usd:9500} và cam kết minh bạch tài chính hoàn toàn từ nay về sau',
            },
            costUsd: 9500,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Clearing the balance eliminates compounding interest immediately. {partner} is deeply moved by your steadfast grace.',
                  vi: 'Việc tất toán ngay giúp cắt đứt lãi phạt và áp lực đòi nợ. {partner} vô cùng trân trọng sự bao dung vững vàng của bạn.',
                },
                effects: { cash: -9500, karma: 8, stress: -4 },
                partnerRelDelta: 12,
                nextNodeId: 'stage3_trust',
              },
            ],
          },
          {
            id: 'structured_repayment_separate',
            label: {
              en: 'Support a strict repayment plan funded from {partner}’s own budget',
              vi: 'Thống nhất lộ trình trả nợ nghiêm ngặt bằng chính thu nhập riêng của {partner}',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{partner} takes full ownership of monthly installments while sharing every receipt openly with you.',
                  vi: '{partner} nhận hoàn toàn trách nhiệm trả góp hằng tháng và chủ động công khai biên lai định kỳ với bạn.',
                },
                effects: { smarts: 2, stress: -2 },
                partnerRelDelta: 4,
                nextNodeId: 'stage3_trust',
              },
            ],
          },
          {
            id: 'end_relationship_over_secrecy',
            label: {
              en: 'Conclude that financial secrecy is a line you cannot cross and separate',
              vi: 'Nhận thấy sự thiếu trung thực tài chính là giới hạn không thể bỏ qua và quyết định chia tay',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You separate calmly and legally protect your savings. Healing takes time, yet your personal boundaries remain unbroken.',
                  vi: 'Bạn chọn chia tay văn minh và bảo vệ trọn vẹn tài chính cá nhân. Dù cần thời gian nguôi ngoai, nguyên tắc sống của bạn được giữ vững.',
                },
                effects: { happiness: -8, stress: -3 },
                riskPartnerBreakupChance: 1,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage3_trust: {
        id: 'stage3_trust',
        stageNumber: 3,
        prompt: {
          en: 'A year later, the debt ledger is under complete control and every financial conversation between you and {partner} is open.',
          vi: 'Một năm sau, khoản nợ đã được kiểm soát hoàn toàn và mọi trao đổi tài chính giữa bạn với {partner} đều minh bạch.',
        },
        choices: [
          {
            id: 'turn_new_page',
            label: {
              en: 'Close the chapter and move forward with renewed trust',
              vi: 'Khép lại chuyện cũ và cùng nhau bước tiếp với niềm tin mới',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Surviving a difficult truth honestly leaves your relationship steadier and more transparent than before.',
                  vi: 'Cùng nhau vượt qua thử thách một cách thẳng thắn khiến mối quan hệ trưởng thành và gắn kết hơn trước.',
                },
                effects: { happiness: 7, karma: 4, stress: -5 },
                partnerRelDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== PARENTING & MULTI-GENERATIONAL LEGACY — 4 TREES ====================
  {
    id: 'family_parent_teacher_conf',
    category: 'family_life',
    icon: 'parentingMilestone',
    title: {
      en: 'Emergency Parent-Teacher Conference',
      vi: 'Họp Phụ Huynh Khẩn Cấp',
    },
    minAge: 24,
    maxAge: 65,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresChildAgeRange: [6, 17],
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'The homeroom teacher for {child} calls you in for an unscheduled afternoon meeting: {child}’s midterm marks slipped sharply after an argument with classmates during recess.',
          vi: 'Giáo viên chủ nhiệm của {child} mời bạn lên trường họp đột xuất buổi chiều: điểm giữa kỳ của {child} giảm sút rõ rệt sau một xích mích với nhóm bạn trong giờ ra chơi.',
        },
        choices: [
          {
            id: 'listen_before_judging',
            label: {
              en: 'Listen calmly to both the teacher and {child}’s side before deciding next steps',
              vi: 'Lắng nghe trọn vẹn cả phía giáo viên lẫn tâm sự của {child} trước khi đưa ra hướng xử lý',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{child} opens up that they felt overwhelmed by math drills and teased by a classmate. Hearing them out immediately lowers their guard.',
                  vi: '{child} mở lòng kể rằng con bị áp lực môn Toán và bị bạn trêu chọc. Sự lắng nghe bình tĩnh giúp con cởi bỏ ngay tâm lý phòng vệ.',
                },
                effects: { karma: 5, happiness: 3 },
                childRelDelta: 10,
                nextNodeId: 'stage2_support',
              },
            ],
          },
          {
            id: 'enforce_strict_discipline',
            label: {
              en: 'Impose a strict evening study schedule and confiscate gadgets immediately',
              vi: 'Áp đặt lịch học nghiêm khắc mỗi tối và tạm thu toàn bộ thiết bị giải trí',
            },
            outcomes: [
              {
                weight: 55,
                text: {
                  en: 'Grades stop falling right away, though {child} turns quiet and distant at the dinner table.',
                  vi: 'Điểm số ngừng tụt dốc ngay sau đó, nhưng {child} trở nên ít nói và khép kín hơn trong bữa cơm.',
                },
                effects: { stress: 3 },
                childRelDelta: -8,
                childSmartsDelta: 4,
                nextNodeId: 'stage2_support',
              },
              {
                weight: 45,
                text: {
                  en: 'Harsh pressure backfires initially, increasing tension at home until you slow down and talk.',
                  vi: 'Áp lực quá gắt ban đầu gây phản ứng ngược, làm không khí gia đình căng thẳng cho đến khi bạn dịu giọng lại.',
                },
                effects: { happiness: -4, stress: 5 },
                childRelDelta: -12,
                nextNodeId: 'stage2_support',
              },
            ],
          },
        ],
      },
      stage2_support: {
        id: 'stage2_support',
        stageNumber: 2,
        prompt: {
          en: 'The teacher outlines two ways to get {child} back on track before semester finals: hiring a gentle private tutor or dedicating thirty minutes each evening yourself.',
          vi: 'Giáo viên gợi ý hai hướng giúp {child} bắt kịp tiến độ trước thi cuối kỳ: thuê gia sư hướng dẫn nhẹ nhàng hoặc bạn tự dành ba mươi phút mỗi tối đồng hành cùng con.',
        },
        choices: [
          {
            id: 'hire_private_tutor',
            label: {
              en: 'Enroll {child} with a patient one-on-one tutor ({usd:900})',
              vi: 'Đăng ký gia sư kèm riêng tận tâm cho {child} ({usd:900})',
            },
            costUsd: 900,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Structured tutoring restores {child}’s confidence and brings their semester averages back into the top quartile.',
                  vi: 'Gia sư kèm sát giúp {child} lấy lại sự tự tin và đưa điểm cuối kỳ trở lại nhóm khá giỏi.',
                },
                effects: { cash: -900, happiness: 6, stress: -3 },
                childRelDelta: 6,
                childSmartsDelta: 10,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'coach_every_evening',
            label: {
              en: 'Sit beside {child} for thirty focused minutes every night yourself',
              vi: 'Tự dành ba mươi phút mỗi tối ngồi học và trò chuyện cùng {child}',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your steady presence heals both the school slump and the emotional rift. {child} beams when showing you their improved report card.',
                  vi: 'Sự đồng hành bền bỉ của bạn vừa cải thiện rõ rệt kết quả học tập vừa gắn kết tình cha mẹ con cái. {child} rạng rỡ khoe bảng điểm tiến bộ cuối kỳ.',
                },
                effects: { happiness: 8, karma: 6, stress: -2 },
                childRelDelta: 12,
                childSmartsDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_teen_career_dream',
    category: 'family_life',
    icon: 'parentingMilestone',
    title: {
      en: 'Teen Child’s Unconventional Career Dream',
      vi: 'Con Cái Muốn Theo Đuổi Đam Mê Nghệ Thuật / Khởi Nghiệp',
    },
    minAge: 32,
    maxAge: 70,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresChildAgeRange: [15, 18],
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: '{child} sits down with a thick portfolio of original design work and business sketches, announcing they want to pursue an unconventional creative startup path rather than a traditional corporate degree.',
          vi: '{child} mang theo tập phác thảo thiết kế cùng bản kế hoạch dự án dày cộp, bày tỏ mong muốn theo đuổi con đường sáng tạo hoặc khởi nghiệp thay vì ngành văn phòng truyền thống.',
        },
        choices: [
          {
            id: 'support_with_safety_net',
            label: {
              en: 'Back their ambition with {usd:3500} in seed equipment on condition they finish core academic credentials',
              vi: 'Hỗ trợ {usd:3500} trang thiết bị khởi đầu với điều kiện con vẫn hoàn thành nền tảng học vấn cốt lõi',
            },
            costUsd: 3500,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{child} lights up at your trust and agrees eagerly to maintain strong school marks while building their portfolio.',
                  vi: '{child} rạng rỡ trước sự tin tưởng của bạn và vui vẻ cam kết giữ vững thành tích học tập song song với việc phát triển dự án.',
                },
                effects: { cash: -3500, happiness: 7, karma: 6 },
                childRelDelta: 14,
                childSmartsDelta: 6,
                scheduleArc: {
                  arcEventId: 'arc_teen_dream_outcome',
                  delayMinYears: 3,
                  delayMaxYears: 4,
                },
                nextNodeId: 'stage2_showcase',
              },
            ],
          },
          {
            id: 'encourage_self_funded_trial',
            label: {
              en: 'Give emotional blessing and challenge them to prove demand with a self-funded pilot',
              vi: 'Ủng hộ tinh thần nhưng khuyến khích con tự chứng minh năng lực qua một dự án thử nghiệm nhỏ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{child} respects your grounded advice and begins taking weekend commissions to test their skills in the real market.',
                  vi: '{child} trân trọng lời khuyên thực tế của bạn và bắt đầu nhận các đơn hàng nhỏ cuối tuần để tự kiểm chứng thị trường.',
                },
                effects: { happiness: 4, karma: 4 },
                childRelDelta: 8,
                childSmartsDelta: 5,
                scheduleArc: {
                  arcEventId: 'arc_teen_dream_outcome',
                  delayMinYears: 3,
                  delayMaxYears: 4,
                },
                nextNodeId: 'stage2_showcase',
              },
            ],
          },
          {
            id: 'insist_traditional_degree',
            label: {
              en: 'Insist they follow a dependable traditional profession instead',
              vi: 'Kiên quyết yêu cầu con chọn một ngành nghề truyền thống ổn định hơn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{child} closes their sketchbook quietly. They comply for now, though a lingering resentment clouds home conversations.',
                  vi: '{child} lặng lẽ gấp tập phác thảo lại. Con tạm nghe lời nhưng nỗi buồn và sự xa cách đọng lại trong các cuộc trò chuyện.',
                },
                effects: { happiness: -4, stress: 4 },
                childRelDelta: -14,
                childSmartsDelta: 2,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage2_showcase: {
        id: 'stage2_showcase',
        stageNumber: 2,
        prompt: {
          en: 'Months later, {child} is invited to exhibit their early prototype at a youth innovation showcase in {city}.',
          vi: 'Vài tháng sau, {child} được mời trưng bày sản phẩm mẫu đầu tiên tại triển lãm sáng tạo trẻ ở {city}.',
        },
        choices: [
          {
            id: 'attend_front_row',
            label: {
              en: 'Attend in the front row and introduce them to helpful contacts',
              vi: 'Đến dự ở hàng ghế đầu và giới thiệu thêm vài mối quan hệ hữu ích cho con',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Watching {child} present confidently on stage fills you with quiet pride.',
                  vi: 'Nhìn {child} tự tin thuyết trình trên sân khấu mang lại cho bạn niềm tự hào khó tả.',
                },
                effects: { happiness: 8, karma: 4 },
                childRelDelta: 10,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_adult_child_downpayment',
    category: 'family_life',
    icon: 'parentingMilestone',
    title: {
      en: 'Adult Child’s Home or Startup Request',
      vi: 'Con Trưởng Thành Xin Vốn Khởi Nghiệp / Mua Nhà',
    },
    minAge: 40,
    maxAge: 85,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresChildAgeRange: [20, 60],
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Over dinner, {child} shares a serious life milestone: they have found a first apartment in {city} (or a viable small-business storefront) and ask whether you can help with a {usd:18000} downpayment.',
          vi: 'Trong bữa tối cuối tuần, {child} chia sẻ cột mốc quan trọng: con đã chọn được căn hộ đầu tiên tại {city} hoặc mặt bằng mở cửa hàng khả thi và hỏi bạn có thể hỗ trợ {usd:18000} tiền đặt cọc không.',
        },
        choices: [
          {
            id: 'gift_full_downpayment',
            label: {
              en: 'Gift the full {usd:18000} downpayment to launch their next chapter',
              vi: 'Tặng trọn {usd:18000} tiền đặt cọc để nâng bước chặng đường tự lập của con',
            },
            costUsd: 18000,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{child} signs the closing paperwork cleanly and invites you over for the very first dinner in their new space.',
                  vi: '{child} hoàn tất thủ tục bàn giao thuận lợi và mời bạn làm vị khách đầu tiên trong bữa cơm tân gia ấm cúng.',
                },
                effects: { cash: -18000, happiness: 10, karma: 9 },
                childRelDelta: 16,
                nextNodeId: 'stage2_milestone',
              },
            ],
          },
          {
            id: 'offer_matching_grant',
            label: {
              en: 'Offer a {usd:7000} matching contribution alongside their own savings',
              vi: 'Hỗ trợ đối ứng {usd:7000} song hành cùng phần tiết kiệm con tự tích lũy',
            },
            costUsd: 7000,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your balanced support helps close the gap while keeping {child}’s sense of independence intact.',
                  vi: 'Khoản hỗ trợ hợp lý giúp con rút ngắn chặng đường mà vẫn giữ trọn tinh thần tự chủ.',
                },
                effects: { cash: -7000, happiness: 7, karma: 6 },
                childRelDelta: 10,
                nextNodeId: 'stage2_milestone',
              },
            ],
          },
          {
            id: 'protect_retirement_decline',
            label: {
              en: 'Explain honestly that you must safeguard your own retirement reserves',
              vi: 'Thẳng thắn giải thích rằng bạn cần giữ an toàn cho quỹ hưu trí tuổi già',
            },
            outcomes: [
              {
                weight: 70,
                text: {
                  en: '{child} understands your prudence and decides to save one more year before closing.',
                  vi: '{child} thấu hiểu sự cẩn trọng của bạn và quyết định tích lũy thêm một năm nữa.',
                },
                effects: { karma: 2, stress: -2 },
                childRelDelta: -2,
                tone: 'neutral',
              },
              {
                weight: 30,
                text: {
                  en: '{child} hides their disappointment politely, though visits feel slightly briefer for a few months.',
                  vi: '{child} lịch sự giấu nỗi thất vọng, nhưng những lần ghé thăm có phần thưa hơn vài tháng sau đó.',
                },
                effects: { happiness: -3 },
                childRelDelta: -8,
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage2_milestone: {
        id: 'stage2_milestone',
        stageNumber: 2,
        prompt: {
          en: 'Six months later, {child} hosts a warm housewarming gathering and raises a toast thanking you for the foundation you built for the family.',
          vi: 'Sáu tháng sau, {child} tổ chức buổi tân gia ấm áp và nâng ly cảm ơn nền tảng vững chắc mà bạn đã vun đắp cho gia đình.',
        },
        choices: [
          {
            id: 'share_family_blessing',
            label: {
              en: 'Toast to their independence and offer a practical piece of life wisdom',
              vi: 'Chúc mừng sự trưởng thành của con và gửi gắm lời nhắn nhủ chân thành',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Seeing the next generation stand firmly on their own feet brings deep, enduring peace.',
                  vi: 'Nhìn thế hệ tiếp nối đứng vững trên đôi chân mình mang lại cảm giác mãn nguyện sâu sắc.',
                },
                effects: { happiness: 9, karma: 4, stress: -4 },
                childRelDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_estate_land_dispute',
    category: 'family_life',
    icon: 'familyCrisis',
    title: {
      en: 'Multi-Generational Family Estate Dispute',
      vi: 'Tranh Chấp Đất Đai & Di Sản Gia Đình',
    },
    minAge: 35,
    maxAge: 85,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiresLivingFamilyOrSibling: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'An ancestral plot of land owned by your extended family rises sharply in value after a new road opens near {city}. Relatives quickly divide into camps over whether to sell immediately or preserve the estate.',
          vi: 'Mảnh đất hương hỏa của đại gia đình đột ngột tăng giá mạnh sau khi mở tuyến đường mới gần {city}. Họ hàng nhanh chóng chia rẽ quan điểm giữa việc bán ngay chia phần hay giữ lại làm di sản chung.',
        },
        choices: [
          {
            id: 'commission_neutral_appraisal',
            label: {
              en: 'Hire an independent surveyor and legal mediator ({usd:2200}) to lay out fair shares',
              vi: 'Thuê đơn vị thẩm định độc lập và hòa giải pháp lý ({usd:2200}) để phân định công bằng',
            },
            costUsd: 2200,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20, karmaHigh: 15 },
                text: {
                  en: 'Having transparent official numbers calms the loudest voices and shifts the discussion from emotion to documented fairness.',
                  vi: 'Số liệu thẩm định minh bạch làm dịu đi những tranh cãi cảm tính và đưa cuộc họp về đúng tinh thần công bằng.',
                },
                effects: { cash: -2200, karma: 6, stress: -2 },
                nextNodeId: 'stage2_settlement',
              },
              {
                weight: 15,
                text: {
                  en: 'One stubborn relative still questions the appraisal, extending negotiations into another tense month.',
                  vi: 'Một người họ hàng cứng đầu vẫn nghi ngờ bản định giá, kéo dài cuộc thương lượng thêm một tháng căng thẳng.',
                },
                effects: { cash: -2200, stress: 5 },
                nextNodeId: 'stage2_settlement',
              },
            ],
          },
          {
            id: 'push_aggressive_claim',
            label: {
              en: 'Retain a litigator ({usd:3200}) to press for the largest legal share possible',
              vi: 'Thuê luật sư tranh tụng ({usd:3200}) để giành phần chia có lợi nhất cho mình',
            },
            costUsd: 3200,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Formal legal letters lock down your claim securely, though extended family relations grow frosty overnight.',
                  vi: 'Thủ tục pháp lý bảo vệ chặt quyền lợi của bạn, nhưng tình cảm họ hàng lập tức rạn nứt rõ rệt.',
                },
                effects: { cash: -3200, karma: -7, stress: 7 },
                parentRelDelta: -8,
                familyRelDelta: -8,
                nextNodeId: 'stage2_court_split',
              },
            ],
          },
          {
            id: 'step_back_harmony',
            label: {
              en: 'Step back from the quarrel and accept whatever fair baseline the elders approve',
              vi: 'Lùi một bước để giữ hòa khí và đồng thuận theo phân chia chung của người lớn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your humility diffuses half the tension immediately, earning enduring gratitude across the family.',
                  vi: 'Sự nhún nhường của bạn lập tức xoa dịu phân nửa căng thẳng, nhận được sự trân trọng sâu sắc của cả gia tộc.',
                },
                effects: { karma: 9, happiness: 5, stress: -4 },
                parentRelDelta: 8,
                familyRelDelta: 6,
                nextNodeId: 'stage2_settlement',
              },
            ],
          },
        ],
      },
      stage2_settlement: {
        id: 'stage2_settlement',
        stageNumber: 2,
        prompt: {
          en: 'The family reaches a formal consensus: sell half the parcel to a municipal developer while preserving the ancestral courtyard intact.',
          vi: 'Đại gia đình đạt được đồng thuận: bán một nửa diện tích cho dự án phát triển đô thị và giữ nguyên khu nhà thờ tổ ấm cúng.',
        },
        choices: [
          {
            id: 'sign_balanced_deed',
            label: {
              en: 'Sign the balanced deed and collect your clean distribution',
              vi: 'Ký văn bản phân chia minh bạch và nhận phần tài sản hợp pháp',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The closing concludes without a single lawsuit. You receive {usd:14500} in net estate proceeds while family reunions stay warm.',
                  vi: 'Thủ tục chuyển nhượng khép lại êm đẹp không kiện tụng. Bạn nhận {usd:14500} tiền chia di sản và giữ trọn hòa khí gia đình.',
                },
                effects: { cash: 14500, happiness: 8, karma: 5, stress: -5 },
                nextNodeId: 'stage3_legacy',
              },
            ],
          },
        ],
      },
      stage2_court_split: {
        id: 'stage2_court_split',
        stageNumber: 2,
        prompt: {
          en: 'After months of mediation hearings, the court issues a partitioned sale order dividing the estate strictly by legal share.',
          vi: 'Sau nhiều tháng hòa giải không thành, tòa án ra phán quyết phân chia tài sản theo đúng tỷ lệ pháp luật.',
        },
        choices: [
          {
            id: 'collect_court_payout',
            label: {
              en: 'Collect your maximized legal payout ({usd:21000})',
              vi: 'Nhận khoản tiền chia tối đa theo phán quyết ({usd:21000})',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You secure {usd:21000} from the estate sale, though several relatives stop attending annual gatherings.',
                  vi: 'Bạn nhận được {usd:21000} từ việc bán di sản, nhưng nhiều người thân không còn tới các buổi sum họp thường niên nữa.',
                },
                effects: { cash: 21000, happiness: -2, karma: -4, stress: 3 },
                nextNodeId: 'stage3_legacy',
              },
            ],
          },
        ],
      },
      stage3_legacy: {
        id: 'stage3_legacy',
        stageNumber: 3,
        prompt: {
          en: 'Experiencing an estate dispute firsthand makes you reflect on how clearly your own family documents are prepared.',
          vi: 'Trực tiếp trải qua chuyện phân chia di sản khiến bạn suy ngẫm về việc sắp xếp minh bạch hồ sơ tài sản cho thế hệ sau.',
        },
        choices: [
          {
            id: 'organize_family_records',
            label: {
              en: 'Organize your own records cleanly so the next generation never faces ambiguity',
              vi: 'Sắp xếp hồ sơ tài sản cá nhân rõ ràng để con cháu sau này luôn thuận hòa',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Clear documentation brings lasting peace of mind to you and your immediate household.',
                  vi: 'Hồ sơ rành mạch mang lại sự an tâm bền vững cho bạn và cả gia đình.',
                },
                effects: { smarts: 2, karma: 4, stress: -4 },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== DELAYED FAMILY FOLLOW-UP ARCS ====================
  {
    id: 'arc_relative_bailout_payback',
    category: 'arc_followup',
    icon: 'familyDinner',
    title: {
      en: 'Relative Loan Repayment Reckoning',
      vi: 'Đến Hạn Hoàn Trả Khoản Vay Người Thân',
    },
    minAge: 22,
    maxAge: 75,
    totalStages: 2,
    entryNodeId: 'stage1',
    isFollowUpArc: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'The two-year repayment date for the {usd:4500} emergency loan you extended to your relative has arrived. They call asking to meet you at a neighborhood tea house.',
          vi: 'Đã đến đúng hạn hai năm cho khoản vay khẩn cấp {usd:4500} mà bạn từng hỗ trợ người thân. Họ gọi điện hẹn gặp bạn tại quán trà gần nhà.',
        },
        choices: [
          {
            id: 'meet_with_open_mind',
            label: {
              en: 'Meet calmly and hear where their finances stand',
              vi: 'Đến gặp trong thái độ điềm tĩnh và lắng nghe tình hình thực tế của họ',
            },
            outcomes: [
              {
                weight: 65,
                modifiers: { karmaHigh: 20 },
                text: {
                  en: 'Their rebuilt business turned profitable! They hand you the full {usd:4500} principal plus a {usd:600} gratitude gift for trusting them when nobody else did.',
                  vi: 'Việc làm ăn của họ đã hồi phục và có lãi! Họ gửi trả đủ {usd:4500} tiền gốc kèm {usd:600} quà cảm ơn vì bạn đã tin tưởng lúc khó khăn nhất.',
                },
                effects: { cash: 5100, happiness: 9, karma: 5 },
                parentRelDelta: 8,
                nextNodeId: 'stage2_settled',
              },
              {
                weight: 35,
                text: {
                  en: 'They bring {usd:2000} in cash and apologize humbly that the remaining balance will take another stretch of steady work.',
                  vi: 'Họ mang theo {usd:2000} tiền mặt và áy náy xin khất phần còn lại thêm một thời gian để tiếp tục làm ăn trả dần.',
                },
                effects: { cash: 2000, stress: 3 },
                nextNodeId: 'stage2_partial',
              },
            ],
          },
        ],
      },
      stage2_settled: {
        id: 'stage2_settled',
        stageNumber: 2,
        prompt: {
          en: 'With the loan settled honorably, your relative asks if you would like to celebrate over a quiet family meal.',
          vi: 'Khoản nợ được thanh toán sòng phẳng và đầy tình nghĩa; người thân mời bạn cùng dùng bữa cơm thân mật.',
        },
        choices: [
          {
            id: 'accept_reunion_meal',
            label: {
              en: 'Accept warmly—honor repaid deepens family loyalty',
              vi: 'Vui vẻ nhận lời vì chữ tín trọn vẹn giúp tình thân thêm bền chặt',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your earlier generosity came back full circle, reinforcing trust across the extended family.',
                  vi: 'Sự giúp đỡ đúng lúc năm xưa đã mang lại kết quả tốt đẹp, củng cố niềm tin giữa các thành viên trong nhà.',
                },
                effects: { happiness: 6, karma: 4 },
                familyRelDelta: 6,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage2_partial: {
        id: 'stage2_partial',
        stageNumber: 2,
        prompt: {
          en: 'You still have {usd:2500} outstanding on paper. How do you settle the remainder?',
          vi: 'Trên giấy tờ vẫn còn lại {usd:2500}. Bạn sẽ xử lý phần còn lại như thế nào?',
        },
        choices: [
          {
            id: 'forgive_remainder',
            label: {
              en: 'Forgive the remainder to keep family peace permanently intact',
              vi: 'Xóa bỏ phần còn lại để giữ trọn tình cảm gia đình lâu dài',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your magnanimity moves them deeply and ends all awkwardness at family gatherings.',
                  vi: 'Sự rộng lượng của bạn khiến họ vô cùng cảm kích và xóa tan mọi ngại ngùng trong những dịp sum họp.',
                },
                effects: { karma: 9, happiness: 5, stress: -4 },
                parentRelDelta: 6,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'extend_structured_plan',
            label: {
              en: 'Keep a polite written installment plan for the remaining balance',
              vi: 'Gia hạn thêm thời gian trả góp từng phần minh bạch',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They agree respectfully and maintain steady communication without resentment.',
                  vi: 'Họ đồng ý đầy thiện chí và giữ liên lạc đều đặn mà không có bất kỳ khúc mắc nào.',
                },
                effects: { smarts: 2, karma: 2 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'arc_teen_dream_outcome',
    category: 'arc_followup',
    icon: 'parentingMilestone',
    title: {
      en: 'Your Child’s Chosen Path Bears Fruit',
      vi: 'Thành Quả Từ Con Đường Đam Mê Của Con',
    },
    minAge: 35,
    maxAge: 78,
    totalStages: 2,
    entryNodeId: 'stage1',
    isFollowUpArc: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Years after you encouraged {child} to test their unconventional creative dream, they invite you to the official launch of their independent studio in {city}.',
          vi: 'Nhiều năm sau ngày bạn ủng hộ {child} theo đuổi con đường sáng tạo riêng, con mời bạn tới dự buổi khai trương chính thức phòng thiết kế độc lập tại {city}.',
        },
        choices: [
          {
            id: 'attend_launch_proudly',
            label: {
              en: 'Attend the launch proudly and celebrate their perseverance',
              vi: 'Đến dự buổi khai trương đầy tự hào và chúc mừng sự bền bỉ của con',
            },
            outcomes: [
              {
                weight: 75,
                modifiers: { karmaHigh: 15 },
                text: {
                  en: 'Their boutique studio earns glowing local press and profitable contracts! {child} gifts you {usd:5000} as a heartfelt thank-you for believing in them early.',
                  vi: 'Phòng sáng tạo của con nhận được nhiều đánh giá tích cực cùng các hợp đồng giá trị! {child} trân trọng biếu bạn {usd:5000} để cảm ơn niềm tin bạn dành cho con từ những ngày đầu.',
                },
                effects: { cash: 5000, happiness: 12, karma: 5 },
                childRelDelta: 15,
                nextNodeId: 'stage2_pride',
              },
              {
                weight: 25,
                text: {
                  en: 'The studio starts modestly with a small loyal client base—not overnight riches, yet {child} is genuinely fulfilled and self-supporting.',
                  vi: 'Dự án khởi đầu khiêm tốn với nhóm khách hàng trung thành—chưa giàu nhanh nhưng {child} hoàn toàn tự lập và hạnh phúc với lựa chọn của mình.',
                },
                effects: { happiness: 8, karma: 4 },
                childRelDelta: 12,
                nextNodeId: 'stage2_pride',
              },
            ],
          },
        ],
      },
      stage2_pride: {
        id: 'stage2_pride',
        stageNumber: 2,
        prompt: {
          en: 'Before the ribbon-cutting photo, {child} thanks you publicly for giving them both roots and wings.',
          vi: 'Trước khoảnh khắc chụp ảnh kỷ niệm, {child} công khai cảm ơn bạn vì đã cho con cả điểm tựa lẫn sự tự do trưởng thành.',
        },
        choices: [
          {
            id: 'embrace_next_chapter',
            label: {
              en: 'Share a quiet embrace and wish them steady growth ahead',
              vi: 'Ôm con thật chặt và chúc chặng đường phía trước luôn vững vàng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'One of the proudest milestones of your life as a parent is etched permanently in family memory.',
                  vi: 'Một trong những cột mốc tự hào nhất trên hành trình làm cha mẹ được khắc ghi trọn vẹn trong ký ức gia đình.',
                },
                effects: { happiness: 9, stress: -5 },
                childRelDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== FAMILY DYNAMIC CHILDHOOD EVENTS ====================
  {
    id: 'family_divorced_custody_tension',
    category: 'family_life',
    eventTone: 'ordinary',
    icon: 'familyCrisis',
    title: {
      en: 'Holiday Custody Schedule Clash',
      vi: 'Tranh Cãi Lịch Đón Con Dịp Lễ Sau Ly Hôn',
    },
    minAge: 6,
    maxAge: 16,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresFamilyDynamic: 'divorced',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Right before {holiday}, your divorced parents argue over the phone about whose house you should spend the break at—and your custodial parent’s new partner watches tensely from the kitchen.',
          vi: 'Ngay sát dịp {holiday}, bố mẹ đã ly hôn của bạn lại tranh cãi qua điện thoại xem bạn sẽ ở nhà ai trong kỳ nghỉ—trong khi người bạn đời mới của người nuôi dưỡng đứng nhìn đầy căng thẳng từ gian bếp.',
        },
        choices: [
          {
            id: 'propose_split_holiday',
            label: {
              en: 'Calmly ask to split the break evenly between both homes',
              vi: 'Bình tĩnh đề nghị chia đều kỳ nghỉ cho cả hai bên gia đình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your maturity catches both parents off guard. They quiet down and agree to split the holiday fairly.',
                  vi: 'Sự chín chắn của bạn khiến cả bố lẫn mẹ chùng giọng xuống và đồng ý chia đều thời gian kỳ nghỉ.',
                },
                effects: { happiness: 2, smarts: 2, stress: -2, karma: 3 },
                parentRelDelta: 6,
                nextNodeId: 'stage2_visit',
              },
            ],
          },
          {
            id: 'retreat_to_room',
            label: {
              en: 'Put on headphones in your bedroom until the shouting stops',
              vi: 'Đeo tai nghe trốn vào phòng riêng cho đến khi tiếng cãi vã lắng xuống',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Music drowns out the raised voices, though the hollow ache of being caught in the middle lingers.',
                  vi: 'Tiếng nhạc át đi những lời to tiếng, nhưng cảm giác lạc lõng khi đứng giữa hai phía vẫn đọng lại.',
                },
                effects: { happiness: -5, stress: 5 },
                feedbackCue: 'disappointed',
                nextNodeId: 'stage2_visit',
              },
            ],
          },
        ],
      },
      stage2_visit: {
        id: 'stage2_visit',
        stageNumber: 2,
        prompt: {
          en: 'During the holiday dinner, your step-parent awkwardly offers to help you practice for your upcoming school project.',
          vi: 'Trong bữa cơm dịp lễ, bố/mẹ kế ngại ngùng ngỏ lời giúp bạn chuẩn bị cho bài tập lớn sắp tới ở trường.',
        },
        choices: [
          {
            id: 'give_them_chance',
            label: {
              en: 'Accept the olive branch and work together for an hour',
              vi: 'Đón nhận thiện chí và cùng họ ngồi làm bài suốt một giờ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The ice breaks noticeably—home feels a little warmer and calmer for the rest of the year.',
                  vi: 'Khoảng cách dần được thu hẹp—không khí trong nhà trở nên ấm áp và dễ thở hơn suốt cả năm.',
                },
                effects: { happiness: 5, smarts: 2, stress: -4 },
                parentRelDelta: 5,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'stay_distant',
            label: {
              en: 'Say you prefer handling your schoolwork alone',
              vi: 'Nói rằng bạn quen tự xoay xở việc học một mình rồi',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You preserve your independence, though the household remains polite and distant.',
                  vi: 'Bạn giữ được sự độc lập của riêng mình, dù bầu không khí gia đình vẫn khá xa cách.',
                },
                effects: { smarts: 2, stress: 1 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_abusive_domestic_storm',
    category: 'family_life',
    eventTone: 'danger',
    icon: 'familyCrisis',
    title: {
      en: 'Walking on Eggshells at Home',
      vi: 'Sống Trong Lo Âu Giữa Cơn Giận Gia Đình',
    },
    minAge: 6,
    maxAge: 17,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresFamilyDynamic: 'abusive',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A single dropped glass in the kitchen sets off a furious tirade from {parent}. Doors slam across the apartment as harsh criticism rains down on everything you do.',
          vi: 'Chỉ một chiếc cốc vô tình trượt tay rơi vỡ trong bếp đã châm ngòi cho cơn thịnh nộ dữ dội từ {parent}. Cánh cửa đóng sầm rung chuyển căn nhà kèm hàng loạt lời mắng nhiếc cay nghiệt.',
        },
        choices: [
          {
            id: 'stay_quiet_wait_out',
            label: {
              en: 'Clean up the shards silently and stay out of sight until tempers cool',
              vi: 'Lặng lẽ dọn sạch mảnh vỡ và tránh mặt cho tới khi cơn giận lắng xuống',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You avoid escalating the confrontation, though your chest stays tight well into the night.',
                  vi: 'Bạn tránh được xung đột leo thang, nhưng nỗi lo âu vẫn đè nặng lồng ngực suốt cả đêm.',
                },
                effects: { happiness: -6, stress: 7 },
                feedbackCue: 'disappointed',
                nextNodeId: 'stage2_shelter',
              },
            ],
          },
          {
            id: 'confide_counselor',
            label: {
              en: 'Step outside to a neighbor or school counselor and ask for support',
              vi: 'Tìm đến hàng xóm tin cậy hoặc giáo viên tư vấn để nhờ hỗ trợ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A compassionate adult listens without judgment, checks in on your safety, and connects you with free youth support resources.',
                  vi: 'Một người lớn tận tâm lắng nghe không phán xét, đảm bảo an toàn cho bạn và kết nối các kênh hỗ trợ tâm lý thanh thiếu niên.',
                },
                effects: { happiness: 3, stress: -4, karma: 2 },
                nextNodeId: 'stage2_shelter',
              },
            ],
          },
        ],
      },
      stage2_shelter: {
        id: 'stage2_shelter',
        stageNumber: 2,
        prompt: {
          en: 'Over the weekend, you find a quiet refuge at the public library in {city} where nobody raises their voice.',
          vi: 'Cuối tuần, bạn tìm thấy góc trú ẩn yên bình tại thư viện công cộng ở {city} nơi chẳng có tiếng quát mắng nào.',
        },
        choices: [
          {
            id: 'plan_independence_18',
            label: {
              en: 'Study fiercely and map out your plan to move out the day you turn 18',
              vi: 'Miệt mài học tập và vạch rõ kế hoạch dọn ra tự lập ngay ngày tròn 18 tuổi',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Having a concrete escape plan fills you with quiet grit and sharper focus at school.',
                  vi: 'Kế hoạch tự lập rõ ràng tiếp thêm nghị lực bền bỉ và giúp bạn tập trung vượt bậc trong học tập.',
                },
                effects: { smarts: 4, happiness: 4, stress: -5 },
                gpaDelta: 0.18,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'rest_and_breathe',
            label: {
              en: 'Spend the afternoon reading novels and simply catching your breath',
              vi: 'Dành trọn buổi chiều đọc sách và để tâm trí được nghỉ ngơi bình yên',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A few hours of genuine peace steady your heart and restore your emotional resilience.',
                  vi: 'Vài giờ phút bình yên thực sự xoa dịu tâm hồn và hồi phục sức bền tinh thần cho bạn.',
                },
                effects: { happiness: 5, health: 2, stress: -6 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_orphanage_strict_caretaker',
    category: 'family_life',
    eventTone: 'danger',
    icon: 'familyCrisis',
    title: {
      en: 'Strict Dormitory Rules at the Orphanage',
      vi: 'Nội Quy Khắc Nghiệt Tại Trại Trẻ Mồ Côi',
    },
    minAge: 5,
    maxAge: 16,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresFamilyDynamic: 'orphan',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'At the municipal orphanage in {city}, an older dormitory bully steals your extra blanket while a strict caretaker blames the whole bunk room and cuts everyone’s evening study lights early.',
          vi: 'Tại trại trẻ mồ côi ở {city}, một đứa trẻ lớn hơn lấy mất chiếc chăn ấm của bạn trong khi người quản lý nghiêm khắc phạt cả phòng bằng cách tắt đèn học sớm.',
        },
        choices: [
          {
            id: 'defend_bunkmates',
            label: {
              en: 'Stand up for the younger kids and tell the head matron what really happened',
              vi: 'Đứng ra bảo vệ các em nhỏ và báo rõ sự thật với cô quản lý trưởng',
            },
            outcomes: [
              {
                weight: 70,
                modifiers: { karmaHigh: 15, smartsHigh: 10 },
                text: {
                  en: 'The head matron restores the study lights and quietly rewards your honesty with a warm sweater.',
                  vi: 'Cô quản lý trưởng bật lại đèn học và lặng lẽ tặng thêm cho bạn một chiếc áo len ấm vì sự trung thực.',
                },
                effects: { happiness: 5, karma: 5, stress: -3 },
                addBestFriend: true,
                nextNodeId: 'stage2_orphanage',
              },
              {
                weight: 30,
                text: {
                  en: 'The older kid shoves you in the courtyard later for speaking up, leaving a sore bruise on your arm.',
                  vi: 'Đứa lớn hơn đẩy ngã bạn ngoài sân sau đó vì dám tố cáo, khiến cánh tay bạn bầm đau.',
                },
                effects: { health: -8, happiness: -5, stress: 5 },
                feedbackCue: 'ouch',
                nextNodeId: 'stage2_orphanage',
              },
            ],
          },
          {
            id: 'endure_quietly',
            label: {
              en: 'Keep your head down and read under the hallway nightlight instead',
              vi: 'Cúi đầu nhẫn nhịn và tranh thủ đọc sách dưới ánh đèn hành lang mờ nhạt',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Life in the dorm is harsh and cold, yet your self-reliance sharpens far beyond your years.',
                  vi: 'Cuộc sống nội trú khắc nghiệt và lạnh lẽo, nhưng bản lĩnh tự lập của bạn trưởng thành vượt xa tuổi thật.',
                },
                effects: { smarts: 3, happiness: -3, stress: 3 },
                nextNodeId: 'stage2_orphanage',
              },
            ],
          },
        ],
      },
      stage2_orphanage: {
        id: 'stage2_orphanage',
        stageNumber: 2,
        prompt: {
          en: 'That Sunday, a local charity brings donated textbooks and a volunteer tutor to the orphanage courtyard.',
          vi: 'Chủ nhật tuần đó, một tổ chức thiện nguyện mang sách giáo khoa mới và tình nguyện viên dạy kèm tới sân trại trẻ.',
        },
        choices: [
          {
            id: 'grab_textbooks_tutor',
            label: {
              en: 'Sit in the front row and soak up every lesson from the volunteer tutor',
              vi: 'Ngồi ngay hàng đầu và chăm chú tiếp thu từng bài học từ anh chị tình nguyện',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The volunteer is amazed by your hunger to learn and gifts you a full workbook set plus {usd:60} in school supply aid.',
                  vi: 'Tình nguyện viên rất ấn tượng với tinh thần hiếu học của bạn và tặng trọn bộ sách kèm {usd:60} hỗ trợ dụng cụ học tập.',
                },
                effects: { cash: 60, smarts: 4, happiness: 6, stress: -4 },
                gpaDelta: 0.2,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'share_with_younger',
            label: {
              en: 'Help organize the donated books so the youngest kids get picture stories first',
              vi: 'Phụ sắp xếp sách quyên góp để các em nhỏ tuổi nhất được nhận truyện tranh trước',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The bright smiles of the younger kids warm your heart and earn deep praise from the charity coordinators.',
                  vi: 'Nụ cười rạng rỡ của các em nhỏ sưởi ấm lòng bạn và nhận được lời khen đầy xúc động từ đoàn thiện nguyện.',
                },
                effects: { happiness: 7, karma: 6, stress: -4 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'family_orphan_rare_adoption',
    category: 'family_life',
    eventTone: 'good',
    icon: 'holidayReunion',
    title: {
      en: 'A Warm Couple Visits the Orphanage',
      vi: 'Cặp Vợ Chồng Nhân Hậu Đến Thăm Trại Trẻ',
    },
    minAge: 2,
    maxAge: 12,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiresFamilyDynamic: 'orphan',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A kind-hearted married couple from {city} visits the municipal orphanage and spends the entire afternoon playing, reading, and listening intently to you. Before leaving, they ask the director about formal adoption paperwork.',
          vi: 'Một cặp vợ chồng nhân hậu tại {city} ghé thăm trại trẻ mồ côi và dành trọn buổi chiều chơi đùa, đọc sách và lắng nghe bạn tâm sự. Trước khi ra về, họ hỏi giám đốc về thủ tục nhận nuôi chính thức.',
        },
        choices: [
          {
            id: 'open_heart_to_couple',
            label: {
              en: 'Smile warmly and show them your favorite drawing',
              vi: 'Mỉm cười ấm áp và khoe với cô chú bức tranh bạn yêu thích nhất',
            },
            outcomes: [
              {
                weight: 80,
                modifiers: { karmaHigh: 15 },
                text: {
                  en: 'Their eyes glisten with emotion—they promise to return next week with the social worker to complete the home placement!',
                  vi: 'Ánh mắt hai cô chú rưng rưng xúc động—họ hứa tuần sau sẽ quay lại cùng nhân viên xã hội để hoàn tất hồ sơ đón bạn về nhà!',
                },
                effects: { happiness: 10, stress: -6 },
                nextNodeId: 'stage2_adoption_decision',
              },
              {
                weight: 20,
                text: {
                  en: 'They are deeply fond of you, though municipal red tape delays their eligibility review until another year.',
                  vi: 'Họ rất quý mến bạn, nhưng thủ tục hành chính phức tạp khiến hồ sơ tạm bị hoãn lại.',
                },
                effects: { happiness: -3, stress: 2 },
                feedbackCue: 'disappointed',
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'stay_guarded',
            label: {
              en: 'Keep your distance—you are afraid of getting your hopes crushed again',
              vi: 'Giữ khoảng cách vì sợ lại phải thất vọng thêm một lần nữa',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They gently leave a small toy and wish you well before walking quietly back out the iron gate.',
                  vi: 'Họ nhẹ nhàng để lại một món quà nhỏ kèm lời chúc tốt đẹp rồi lặng lẽ bước qua cánh cổng sắt.',
                },
                effects: { happiness: -4, stress: 2 },
                feedbackCue: 'disappointed',
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_adoption_decision: {
        id: 'stage2_adoption_decision',
        stageNumber: 2,
        prompt: {
          en: 'A month later, the family court approves the adoption! The couple kneels down at eye level with a tiny suitcase and asks if you are ready to come home with Mom and Dad.',
          vi: 'Một tháng sau, tòa án gia đình chính thức chấp thuận hồ sơ nhận nuôi! Hai cô chú quỳ xuống ngang tầm mắt cùng chiếc vali nhỏ và dịu dàng hỏi bạn đã sẵn sàng theo Bố Mẹ về nhà chưa.',
        },
        choices: [
          {
            id: 'go_home_with_adoptive_parents',
            label: {
              en: 'Take their hands and step into your new loving home',
              vi: 'Nắm lấy tay Bố Mẹ mới và bước vào mái ấm yêu thương của riêng mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You are officially adopted into a warm, loving family! For the first time in your life, you have a real bedroom, home-cooked dinners, and parents who cherish you.',
                  vi: 'Bạn chính thức được nhận nuôi vào một gia đình ấm áp và tràn ngập yêu thương! Lần đầu tiên trong đời, bạn có căn phòng riêng, bữa cơm nhà ấm cúng và bố mẹ luôn chở che.',
                },
                effects: { happiness: 22, health: 8, stress: -18, karma: 6 },
                setAdoptedFamily: true,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },
];

