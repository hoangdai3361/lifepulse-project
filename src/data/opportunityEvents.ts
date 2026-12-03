import type { MultiStageEventSpec } from '../types';

/**
 * High-stakes 2-stage "True Good Chance" opportunity events.
 * Registered in the Ordinary Event Pool (never throttled by `lastSpecialEncounterAge`).
 * - Declining Stage 1 ends the event immediately with `disappointmentKind: 'missed_chance'`.
 * - Choking/bombing Stage 2 ends the event with `disappointmentKind: 'fumbled_chance'`.
 * - Zero stat-spoiler labels on choices; all underlying skill checks are silent via `modifiers`.
 * - Raw USD numbers & `{usd:...}` tokens only (auto-converted to VND in Vietnamese mode).
 */
export const OPPORTUNITY_EVENTS: MultiStageEventSpec[] = [
  // 1. Garage Startup Seed Equity Offer (Ages 20-45)
  {
    id: 'opp_garage_startup_equity',
    category: 'opportunity',
    icon: 'opportunityEquity',
    eventTone: 'good',
    title: {
      en: 'Garage Startup Seed Equity Offer',
      vi: 'Lời Mời Góp Vốn Startup Công Nghệ Từ Gara',
    },
    minAge: 20,
    maxAge: 45,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Your sharpest college friend invites you into a cluttered garage humming with warm server racks. Their tiny AI workflow prototype just landed three enterprise pilot clients, and they are offering you an early 8% seed equity slice for {usd:2500} before outside angels close the round tomorrow.',
          vi: 'Người bạn sắc sảo nhất thời đại học mời bạn ghé một gara chật kín dàn máy chủ đang chạy hết công suất. Sản phẩm phần mềm AI thử nghiệm của họ vừa chốt được ba doanh nghiệp lớn dùng thử, và họ đề nghị nhượng cho bạn 8% cổ phần hạt giống với giá {usd:2500} trước khi các nhà đầu tư thiên thần bên ngoài chốt vòng gọi vốn vào ngày mai.',
        },
        choices: [
          {
            id: 'invest_seed_equity',
            costUsd: 2500,
            label: {
              en: 'Wire {usd:2500} for the 8% seed stake and join the product sprint',
              vi: 'Chuyển {usd:2500} để nắm 8% cổ phần hạt giống và tham gia giai đoạn nước rút',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_demo_day',
                cashDelta: -2500,
                happinessDelta: 4,
                text: {
                  en: 'You sign the simple agreement for future equity and roll up your sleeves for the Series A demo day.',
                  vi: 'Bạn ký thỏa thuận cổ phần hạt giống và xắn tay áo chuẩn bị cho buổi trình diễn gọi vốn vòng tiếp theo.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'pass_on_startup',
            label: {
              en: 'Play it safe, keep your cash, and wish your friend luck',
              vi: 'Chọn phương án an toàn, giữ chặt tiền mặt và chúc bạn mình may mắn',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -7,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Fourteen months later, a tech giant acquired their garage startup—your declined 8% slice would have paid out {usd:85000}!',
                  vi: 'Mười bốn tháng sau, một tập đoàn công nghệ lớn mua lại startup gara đó—phần 8% cổ phần bạn từ chối đáng giá tới {usd:85000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_demo_day: {
        id: 'stage_2_demo_day',
        stageNumber: 2,
        prompt: {
          en: 'Six months later, a flagship venture fund invites the team to a high-pressure live architecture review. Halfway through the demo, a partner challenges your scaling metrics in front of the entire boardroom.',
          vi: 'Sáu tháng sau, một quỹ đầu tư mạo hiểm hàng đầu mời cả nhóm tới buổi thẩm định trực tiếp đầy áp lực. Giữa màn trình diễn, một giám đốc quỹ bất ngờ chất vấn gắt gao về chỉ số tăng trưởng trước toàn bộ phòng họp.',
        },
        choices: [
          {
            id: 'defend_unit_economics',
            label: {
              en: 'Step up to the whiteboard and break down the real customer numbers',
              vi: 'Bước lên bảng trắng và phân tích rõ ràng từng chỉ số khách hàng thực tế',
            },
            outcomes: [
              {
                weight: 58,
                modifiers: { smartsHigh: 28, highWealthBonus: 10 },
                cashDelta: 48000,
                smartsDelta: 4,
                happinessDelta: 14,
                popularityDelta: 8,
                text: {
                  en: 'Your crisp breakdown closed an oversubscribed acquisition buyout! Your seed stake cashed out for a staggering {usd:48000}!',
                  vi: 'Màn phân tích sắc bén của bạn chốt gọn thương vụ mua lại vượt kỳ vọng! Cổ phần hạt giống của bạn thu về khoản tiền mặt khổng lồ {usd:48000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 42,
                cashDelta: 0,
                happinessDelta: -10,
                stressDelta: 8,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You froze under the partner’s rapid-fire math questions, contradicted your own slides, and spooked the lead investor—the funding collapsed and your {usd:2500} stake went to zero.',
                  vi: 'Bạn cứng họng trước loạt câu hỏi hóc búa của nhà đầu tư, nói mâu thuẫn với chính trang trình chiếu khiến quỹ rút lui—vòng gọi vốn đổ bể và khoản {usd:2500} tan thành mây khói.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'pitch_bold_vision',
            label: {
              en: 'Pivot the room toward an aggressive three-year market capture roadmap',
              vi: 'Hướng cả phòng họp sang lộ trình chiếm lĩnh thị trường đầy tham vọng trong ba năm tới',
            },
            outcomes: [
              {
                weight: 50,
                modifiers: { smartsHigh: 20, karmaHigh: 12 },
                cashDelta: 65000,
                happinessDelta: 16,
                popularityDelta: 10,
                text: {
                  en: 'The partners bought into the vision on the spot! A secondary buyer purchased your early equity for a massive {usd:65000} windfall!',
                  vi: 'Ban lãnh đạo quỹ bị thuyết phục hoàn toàn! Một bên mua thứ cấp chốt mua lại cổ phần sớm của bạn với giá khủng {usd:65000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 50,
                cashDelta: 0,
                happinessDelta: -11,
                stressDelta: 9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your buzzword-heavy speech sounded hollow and improvised; the partners cut the meeting short after five painful minutes and the startup folded.',
                  vi: 'Bài nói đầy khẩu hiệu sáo rỗng của bạn lộ rõ vẻ lúng túng; đối tác cắt ngang buổi họp chỉ sau năm phút ngượng ngùng và dự án đóng cửa.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 2. Estate Sale Rare Collectible Find (Ages 16-70)
  {
    id: 'opp_estate_sale_collectible',
    category: 'opportunity',
    icon: 'fleaMarketTreasure',
    eventTone: 'good',
    title: {
      en: 'Estate Sale Rare Collectible Find',
      vi: 'Món Đồ Cổ Hiếm Tại Chợ Trời',
    },
    minAge: 16,
    maxAge: 70,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Browsing a dusty weekend estate sale, you notice a tarnished brass-and-enamel mechanical chronograph tucked inside a cardboard box marked "{usd:350} — As Is." The tiny hallmark stamped along the lug looks uncannily like a legendary pre-war watchmaker’s workshop.',
          vi: 'Khi dạo qua một phiên chợ đồ cũ cuối tuần, bạn phát hiện một chiếc đồng hồ cơ cổ bọc đồng tráng men bị xỉn màu nằm lẫn trong thùng các-tông ghi "{usd:350} — Bán Nguyên Trạng". Dấu triện nhỏ khắc bên hông trông giống hệt xưởng chế tác huyền thoại trước chiến tranh.',
        },
        choices: [
          {
            id: 'buy_estate_chronograph',
            costUsd: 350,
            label: {
              en: 'Pay {usd:350} right away before another collector spots the box',
              vi: 'Trả ngay {usd:350} trước khi một tay săn đồ cổ khác phát hiện chiếc thùng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_appraisal',
                cashDelta: -350,
                happinessDelta: 3,
                text: {
                  en: 'You wrap the heavy timepiece carefully in your jacket and book a table at the downtown vintage auction house.',
                  vi: 'Bạn cẩn thận bọc chiếc đồng hồ nặng tay trong áo khoác và đặt lịch thẩm định tại nhà đấu giá đồ cổ trung tâm.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'leave_box_behind',
            label: {
              en: 'Put the dusty watch back—{usd:350} is too much for flea market junk',
              vi: 'Đặt chiếc đồng hồ bám bụi lại chỗ cũ—{usd:350} là quá đắt cho món đồ chợ trời',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The buyer right behind you snatched it up! That evening, local collector forums exploded when the verified museum piece sold for {usd:24000}!',
                  vi: 'Người đứng ngay sau bạn lập tức mua gọn! Tối hôm đó, diễn đàn sưu tầm dậy sóng khi món cổ vật chính hãng ấy được đấu giá thành công {usd:24000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_appraisal: {
        id: 'stage_2_appraisal',
        stageNumber: 2,
        prompt: {
          en: 'At the auction house, a senior horologist confirms the serial stamp is authentic and extraordinarily rare, though the caseback is jammed tight with decades of dried grime.',
          vi: 'Tại nhà đấu giá, chuyên gia đồng hồ kỳ cựu xác nhận số hiệu là hàng thật cực hiếm, nhưng phần nắp lưng đang kẹt cứng bởi lớp gỉ sét suốt nhiều thập kỷ.',
        },
        choices: [
          {
            id: 'commission_master_restorer',
            label: {
              en: 'Present the provenance calmly and consign it straight to the evening catalog',
              vi: 'Trình bày nguồn gốc rõ ràng và ký gửi nguyên bản lên sàn đấu giá buổi tối',
            },
            outcomes: [
              {
                weight: 62,
                modifiers: { smartsHigh: 25, karmaHigh: 10 },
                cashDelta: 22500,
                smartsDelta: 3,
                happinessDelta: 14,
                text: {
                  en: 'Two international collectors sparked a fierce bidding war! After auction fees, you walked away with {usd:22500} in pure profit!',
                  vi: 'Hai nhà sưu tầm quốc tế tạo nên cuộc đua trả giá nghẹt thở! Sau khi trừ phí sàn, bạn bỏ túi trọn vẹn {usd:22500}!',
                },
                tone: 'milestone',
              },
              {
                weight: 38,
                cashDelta: 120,
                happinessDelta: -9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You fumbled the negotiation, forgot to set a reserve price, and panicked into accepting a lowball floor bid of {usd:120} while dealers smirked.',
                  vi: 'Bạn lúng túng khi thương lượng, quên đặt giá sàn bảo vệ rồi hoảng hốt chốt bán vội với mức giá bèo bọt {usd:120} trước ánh mắt cười thầm của giới buôn.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'polish_case_yourself',
            label: {
              en: 'Pry the stuck caseback open yourself right at the table to show the gears',
              vi: 'Tự tay cạy nắp lưng đang kẹt ngay tại bàn để khoe bộ máy bên trong',
            },
            outcomes: [
              {
                weight: 48,
                modifiers: { smartsHigh: 22 },
                cashDelta: 28000,
                happinessDelta: 15,
                text: {
                  en: 'The lid popped off cleanly without a scratch, revealing a gleaming gold movement that fetched a record {usd:28000}!',
                  vi: 'Nắp lưng bật mở gọn gàng không một vết xước, để lộ bộ máy vàng sáng loáng giúp món đồ chạm mức kỷ lục {usd:28000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 52,
                cashDelta: 0,
                happinessDelta: -11,
                stressDelta: 6,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your tool slipped straight across the antique enamel dial, shattering the crystal and gouging the balance wheel—its auction value dropped to zero in one clumsy second.',
                  vi: 'Mũi dụng cụ trượt thẳng qua mặt men cổ, làm vỡ mặt kính và cày nát bánh lắc—giá trị đấu giá bốc hơi sạch chỉ sau một giây vụng về.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 3. Walk-In Breakout Talent Audition (Ages 15-45)
  {
    id: 'opp_breakout_talent_audition',
    category: 'opportunity',
    icon: 'liveAuditionSpotlight',
    eventTone: 'good',
    title: {
      en: 'Walk-In Breakout Talent Audition',
      vi: 'Buổi Tuyển Chọn Tài Năng Đột Phá',
    },
    minAge: 15,
    maxAge: 45,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Walking past a buzzing television studio downtown, a frantic casting director grabs your shoulder: their lead guest performer cancelled ten minutes before cameras roll for a nationwide streaming showcase, and they have one open walk-in audition slot right now.',
          vi: 'Khi đi ngang một trường quay truyền hình náo nhiệt giữa trung tâm, vị đạo diễn tuyển chọn hớt hải giữ vai bạn lại: nghệ sĩ khách mời chính vừa hủy lịch mười phút trước giờ bấm máy cho chương trình phát sóng toàn quốc, và họ còn đúng một suất thử vai trực tiếp ngay lúc này.',
        },
        choices: [
          {
            id: 'step_into_audition',
            label: {
              en: 'Grab a contestant badge and walk straight under the stage lights',
              vi: 'Nhận ngay thẻ dự thi và bước thẳng vào ánh đèn sân khấu',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_live_stage',
                happinessDelta: 4,
                text: {
                  en: 'The stage manager clips a mic to your collar and points you toward the glowing center mark.',
                  vi: 'Quản lý sân khấu gắn micro lên cổ áo bạn và ra hiệu bước ra vị trí trung tâm rực sáng.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_audition_slot',
            label: {
              en: 'Wave them off—you are not ready for live cameras today',
              vi: 'Xua tay từ chối—hôm nay bạn chưa sẵn sàng đứng trước ống kính trực tiếp',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'A random passerby took the exact slot you turned down and became an overnight national sensation with a {usd:15000} talent contract!',
                  vi: 'Một người qua đường nhận ngay suất thử vai bạn vừa từ chối và nổi tiếng chỉ sau một đêm cùng hợp đồng nghệ sĩ trị giá {usd:15000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_live_stage: {
        id: 'stage_2_live_stage',
        stageNumber: 2,
        prompt: {
          en: 'Three celebrity judges lean forward as the studio red light blinks live. The showrunner hands you a cue card and tells you to deliver a gripping sixty-second breakout performance on the spot.',
          vi: 'Ba vị giám khảo nổi tiếng rướn người về phía trước khi đèn đỏ ghi hình bật sáng. Tổng đạo diễn đưa bạn tấm thẻ gợi ý và yêu cầu trình diễn một màn bứt phá dài sáu mươi giây ngay tại chỗ.',
        },
        choices: [
          {
            id: 'deliver_raw_improvisation',
            label: {
              en: 'Toss the cue card aside and command the cameras with fearless presence',
              vi: 'Đặt tấm thẻ sang một bên và làm chủ ống kính bằng thần thái tự tin',
            },
            outcomes: [
              {
                weight: 56,
                modifiers: { smartsHigh: 18, healthHigh: 16, karmaHigh: 10 },
                cashDelta: 12000,
                popularityDelta: 22,
                looksDelta: 3,
                happinessDelta: 15,
                text: {
                  en: 'The audience erupted into a standing ovation! Producers signed you on the spot for a {usd:12000} showcase fee and your clip trended nationwide!',
                  vi: 'Cả trường quay đứng dậy vỗ tay vang dội! Nhà sản xuất ký hợp đồng nóng trị giá {usd:12000} và đoạn ghi hình của bạn leo thẳng top thịnh hành toàn quốc!',
                },
                tone: 'milestone',
              },
              {
                weight: 44,
                cashDelta: 0,
                popularityDelta: -6,
                happinessDelta: -10,
                stressDelta: 7,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your voice cracked on the very first line, you tripped over a studio cable, and all three judges buzzed you off stage in awkward silence.',
                  vi: 'Giọng bạn lạc tông ngay câu mở đầu, chân vấp vào dây điện trường quay và cả ba giám khảo đồng loạt bấm nút loại trong sự im lặng đến nghẹt thở.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'follow_cue_card_strictly',
            label: {
              en: 'Stick closely to the script and nail every comedic beat on cue',
              vi: 'Bám sát kịch bản có sẵn và giữ đúng nhịp điệu từng câu thoại',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { smartsHigh: 22 },
                cashDelta: 8500,
                popularityDelta: 16,
                happinessDelta: 12,
                text: {
                  en: 'Spot-on timing! The judges praised your natural poise and wired a {usd:8500} featured booking bonus!',
                  vi: 'Nhịp diễn chuẩn xác từng giây! Ban giám khảo khen ngợi bản lĩnh sân khấu của bạn và trao ngay khoản cát-xê {usd:8500}!',
                },
                tone: 'milestone',
              },
              {
                weight: 40,
                cashDelta: 0,
                popularityDelta: -5,
                happinessDelta: -9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You read the card in a stiff, wooden monotone and skipped an entire paragraph—the casting director thanked you politely and called the next person.',
                  vi: 'Bạn đọc kịch bản đều đều cứng nhắc như trả bài rồi bỏ sót hẳn một đoạn dài—đạo diễn chỉ biết cảm ơn xã giao rồi gọi người tiếp theo.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 4. 90-Second Billionaire Elevator Pitch (Ages 20-60)
  {
    id: 'opp_billionaire_elevator_pitch',
    category: 'opportunity',
    icon: 'vipElevatorPitch',
    eventTone: 'good',
    title: {
      en: '90-Second Billionaire Elevator Pitch',
      vi: '90 Giây Thang Máy Với Nhà Đầu Tư Tỷ Phú',
    },
    minAge: 20,
    maxAge: 60,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'The brushed-brass elevator doors slide shut in a downtown financial tower—and standing alone beside you is a legendary billionaire venture capitalist heading to the 68th-floor penthouse. They glance at your notebook and say dryly, "You have ninety seconds before my floor. Impress me."',
          vi: 'Cánh cửa thang máy mạ đồng khép lại trong tòa tháp tài chính trung tâm—đứng một mình ngay cạnh bạn là nhà đầu tư tỷ phú huyền thoại đang lên tầng áp mái 68. Họ liếc cuốn sổ trên tay bạn rồi nói gọn lỏn: "Bạn có chín mươi giây trước khi tới tầng của tôi. Thuyết phục tôi xem."',
        },
        choices: [
          {
            id: 'seize_elevator_pitch',
            label: {
              en: 'Clear your throat, lock eyes, and launch into your sharpest business thesis',
              vi: 'Hắng giọng, nhìn thẳng vào mắt họ và trình bày ngay ý tưởng kinh doanh sắc bén nhất',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_penthouse_followup',
                smartsDelta: 1,
                text: {
                  en: 'The billionaire raises an eyebrow at floor 35 and presses the hold button for one crisp follow-up question.',
                  vi: 'Vị tỷ phú nhướn mày khi thang qua tầng 35 và giữ nút cửa để đặt đúng một câu hỏi phản biện sắc lạnh.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'stay_quiet_in_elevator',
            label: {
              en: 'Stare at the floor numbers and let the silence ride all the way up',
              vi: 'Cúi nhìn bảng số tầng và giữ im lặng suốt quãng đường đi lên',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The doors opened on the 68th floor and the billionaire vanished behind VIP security—you let a once-in-a-lifetime backer walk right out of your reach.',
                  vi: 'Cửa thang máy mở ra ở tầng 68 và vị tỷ phú khuất sau hàng rào an ninh VIP—bạn vừa để một nhà tài trợ nghìn năm có một bước thẳng ra khỏi tầm tay.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_penthouse_followup: {
        id: 'stage_2_penthouse_followup',
        stageNumber: 2,
        prompt: {
          en: 'The elevator chimes at floor 60. The billionaire cuts straight to the bone: "Why won’t an incumbent crush your idea in six months, and how fast does it print cash?"',
          vi: 'Thang máy báo hiệu tầng 60. Vị tỷ phú hỏi thẳng vào trọng tâm: "Điều gì khiến các ông lớn không thể nghiền nát ý tưởng của bạn trong sáu tháng, và bao lâu thì nó sinh ra dòng tiền thật?"',
        },
        choices: [
          {
            id: 'answer_moat_and_margin',
            label: {
              en: 'Lay out your distribution edge and exact payback margin in three sentences',
              vi: 'Trình bày lợi thế phân phối và biên lợi nhuận hoàn vốn chỉ trong ba câu ngắn gọn',
            },
            outcomes: [
              {
                weight: 58,
                modifiers: { smartsHigh: 28, highWealthBonus: 12 },
                cashDelta: 35000,
                smartsDelta: 4,
                happinessDelta: 14,
                popularityDelta: 12,
                text: {
                  en: 'The billionaire grinned, handed you their private direct card, and wired a {usd:35000} angel research & advisory grant that same afternoon!',
                  vi: 'Vị tỷ phú mỉm cười, trao tận tay danh thiếp cá nhân và chuyển ngay khoản tài trợ thiên thần {usd:35000} ngay trong buổi chiều hôm đó!',
                },
                tone: 'milestone',
              },
              {
                weight: 42,
                cashDelta: 0,
                happinessDelta: -10,
                stressDelta: 7,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You panicked, rambled through contradictory percentages, and ran out of time before finishing a single coherent sentence—the billionaire stepped out shaking their head.',
                  vi: 'Bạn cuống quýt nói lắp bắp hàng loạt con số đá nhau chan chát rồi hết giờ khi chưa kịp chốt ý—vị tỷ phú bước ra khỏi thang máy với cái lắc đầu ngao ngán.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'pitch_advisory_partnership',
            label: {
              en: 'Offer to run a lean thirty-day proof-of-concept exclusively for their portfolio',
              vi: 'Đề xuất chạy thử nghiệm tinh gọn trong ba mươi ngày dành riêng cho hệ sinh thái của họ',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { smartsHigh: 22, karmaHigh: 12 },
                cashDelta: 22000,
                smartsDelta: 3,
                happinessDelta: 12,
                popularityDelta: 9,
                text: {
                  en: 'Smart positioning! Their chief of staff called within an hour with a {usd:22000} paid pilot contract!',
                  vi: 'Nước đi cực kỳ khôn ngoan! Chánh văn phòng của họ gọi lại chỉ sau một tiếng cùng hợp đồng triển khai thử nghiệm trị giá {usd:22000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 40,
                cashDelta: 0,
                happinessDelta: -9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You accidentally insulted one of their flagship portfolio companies while making your pitch—the billionaire cut you off coldly as the doors slid open.',
                  vi: 'Bạn lỡ miệng chê đúng một công ty con chủ lực trong danh mục đầu tư của họ—vị tỷ phú lạnh lùng ngắt lời ngay khi cửa thang máy mở ra.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 5. Off-Market Neighbor Property Deal (Ages 22-65)
  {
    id: 'opp_offmarket_neighbor_property',
    category: 'opportunity',
    icon: 'opportunityEquity',
    eventTone: 'good',
    title: {
      en: 'Off-Market Neighbor Property Deal',
      vi: 'Cơ Hội Mua Nhà Giá Rẻ Dưới Thị Trường',
    },
    minAge: 22,
    maxAge: 65,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'A retiring neighbor relocating abroad next week knocks on your door with a quiet offer: rather than paying brokers and waiting months, they will let you lock an exclusive purchase option on their prime corner townhome for {usd:4000}—nearly 35% below market comps.',
          vi: 'Một người hàng xóm sắp nghỉ hưu định cư nước ngoài vào tuần tới ghé qua nhà bạn với lời đề nghị kín đáo: thay vì tốn phí môi giới và chờ nhiều tháng, họ nhượng lại quyền ưu tiên mua căn nhà góc vị trí đẹp với khoản đặt cọc {usd:4000}—rẻ hơn gần 35% so với giá thị trường.',
        },
        choices: [
          {
            id: 'lock_property_option',
            costUsd: 4000,
            label: {
              en: 'Put down the {usd:4000} option deposit and open rapid closing escrow',
              vi: 'Đặt cọc ngay {usd:4000} giữ suất mua và tiến hành thủ tục công chứng nhanh',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_closing_table',
                cashDelta: -4000,
                happinessDelta: 4,
                text: {
                  en: 'You secure the signed off-market option contract just hours before commercial flippers hear about the address.',
                  vi: 'Bạn cầm chắc hợp đồng quyền mua kín chỉ vài giờ trước khi giới đầu cơ bất động sản đánh hơi thấy địa chỉ này.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'pass_on_property_deal',
            label: {
              en: 'Decline the offer—you do not want the paperwork headache right now',
              vi: 'Từ chối lời đề nghị—bạn ngại rắc rối giấy tờ vào lúc này',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -7,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'A local developer snapped it up the very next morning and flipped the renovated corner lot three months later for a {usd:52000} profit!',
                  vi: 'Một nhà đầu tư địa phương chốt mua ngay sáng hôm sau và sang tay lại lô nhà góc sau ba tháng, bỏ túi khoản lãi {usd:52000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_closing_table: {
        id: 'stage_2_closing_table',
        stageNumber: 2,
        prompt: {
          en: 'At the title office, a hungry property syndicate offers to buy out your exclusive closing assignment on the spot, while the bank asks you to verify final zoning and inspection clauses before the 5 PM deadline.',
          vi: 'Tại phòng công chứng, một nhóm đầu tư bất động sản ngỏ ý mua lại ngay quyền nhận chuyển nhượng của bạn, trong khi ngân hàng yêu cầu hoàn tất kiểm tra quy hoạch và điều khoản pháp lý trước 5 giờ chiều.',
        },
        choices: [
          {
            id: 'negotiate_assignment_buyout',
            label: {
              en: 'Check the neighborhood comps thoroughly and counter-offer the syndicate cleanly',
              vi: 'Đối chiếu kỹ giá giao dịch quanh khu vực rồi ra giá chuyển nhượng lại cho nhóm đầu tư',
            },
            outcomes: [
              {
                weight: 62,
                modifiers: { smartsHigh: 26, highWealthBonus: 14 },
                cashDelta: 44000,
                smartsDelta: 3,
                happinessDelta: 14,
                text: {
                  en: 'Masterful dealmaking! The syndicate wired {usd:44000} to buy your closing contract, turning your {usd:4000} deposit into a massive payday!',
                  vi: 'Thương vụ đỉnh cao! Nhóm đầu tư chuyển ngay {usd:44000} mua lại hợp đồng của bạn, biến khoản cọc {usd:4000} thành thắng lợi rực rỡ!',
                },
                tone: 'milestone',
              },
              {
                weight: 38,
                cashDelta: 0,
                happinessDelta: -10,
                stressDelta: 8,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You overplayed your hand, missed the 5 PM filing deadline arguing over trivial clauses, and forfeited your {usd:4000} option deposit completely.',
                  vi: 'Bạn đòi hỏi quá đà, để trễ hạn nộp hồ sơ lúc 5 giờ chiều chỉ vì tranh cãi tiểu tiết và mất trắng khoản đặt cọc {usd:4000}.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'close_and_quick_flip',
            label: {
              en: 'Complete the inspection checklist yourself and close the deal directly',
              vi: 'Tự hoàn tất toàn bộ danh mục kiểm tra pháp lý và trực tiếp chốt sang tên',
            },
            outcomes: [
              {
                weight: 56,
                modifiers: { smartsHigh: 24, karmaHigh: 10 },
                cashDelta: 36000,
                smartsDelta: 2,
                happinessDelta: 12,
                text: {
                  en: 'Clean title, spotless closing! You resold the undervalued corner lot at market rate for a crisp {usd:36000} payout!',
                  vi: 'Pháp lý sạch sẽ, chốt giao dịch gọn gàng! Bạn sang nhượng lại căn nhà theo đúng giá thị trường và thu về {usd:36000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 44,
                cashDelta: 0,
                happinessDelta: -11,
                stressDelta: 9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You rushed through the paperwork without noticing an expired lien release—the lender pulled financing at the last minute and your {usd:4000} deposit vanished.',
                  vi: 'Bạn ký vội hồ sơ mà bỏ sót giấy giải chấp đã hết hạn—ngân hàng rút giải ngân vào phút chót khiến khoản cọc {usd:4000} mất sạch.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 6. VIP Fast-Track Dream Job Interview (Ages 21-55, Employed or Graduated)
  {
    id: 'opp_vip_dream_job_interview',
    category: 'opportunity',
    icon: 'vipElevatorPitch',
    eventTone: 'good',
    title: {
      en: 'VIP Fast-Track Dream Job Interview',
      vi: 'Phỏng Vấn Vòng Cuối Đặc Cách Công Ty Mơ Ước',
    },
    minAge: 21,
    maxAge: 55,
    requiresEmployedOrGraduated: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'An executive vice president at your dream flagship company reaches out directly: a senior role just opened unexpectedly, and they want to fast-track you past four screening rounds straight into tomorrow’s final panel with a {usd:12000} signing bonus on the line.',
          vi: 'Một phó chủ tịch điều hành tại tập đoàn mơ ước nhắn tin trực tiếp cho bạn: một vị trí cấp cao vừa mở đột xuất và họ muốn đặc cách đưa bạn vượt qua bốn vòng lọc hồ sơ để vào thẳng hội đồng phỏng vấn cuối ngày mai cùng gói thưởng ký kết {usd:12000}.',
        },
        choices: [
          {
            id: 'accept_fast_track_panel',
            label: {
              en: 'Accept the VIP final panel invitation and spend tonight preparing',
              vi: 'Nhận lời mời phỏng vấn đặc cách vòng cuối và dành trọn tối nay chuẩn bị',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_exec_panel',
                smartsDelta: 2,
                stressDelta: 3,
                text: {
                  en: 'You walk into the glass-walled executive suite the next morning with a crisp portfolio in hand.',
                  vi: 'Sáng hôm sau, bạn bước vào phòng họp kính của ban giám đốc với bộ hồ sơ năng lực chỉn chu trên tay.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_vip_interview',
            label: {
              en: 'Politely turn down the interview—you doubt you can pass on short notice',
              vi: 'Lịch sự từ chối buổi phỏng vấn—bạn ngại thời gian gấp gáp không kịp chuẩn bị',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The panel filled the role that afternoon with a far less qualified candidate—you walked away from a {usd:12000} signing bonus and a dream career leap.',
                  vi: 'Hội đồng tuyển ngay một ứng viên kém kinh nghiệm hơn hẳn vào chiều hôm đó—bạn vừa bỏ lỡ khoản thưởng {usd:12000} cùng bước nhảy vọt sự nghiệp.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_exec_panel: {
        id: 'stage_2_exec_panel',
        stageNumber: 2,
        prompt: {
          en: 'Four directors sit across the mahogany table and drop a live crisis case study in front of you: revenue fell 18% last quarter and a key partner is threatening to leave. "Walk us through your ninety-day rescue plan."',
          vi: 'Bốn vị giám đốc ngồi đối diện bàn họp lớn và đặt ngay một tình huống khủng hoảng thực tế trước mặt bạn: doanh thu quý trước giảm 18% và đối tác chủ chốt dọa rút lui. "Hãy trình bày kế hoạch giải cứu 90 ngày của bạn."',
        },
        choices: [
          {
            id: 'deliver_structured_turnaround',
            label: {
              en: 'Map out a disciplined three-phase turnaround with clear accountability',
              vi: 'Vạch ra kế hoạch xoay chuyển tình thế ba giai đoạn mạch lạc với mục tiêu rõ ràng',
            },
            outcomes: [
              {
                weight: 62,
                modifiers: { smartsHigh: 28, karmaHigh: 10 },
                cashDelta: 12000,
                salaryRaisePct: 22,
                smartsDelta: 3,
                happinessDelta: 14,
                text: {
                  en: 'Unanimous hire! You aced the executive case study, landed the {usd:12000} signing bonus, and boosted your annual pay scale by 22%!',
                  vi: 'Trúng tuyển tuyệt đối! Bạn chinh phục trọn vẹn hội đồng giám đốc, nhận ngay thưởng ký kết {usd:12000} cùng mức nâng lương 22%!',
                },
                tone: 'milestone',
              },
              {
                weight: 38,
                cashDelta: 0,
                happinessDelta: -10,
                stressDelta: 7,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your mind went completely blank mid-sentence, you botched basic margin arithmetic on the whiteboard, and the panel ended the interview twenty minutes early.',
                  vi: 'Đầu óc bạn trắng xóa giữa chừng, tính sai cả phép tính biên lợi nhuận cơ bản ngay trên bảng khiến hội đồng kết thúc buổi phỏng vấn sớm hẳn hai mươi phút.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'pitch_bold_reorg',
            label: {
              en: 'Challenge the premise and propose a bold direct-to-client relaunch',
              vi: 'Đặt lại vấn đề và đề xuất chiến dịch tái khởi động tiếp cận trực tiếp khách hàng',
            },
            outcomes: [
              {
                weight: 54,
                modifiers: { smartsHigh: 24, healthHigh: 10 },
                cashDelta: 16000,
                salaryRaisePct: 25,
                happinessDelta: 15,
                popularityDelta: 8,
                text: {
                  en: 'The VP loved your fearless thinking! They upgraded the offer on the spot to a {usd:16000} signing bonus and a 25% salary jump!',
                  vi: 'Phó chủ tịch cực kỳ ấn tượng với tư duy táo bạo của bạn! Họ nâng ngay gói đãi ngộ lên {usd:16000} thưởng ký kết cùng mức tăng lương 25%!',
                },
                tone: 'milestone',
              },
              {
                weight: 46,
                cashDelta: 0,
                happinessDelta: -11,
                stressDelta: 8,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your aggressive tone came off arrogant and unprepared when they poked holes in your numbers—HR sent a polite rejection before you even reached the lobby.',
                  vi: 'Giọng điệu quá gay gắt cùng số liệu lỏng lẻo khiến bạn bị đánh giá là chủ quan thiếu chuẩn bị—phòng nhân sự gửi thư từ chối ngay khi bạn vừa bước xuống sảnh.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 7. City Championship Wildcard Slot (Ages 16-40)
  {
    id: 'opp_city_championship_wildcard',
    category: 'opportunity',
    icon: 'liveAuditionSpotlight',
    eventTone: 'good',
    title: {
      en: 'City Championship Wildcard Slot',
      vi: 'Suất Đặc Cách Chung Kết Giải Đấu Thành Phố',
    },
    minAge: 16,
    maxAge: 40,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Minutes before the televised City Athletic & Combat Open begins, a seeded finalist withdraws with a pulled hamstring. The tournament director spots you warming up near the barricade and offers you the empty wildcard slot with a {usd:10000} winner’s purse and sponsor cameras rolling.',
          vi: 'Ít phút trước khi Giải Đấu Thể Thao & Đối Kháng Thành Phố truyền hình trực tiếp khởi tranh, một hạt giống vòng chung kết phải rút lui vì rách cơ. Trưởng ban tổ chức thấy bạn đang khởi động gần hàng rào và trao ngay suất đặc cách với giải thưởng vô địch {usd:10000} trước ống kính nhà tài trợ.',
        },
        choices: [
          {
            id: 'take_wildcard_slot',
            label: {
              en: 'Lace up tight, sign the waiver, and enter the arena spotlight',
              vi: 'Buộc chặt dây giày, ký xác nhận thi đấu và bước thẳng ra ánh đèn đấu trường',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_championship_bout',
                happinessDelta: 4,
                text: {
                  en: 'The crowd roars as the announcer introduces you as the surprise last-minute wildcard challenger.',
                  vi: 'Khán đài hò reo vang dội khi bình luận viên giới thiệu bạn là ẩn số đặc cách vào phút chót.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'pass_wildcard_slot',
            label: {
              en: 'Shake your head and watch the finals comfortably from the bleachers',
              vi: 'Lắc đầu từ chối và ngồi yên trên khán đài xem trận chung kết cho nhàn',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The defending favorite turned out to be exhausted—an unranked backup took your wildcard slot and cruised straight to the {usd:10000} trophy!',
                  vi: 'Đương kim vô địch hóa ra đã xuống sức—một đấu thủ vô danh nhận suất thay bạn và nhẹ nhàng ẵm trọn chiếc cúp cùng {usd:10000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_championship_bout: {
        id: 'stage_2_championship_bout',
        stageNumber: 2,
        prompt: {
          en: 'It is the final round under blinding arena spotlights. The scoreboard is dead even with thirty seconds left, and your opponent leaves a narrow opening as they wind up for an all-out rush.',
          vi: 'Hiệp đấu cuối cùng dưới ánh đèn sân vận động chói lòa. Bảng điểm đang hòa sát nút khi đồng hồ chỉ còn ba mươi giây, và đối thủ vừa để lộ một sơ hở nhỏ khi dồn lực lao lên.',
        },
        choices: [
          {
            id: 'execute_precision_counter',
            label: {
              en: 'Hold your stance, time the rush cleanly, and land a decisive counter',
              vi: 'Giữ vững tấn pháp, canh chuẩn nhịp lao tới và tung đòn phản công quyết định',
            },
            outcomes: [
              {
                weight: 56,
                modifiers: { healthHigh: 22, martialArtsBonus: 26, smartsHigh: 12 },
                cashDelta: 10000,
                healthDelta: 2,
                popularityDelta: 18,
                happinessDelta: 15,
                text: {
                  en: 'Textbook championship finish! The referee raised your hand as the arena erupted—you claimed the city title and the {usd:10000} winner’s purse!',
                  vi: 'Pha kết thúc đẳng cấp vô địch! Trọng tài giơ cao tay bạn giữa tiếng reo hò vỡ òa—bạn giành ngôi vô địch thành phố cùng tiền thưởng {usd:10000}!',
                },
                tone: 'milestone',
              },
              {
                weight: 44,
                cashDelta: 0,
                healthDelta: -4,
                happinessDelta: -10,
                stressDelta: 6,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You misjudged the distance by a mile, slipped flat onto the mat in front of the live broadcast cameras, and handed your opponent an effortless win.',
                  vi: 'Bạn ước lượng sai hoàn toàn khoảng cách, trượt chân ngã sõng soài ngay trước ống kính truyền hình trực tiếp và dâng chiến thắng dễ dàng cho đối thủ.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'all_out_sprint_blitz',
            label: {
              en: 'Go all-out with relentless pace to overwhelm them before the buzzer',
              vi: 'Dồn toàn lực tấn công áp đảo liên hoàn trước khi tiếng còi mãn cuộc vang lên',
            },
            outcomes: [
              {
                weight: 52,
                modifiers: { healthHigh: 26, martialArtsBonus: 18 },
                cashDelta: 12500,
                popularityDelta: 20,
                happinessDelta: 16,
                text: {
                  en: 'Unstoppable grit! Your final blitz broke the tie at the buzzer and earned a {usd:12500} championship purse plus an MVP sponsor bonus!',
                  vi: 'Ý chí không thể cản phá! Loạt bứt tốc phút chót giúp bạn phá vỡ thế cân bằng đúng tiếng còi hết giờ, ẵm trọn {usd:12500} tiền thưởng và gói tài trợ MVP!',
                },
                tone: 'milestone',
              },
              {
                weight: 48,
                cashDelta: 0,
                healthDelta: -5,
                happinessDelta: -11,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You gassed out completely ten seconds in, swung wildly at thin air, and got shut down in front of a groaning crowd.',
                  vi: 'Bạn hụt hơi hoàn toàn chỉ sau mười giây, tung đòn loạn xạ vào khoảng không và bị hóa giải gọn ghẽ giữa tiếng ồ tiếc nuối của khán giả.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // 8. Mega-Creator Surprise Livestream Collab (Ages 16-45)
  {
    id: 'opp_megacreator_livestream_collab',
    category: 'opportunity',
    icon: 'liveAuditionSpotlight',
    eventTone: 'good',
    title: {
      en: 'Mega-Creator Surprise Livestream Collab',
      vi: 'Lời Mời Lên Sóng Cùng Siêu Creator',
    },
    minAge: 16,
    maxAge: 45,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'A 20-million-subscriber mega-creator filming a surprise street special in your neighborhood spots your reaction on camera and waves you over: "Hop on our live broadcast for the main challenge segment—200,000 viewers are watching right now and our sponsor is splitting a {usd:8000} bonus!"',
          vi: 'Một siêu nhà sáng tạo nội dung 20 triệu người theo dõi đang quay số phát sóng trực tiếp bất ngờ tại khu phố bạn bỗng bắt gặp phản ứng của bạn và vẫy tay gọi: "Lên sóng ngay phần thử thách chính đi bạn—200.000 khán giả đang xem trực tiếp và nhà tài trợ chia thưởng nóng {usd:8000}!"',
        },
        choices: [
          {
            id: 'join_mega_livestream',
            label: {
              en: 'Step into the frame with a grin and jump straight onto the live broadcast',
              vi: 'Mỉm cười bước vào khung hình và tham gia ngay buổi phát sóng trực tiếp',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_live_chat',
                happinessDelta: 4,
                text: {
                  en: 'Chat starts flying past at lightning speed as the creator hands you the handheld gimbal mic.',
                  vi: 'Khung bình luận nhảy liên tục với tốc độ chóng mặt khi nhà sáng tạo trao chiếc micro cầm tay cho bạn.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'duck_out_of_frame',
            label: {
              en: 'Wave awkwardly and duck behind a coffee shop awning out of frame',
              vi: 'Xua tay ngại ngùng rồi lách nhanh ra khỏi khung hình vào góc quán cà phê',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -6,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The guy standing three feet beside you hopped on instead, gained 150,000 followers overnight, and walked home with the {usd:8000} sponsor prize!',
                  vi: 'Người đứng cách bạn đúng một mét nhảy vào thế chỗ, tăng vọt 150.000 người theo dõi chỉ sau một đêm và mang về giải thưởng tài trợ {usd:8000}!',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_live_chat: {
        id: 'stage_2_live_chat',
        stageNumber: 2,
        prompt: {
          en: 'Viewership spikes past 260,000 live viewers! The host grins and tosses you a spontaneous live-chat roast-and-trivia lightning round where winning over the audience unlocks the sponsor prize and a pinned shoutout.',
          vi: 'Lượng người xem trực tiếp vượt mốc 260.000! Chủ kênh cười rạng rỡ và mở màn vòng hỏi nhanh ứng biến trực tiếp cùng khán giả—chinh phục được khung chat sẽ mở khóa trọn gói thưởng tài trợ kèm ghim kênh giới thiệu.',
        },
        choices: [
          {
            id: 'riff_with_live_chat',
            label: {
              en: 'Play off the live chat’s jokes effortlessly and fire back quick answers',
              vi: 'Tung hứng duyên dáng với bình luận trực tiếp và đáp trả nhanh nhạy từng câu hỏi',
            },
            outcomes: [
              {
                weight: 58,
                modifiers: { smartsHigh: 24, karmaHigh: 12 },
                cashDelta: 8000,
                popularityDelta: 24,
                happinessDelta: 15,
                text: {
                  en: 'Chat spammed "LEGEND!" nonstop! The creator pinned your profile to 20 million fans and wired the full {usd:8000} sponsor payout on stream!',
                  vi: 'Khung chat bùng nổ mưa lời khen! Siêu creator ghim ngay trang cá nhân của bạn tới 20 triệu người hâm mộ và chuyển đủ {usd:8000} tiền thưởng tài trợ ngay trên sóng!',
                },
                tone: 'milestone',
              },
              {
                weight: 42,
                cashDelta: 0,
                popularityDelta: -7,
                happinessDelta: -10,
                stressDelta: 6,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You panicked under the live counter, dropped a painfully cringey joke to dead silence, and got clipped into a viral embarrassment reel while the host hurriedly moved on.',
                  vi: 'Bạn mất bình tĩnh trước con số người xem tăng vọt, kể một câu đùa nhạt nhẽo đến ngượng chín mặt và bị cắt thành đoạn clip châm biếm khắp mạng xã hội trong khi chủ kênh vội chuyển cảnh.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'promote_genuine_story',
            label: {
              en: 'Keep it grounded, share an authentic story, and nail the final sponsor question',
              vi: 'Giữ phong thái chân thật, chia sẻ câu chuyện gần gũi và tập trung trả lời câu hỏi chốt',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { smartsHigh: 20, karmaHigh: 16 },
                cashDelta: 6500,
                popularityDelta: 19,
                karmaDelta: 4,
                happinessDelta: 13,
                text: {
                  en: 'Viewers loved your genuine vibe! You nailed the final question, earned {usd:6500}, and woke up to thousands of new fans!',
                  vi: 'Khán giả cực kỳ yêu mến sự chân thành của bạn! Bạn trả lời chuẩn xác câu hỏi cuối, nhận {usd:6500} và thức dậy với hàng nghìn người hâm mộ mới!',
                },
                tone: 'milestone',
              },
              {
                weight: 40,
                cashDelta: 0,
                popularityDelta: -5,
                happinessDelta: -9,
                disappointmentKind: 'fumbled_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You froze up staring directly into the lens for eight agonizing seconds and mumbled the wrong sponsor name—chat flooded with laughing emojis as the segment cut off.',
                  vi: 'Bạn đứng đờ người nhìn chằm chằm ống kính suốt tám giây dài đằng đẵng rồi đọc nhầm tên nhà tài trợ—khung chat ngập biểu tượng cười ra nước mắt khi chương trình vội ngắt sóng.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },
];
