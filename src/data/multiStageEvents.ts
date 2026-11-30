import type { MultiStageEventSpec } from '../types';

/**
 * Multi-Layered Moral, Social & Workplace Dilemmas (5 full 3-stage trees)
 * + Delayed Multi-Year Story Arc Follow-Ups (4 full 2–3 stage trees triggered 1–5 years later).
 *
 * All cash amounts are stored strictly in raw USD.
 */
export const MULTI_STAGE_DILEMMA_EVENTS: MultiStageEventSpec[] = [
  // ==================== 4. MORAL, SOCIAL & WORKPLACE DILEMMAS (5 TREES) ====================
  {
    id: 'dil_exam_cheating',
    category: 'dilemma',
    icon: 'moralDilemma',
    title: { en: 'The Leaked Exam Ring', vi: 'Đường Dây Lộ Đề Thi Học Kỳ' },
    minAge: 14,
    maxAge: 26,
    totalStages: 3,
    entryNodeId: 's1',
    requiresInSchool: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Two nights before final examinations in {city}, a well-connected classmate whispers that a private group chat has photographed the entire answer key—and offers to add you for {usd:250}.',
          vi: 'Hai đêm trước kỳ thi cuối kỳ tại {city}, một bạn cùng lớp có quan hệ rộng tiết lộ một nhóm kín đã chụp trọn bộ đáp án — và đề nghị thêm bạn vào với giá {usd:250}.',
        },
        choices: [
          {
            id: 'refuse_study_honest',
            label: { en: 'Decline firmly and rely on your own preparation', vi: 'Từ chối dứt khoát và tự ôn tập bằng thực lực' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You leave the chat untouched and spend the evening reviewing your own notes carefully.',
                  vi: 'Bạn không tham gia nhóm kín và dành trọn buổi tối hệ thống lại bài vở của mình.',
                },
                nextNodeId: 's2_exam_audit',
              },
            ],
          },
          {
            id: 'buy_answer_key',
            label: { en: 'Pay for the leaked exam booklet to guarantee a top grade', vi: 'Trả tiền mua đáp án lộ để chắc suất điểm tuyệt đối' },
            costUsd: 250,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The questions match word for word—yet halfway through the test, the dean walks slowly down your row comparing identical phrasing.',
                  vi: 'Đề thi trùng khớp từng câu chữ — nhưng giữa giờ làm bài, trưởng khoa chậm rãi đi dọc dãy bàn đối chiếu các bài làm giống nhau bất thường.',
                },
                effects: { cash: -250, karma: -8, stress: 12 },
                nextNodeId: 's2_caught_suspicion',
              },
            ],
          },
          {
            id: 'report_anonymously',
            label: { en: 'Submit an anonymous tip to the academic integrity office', vi: 'Gửi tin báo ẩn danh tới phòng khảo thí nhà trường' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The faculty swaps in an alternate exam paper overnight, catching the cheating syndicate completely off guard.',
                  vi: 'Nhà trường lập tức thay bộ đề dự phòng trong đêm, khiến nhóm gian lận hoàn toàn bất ngờ.',
                },
                nextNodeId: 's3_integrity_reward',
              },
            ],
          },
        ],
      },
      s2_exam_audit: {
        id: 's2_exam_audit',
        stageNumber: 2,
        prompt: {
          en: 'After grading, the academic board discovers six students in your row submitted identical wrong answers and summons everyone seated nearby for individual questioning.',
          vi: 'Sau khi chấm điểm, hội đồng khảo thí phát hiện sáu thí sinh cùng dãy có đáp án sai giống hệt nhau và triệu tập toàn bộ người ngồi gần để đối chất.',
        },
        choices: [
          {
            id: 'show_scratch_work',
            label: { en: 'Present your original scratch work and explain calmly', vi: 'Trình bày giấy nháp gốc và giải trình điềm tĩnh' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Reviewers verify your step-by-step derivations immediately, clearing your name with praise.',
                  vi: 'Hội đồng xác nhận toàn bộ lập luận gốc của bạn ngay lập tức và biểu dương sự trung thực.',
                },
                nextNodeId: 's3_integrity_reward',
              },
            ],
          },
          {
            id: 'expose_ringleader',
            label: { en: 'Provide the screenshots showing you refused the offer', vi: 'Cung cấp ảnh chụp tin nhắn chứng minh bạn đã từ chối lời mời gọi' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The board clears you completely and commends your principled conduct, though the ringleader glares bitterly across campus.',
                  vi: 'Hội đồng minh oan hoàn toàn và ghi nhận thái độ liêm chính của bạn, dù kẻ cầm đầu tỏ ra hậm hực.',
                },
                effects: { smarts: 4, karma: 10, happiness: 6, stress: -6 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_caught_suspicion: {
        id: 's2_caught_suspicion',
        stageNumber: 2,
        prompt: {
          en: 'The disciplinary committee places your exam sheet beside two identical scripts and gives you one chance to respond before issuing a formal record.',
          vi: 'Hội đồng kỷ luật đặt bài thi của bạn cạnh hai bài giống hệt và cho bạn một cơ hội giải trình trước khi lập biên bản chính thức.',
        },
        choices: [
          {
            id: 'confess_and_retake',
            label: { en: 'Admit the mistake sincerely and request an oral re-examination', vi: 'Thành khẩn thừa nhận sai lầm và xin thi vấn đáp lại' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The dean appreciates your honesty over defiance, assigning a supervised retake instead of suspension.',
                  vi: 'Trưởng khoa ghi nhận sự cầu thị, cho phép bạn làm bài thi lại có giám sát thay vì đình chỉ học tập.',
                },
                effects: { smarts: 2, karma: 4, happiness: -4, stress: 6 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'deny_everything',
            label: { en: 'Insist the overlap was purely coincidence', vi: 'Khăng khăng sự trùng khớp chỉ là ngẫu nhiên' },
            outcomes: [
              {
                weight: 35,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Without direct proof linking your account, the committee drops the charge—leaving you with a high grade and lingering guilt.',
                  vi: 'Do thiếu bằng chứng trực tiếp gắn với tài khoản của bạn, hội đồng tạm khép hồ sơ — bạn giữ được điểm cao nhưng mang tâm lý nặng nề.',
                },
                effects: { smarts: 3, karma: -10, stress: 10 },
                tone: 'neutral',
                nextNodeId: null,
              },
              {
                weight: 65,
                text: {
                  en: 'A classmate turns over the group chat logs; you receive a zero on the paper and a formal academic reprimand.',
                  vi: 'Một bạn học giao nộp lịch sử nhóm kín; bạn bị điểm 0 môn thi và nhận cảnh cáo học vụ chính thức.',
                },
                effects: { smarts: -5, happiness: -12, karma: -10, stress: 14 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_integrity_reward: {
        id: 's3_integrity_reward',
        stageNumber: 3,
        prompt: {
          en: 'Your honest exam script ranks among the top percentile on the revised paper. A senior professor invites you to join an honors seminar.',
          vi: 'Bài thi trung thực của bạn lọt nhóm điểm cao nhất trong bộ đề thay thế. Một giáo sư đầu ngành mời bạn tham gia lớp nghiên cứu danh dự.',
        },
        choices: [
          {
            id: 'accept_honors_invite',
            label: { en: 'Accept the honors invitation with gratitude', vi: 'Trân trọng nhận lời mời tham gia lớp danh dự' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your reputation for academic integrity opens prestigious mentorship and strengthens both Smarts and Karma.',
                  vi: 'Uy tín về sự trung thực học thuật mở ra cơ hội được cố vấn chuyên sâu, nâng cao rõ rệt Trí tuệ và Nhân phẩm.',
                },
                effects: { smarts: 6, karma: 12, happiness: 10, stress: -8 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'dil_corporate_fraud',
    category: 'dilemma',
    icon: 'moralDilemma',
    title: { en: 'Off-Book Accounting & Insider Tip', vi: 'Sổ Sách Kép & Tin Nội Gián Doanh Nghiệp' },
    minAge: 21,
    maxAge: 68,
    totalStages: 3,
    entryNodeId: 's1',
    requiresCareer: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Staying late at the office in {city}, you uncover a hidden spreadsheet showing your division director inflating quarterly revenue by {usd:14000000}. Minutes later, the director quietly invites you into a conference room and offers a {usd:22000} "retention bonus" plus an advance stock tip to stay silent.',
          vi: 'Ở lại làm muộn tại văn phòng ở {city}, bạn tình cờ phát hiện bảng tính ẩn cho thấy giám đốc bộ phận thổi phồng doanh thu quý thêm {usd:14000000}. Vài phút sau, ông ta mời bạn vào phòng họp kín và đề nghị khoản "thưởng giữ chân" {usd:22000} cùng tin nội gián cổ phiếu để giữ im lặng.',
        },
        choices: [
          {
            id: 'collect_evidence_whistleblow',
            label: { en: 'Archive encrypted audit logs and prepare a regulatory report', vi: 'Sao lưu nhật ký kiểm toán mã hóa và lập hồ sơ tố giác gửi cơ quan quản lý' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You preserve timestamped ledger exports safely off-network before leaving the building.',
                  vi: 'Bạn lưu trữ an toàn các bản xuất sổ cái có dấu thời gian ra ngoài mạng nội bộ trước khi rời tòa nhà.',
                },
                nextNodeId: 's2_regulator_meeting',
              },
            ],
          },
          {
            id: 'take_hush_bonus',
            label: { en: 'Accept the {usd:22000} payout and sign the quiet confidentiality memo', vi: 'Nhận khoản tiền {usd:22000} và ký biên bản bảo mật im lặng' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The transfer clears cleanly into a private account, yet two months later national financial inspectors arrive unannounced on your floor.',
                  vi: 'Khoản tiền chuyển gọn vào tài khoản cá nhân, nhưng hai tháng sau thanh tra tài chính bất ngờ xuất hiện tại tầng làm việc của bạn.',
                },
                effects: { cash: 22000, karma: -14, stress: 12 },
                nextNodeId: 's2_inspector_knock',
              },
            ],
          },
          {
            id: 'refuse_and_distance',
            label: { en: 'Decline the money flatly and request an immediate department transfer', vi: 'Từ chối thẳng thừng khoản tiền và xin chuyển bộ phận ngay lập tức' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You step cleanly away from the tainted division before the scandal erupts, keeping your integrity intact.',
                  vi: 'Bạn chủ động rút khỏi bộ phận có dấu hiệu sai phạm trước khi bê bối nổ ra, giữ vững sự liêm chính.',
                },
                effects: { karma: 8, stress: -4, happiness: 4 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_regulator_meeting: {
        id: 's2_regulator_meeting',
        stageNumber: 2,
        prompt: {
          en: 'Financial regulators confirm your ledger evidence exposes massive investor fraud and offer formal whistleblower protection—with a statutory bounty once enforcement closes.',
          vi: 'Cơ quan giám sát tài chính xác nhận chứng cứ sổ cái của bạn phanh phui vụ gian lận quy mô lớn và đề xuất cơ chế bảo vệ người tố cáo kèm khoản thưởng theo luật định.',
        },
        choices: [
          {
            id: 'testify_formally',
            label: { en: 'Sign the protected whistleblower affidavit', vi: 'Ký bản tường trình người tố cáo được bảo vệ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your evidence halts the fraud before pension funds suffer catastrophic losses. You receive an official {usd:19500} whistleblower award and industry respect.',
                  vi: 'Chứng cứ của bạn chặn đứng vụ gian lận trước khi quỹ hưu trí chịu thiệt hại nặng. Bạn nhận thưởng tố giác {usd:19500} cùng sự kính trọng trong ngành.',
                },
                effects: { cash: 19500, karma: 16, smarts: 4, happiness: 12, stress: -8 },
                popularityDelta: 8,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_inspector_knock: {
        id: 's2_inspector_knock',
        stageNumber: 2,
        prompt: {
          en: 'Inspectors ask pointed questions about your unusual "retention bonus" while the director urges you over encrypted chat to deny everything.',
          vi: 'Thanh tra đặt câu hỏi trực diện về khoản "thưởng giữ chân" bất thường trong khi vị giám đốc nhắn tin mã hóa thúc giục bạn phủ nhận tất cả.',
        },
        choices: [
          {
            id: 'hide_trail',
            label: { en: 'Stick to the cover story and delete the encrypted messages', vi: 'Giữ nguyên kịch bản che giấu và xóa sạch tin nhắn mã hóa' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You survive the initial audit interview, yet forensic accountants flag the wire transfer for a deeper cold-case review years down the road.',
                  vi: 'Bạn tạm vượt qua buổi thẩm vấn ban đầu, nhưng kiểm toán pháp y đã đánh dấu giao dịch để tiếp tục điều tra sâu trong những năm tới.',
                },
                effects: { karma: -8, stress: 10 },
                scheduleArc: { arcEventId: 'arc_cold_case_inquiry', delayMinYears: 2, delayMaxYears: 4 },
                setStoryFlag: 'corporate_coverup',
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'cooperate_and_return',
            label: { en: 'Cooperate fully and forfeit the hush payment for immunity', vi: 'Hợp tác toàn diện và nộp lại khoản tiền lót tay để được miễn truy cứu' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Prosecutors grant you full immunity as a cooperating witness. You return the tainted funds and walk away with your freedom and career intact.',
                  vi: 'Công tố viên miễn truy cứu trách nhiệm nhờ sự hợp tác thành khẩn. Bạn hoàn trả số tiền sai phạm và giữ trọn tự do lẫn sự nghiệp.',
                },
                effects: { cash: -22000, karma: 10, stress: -10, happiness: 4 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'dil_station_briefcase',
    category: 'dilemma',
    icon: 'moralDilemma',
    title: { en: 'The Unattended Briefcase', vi: 'Chiếc Cặp Tiền Bỏ Quên Tại Nhà Ga' },
    minAge: 16,
    maxAge: 88,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Waiting for the last evening train at {station}, you notice an unlatched leather briefcase resting alone on the far bench. Inside sit crisp bundled banknotes totaling roughly {usd:14000} alongside a child’s hospital billing folder.',
          vi: 'Đợi chuyến tàu cuối ngày tại {station}, bạn thấy một chiếc cặp da mở hé nằm lẻ loi trên băng ghế cuối. Bên trong là nhiều xấp tiền mặt ước tính khoảng {usd:14000} đặt cạnh tập hồ sơ viện phí của một em nhỏ.',
        },
        choices: [
          {
            id: 'wait_for_owner',
            label: { en: 'Keep watch beside the bench and check the hospital folder for a contact number', vi: 'Ngồi trông chiếc cặp và tìm số điện thoại liên hệ trên hồ sơ viện phí' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Ten minutes later, a pale, breathless man runs down the platform scanning every bench in sheer panic.',
                  vi: 'Mười phút sau, một người đàn ông mặt tái mét, thở hổn hển chạy dọc sân ga tìm kiếm trong hoảng loạn.',
                },
                nextNodeId: 's2_owner_returns',
              },
            ],
          },
          {
            id: 'turn_in_station_police',
            label: { en: 'Carry the briefcase directly to the {police} lost-and-found desk', vi: 'Mang thẳng chiếc cặp giao cho bàn trực {police} tại nhà ga' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Officers log every bill and contact the hospital family immediately. You leave a calm receipt and continue home.',
                  vi: 'Cảnh sát lập biên bản đầy đủ và liên hệ ngay với gia đình tại bệnh viện. Bạn ký xác nhận rồi bình thản ra về.',
                },
                effects: { karma: 14, happiness: 10, stress: -6 },
                scheduleArc: { arcEventId: 'arc_stranger_repayment', delayMinYears: 2, delayMaxYears: 5 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'walk_away_with_cash',
            label: { en: 'Snap the briefcase shut and walk briskly toward the taxi exit', vi: 'Đóng khóa chiếc cặp và bước nhanh ra phía cửa đón taxi' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Near the turnstiles, a station security guard glances at the distinctive leather handle while a PA announcement calls out for a missing medical briefcase.',
                  vi: 'Gần cổng soát vé, bảo vệ nhà ga liếc nhìn quai cặp da nổi bật đúng lúc loa phát thanh thông báo tìm chiếc cặp đựng tiền viện phí bị thất lạc.',
                },
                nextNodeId: 's2_turnstile_check',
              },
            ],
          },
        ],
      },
      s2_owner_returns: {
        id: 's2_owner_returns',
        stageNumber: 2,
        prompt: {
          en: 'After verifying the patient name on the folder, the man breaks down in relief—explaining the money was his family’s entire surgical deposit—and presses {usd:1200} into your hand in gratitude.',
          vi: 'Sau khi xác nhận đúng tên bệnh nhi trong hồ sơ, người đàn ông bật khóc nhẹ nhõm — cho biết đó là toàn bộ tiền phẫu thuật của gia đình — và gửi bạn {usd:1200} để cảm tạ.',
        },
        choices: [
          {
            id: 'decline_keep_surgery_fund',
            label: { en: 'Refuse the cash gently so every dollar goes toward the surgery', vi: 'Nhẹ nhàng từ chối để gia đình giữ trọn vẹn tiền phẫu thuật cho cháu bé' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The father memorizes your name with deep gratitude and promises never to forget your kindness.',
                  vi: 'Người cha khắc ghi tên bạn với lòng biết ơn sâu sắc và hứa sẽ không bao giờ quên ân tình này.',
                },
                effects: { karma: 20, happiness: 14, stress: -10 },
                scheduleArc: { arcEventId: 'arc_stranger_repayment', delayMinYears: 2, delayMaxYears: 5 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'accept_finder_gift',
            label: { en: 'Accept a modest {usd:500} token and wish the child a full recovery', vi: 'Nhận tượng trưng {usd:500} và chúc em nhỏ phẫu thuật thành công' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You share a warm handshake before boarding the last train home with clear conscience.',
                  vi: 'Hai người bắt tay ấm áp trước khi bạn lên chuyến tàu cuối về nhà với tâm thế thanh thản.',
                },
                effects: { cash: 500, karma: 12, happiness: 10 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_turnstile_check: {
        id: 's2_turnstile_check',
        stageNumber: 2,
        prompt: {
          en: 'Overhead platform cameras swivel softly as you near the exit gate. You can still return the briefcase or slip into the crowded street.',
          vi: 'Camera nhà ga hướng về phía cổng ra. Bạn vẫn còn cơ hội hoàn trả chiếc cặp hoặc hòa vào dòng người ngoài phố.',
        },
        choices: [
          {
            id: 'slip_out_keep_cash',
            label: { en: 'Blend into the crowd and keep the {usd:14000}', vi: 'Lẫn vào đám đông và giữ trọn {usd:14000}' },
            outcomes: [
              {
                weight: 60,
                text: {
                  en: 'You make it home with {usd:14000} in cash, though the memory of that hospital folder weighs heavily—and station CCTV footage remains archived.',
                  vi: 'Bạn mang được {usd:14000} về nhà, nhưng hình ảnh tập hồ sơ bệnh nhi ám ảnh lương tâm — và dữ liệu camera nhà ga vẫn được lưu lại.',
                },
                effects: { cash: 14000, karma: -22, happiness: -6, stress: 12 },
                scheduleArc: { arcEventId: 'arc_cold_case_inquiry', delayMinYears: 2, delayMaxYears: 4 },
                tone: 'crime',
                nextNodeId: null,
              },
              {
                weight: 40,
                text: {
                  en: 'Transit officers stop you at the turnstile after spotting you on live CCTV, opening a formal theft prosecution.',
                  vi: 'Cảnh sát nhà ga chặn bạn ngay cổng soát vé sau khi phát hiện qua camera trực tiếp và lập hồ sơ truy tố tội chiếm đoạt tài sản.',
                },
                effects: { karma: -18, stress: 16 },
                triggerTrial: {
                  chargeTitle: { en: 'Grand Theft of Lost Medical Funds', vi: 'Chiếm đoạt Tài sản Giá trị lớn tại Nhà ga' },
                  chargeSummary: {
                    en: 'Caught on transit CCTV walking away with an unattended briefcase containing {usd:14000} in hospital funds.',
                    vi: 'Bị camera nhà ga ghi lại hành vi mang đi chiếc cặp chứa {usd:14000} tiền viện phí bị bỏ quên.',
                  },
                  severity: 'moderate',
                  violent: false,
                  basePrisonYears: 2,
                  fineUsd: 5500,
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'turn_back_deliver',
            label: { en: 'Stop, turn around, and hand the briefcase straight to the guard', vi: 'Dừng lại, quay ngược vào trong và trao nguyên vẹn chiếc cặp cho bảo vệ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The guard thanks you warmly for bringing it to the desk. You ride home poorer in cash yet relieved in conscience.',
                  vi: 'Nhân viên bảo vệ cảm ơn bạn vì đã kịp thời bàn giao. Bạn ra về nhẹ lòng và giữ được nhân phẩm.',
                },
                effects: { karma: 10, happiness: 6, stress: -6 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'dil_hit_and_run',
    category: 'dilemma',
    icon: 'emergencyRescue',
    title: { en: 'Midnight Hit-and-Run Witness', vi: 'Nhân Chứng Vụ Tai Nạn Bỏ Chạy Nửa Đêm' },
    minAge: 16,
    maxAge: 86,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'On a rain-slick avenue in {city}, a silver luxury coupe clips an evening cyclist at high speed and accelerates away without braking. You clearly read the license plate as the cyclist lies motionless beside the curb.',
          vi: 'Trên đại lộ trơn mưa ở {city}, một chiếc coupe sang màu bạc tông mạnh vào người đi xe đạp rồi nhấn ga bỏ chạy. Bạn kịp đọc rõ biển số xe trong khi nạn nhân nằm bất động bên lề đường.',
        },
        choices: [
          {
            id: 'render_aid_call_ems',
            label: { en: 'Rush to render first aid, shield traffic, and call an ambulance', vi: 'Lao tới sơ cứu, cảnh báo xe cộ và gọi cấp cứu ngay lập tức' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You stabilize the cyclist’s airway and log the license plate before paramedics arrive. An hour later, a sharp-dressed fixer approaches you outside the hospital.',
                  vi: 'Bạn giữ thông đường thở cho nạn nhân và ghi lại biển số trước khi xe cứu thương tới. Một giờ sau, một người môi giới ăn mặc bảnh bao tiến tới gặp bạn ngoài cổng bệnh viện.',
                },
                effects: { karma: 10 },
                nextNodeId: 's2_fixer_bribe',
              },
            ],
          },
          {
            id: 'call_anonymous_leave',
            label: { en: 'Call emergency services anonymously from the sidewalk and walk away', vi: 'Gọi cấp cứu ẩn danh từ vỉa hè rồi lặng lẽ rời đi' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Paramedics reach the cyclist in time to save their life, though detectives never identify the speeding driver.',
                  vi: 'Xe cấp cứu kịp đưa nạn nhân qua cơn nguy kịch, nhưng cảnh sát không tìm ra danh tính tài xế gây tai nạn.',
                },
                effects: { karma: 2, stress: 5 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_fixer_bribe: {
        id: 's2_fixer_bribe',
        stageNumber: 2,
        prompt: {
          en: 'The fixer lowers his voice: the driver is a prominent heir in {city} and offers {usd:12000} cash right now if you "misremember" the license plate when {police} take your statement.',
          vi: 'Người môi giới hạ giọng: người cầm lái là con trai một gia thế lớn tại {city}, sẵn sàng trả ngay {usd:12000} tiền mặt nếu bạn "nhớ nhầm" biển số khi làm việc với {police}.',
        },
        choices: [
          {
            id: 'refuse_bribe_testify',
            label: { en: 'Reject the bribe coldly and give {police} the exact plate and fixer’s description', vi: 'Từ chối thẳng thừng tiền hối lộ và khai chính xác biển số cùng người môi giới cho {police}' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Officers arrest the reckless driver by sunrise and charge the fixer with witness tampering.',
                  vi: 'Cảnh sát bắt giữ tài xế gây tai nạn ngay sáng hôm sau và khởi tố thêm tội mua chuộc nhân chứng.',
                },
                nextNodeId: 's3_justice_served',
              },
            ],
          },
          {
            id: 'accept_hush_money',
            label: { en: 'Take the {usd:12000} envelope and claim the rain obscured the plate', vi: 'Nhận phong bì {usd:12000} và khai trời mưa không nhìn rõ biển số' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The investigation stalls and you pocket {usd:12000}—yet a nearby traffic camera captured your conversation outside the hospital.',
                  vi: 'Cuộc điều tra rơi vào ngõ cụt và bạn nhận {usd:12000} — nhưng một camera giao thông gần cổng bệnh viện đã ghi lại cuộc gặp của bạn.',
                },
                effects: { cash: 12000, karma: -20, stress: 12 },
                scheduleArc: { arcEventId: 'arc_cold_case_inquiry', delayMinYears: 2, delayMaxYears: 4 },
                setStoryFlag: 'hit_and_run_bribe',
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_justice_served: {
        id: 's3_justice_served',
        stageNumber: 3,
        prompt: {
          en: 'The surviving cyclist—a gifted robotics engineer—recovers fully in the ward and thanks you personally for saving both their life and justice.',
          vi: 'Người đi xe đạp sống sót — vốn là một kỹ sư robot tài năng — bình phục hoàn toàn và đích thân cảm ơn bạn vì đã cứu mạng lẫn bảo vệ công lý.',
        },
        choices: [
          {
            id: 'wish_recovery',
            label: { en: 'Wish them a full recovery and decline publicity', vi: 'Chúc họ sớm bình phục hoàn toàn và từ chối phô trương' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your quiet heroism earns genuine respect across {city}, planting a lifelong bond of gratitude.',
                  vi: 'Hành động nghĩa hiệp thầm lặng mang lại sự nể trọng chân thành và mở ra mối nhân duyên biết ơn lâu dài.',
                },
                effects: { karma: 18, happiness: 14, stress: -8 },
                popularityDelta: 6,
                scheduleArc: { arcEventId: 'arc_stranger_repayment', delayMinYears: 2, delayMaxYears: 5 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'dil_estranged_relative',
    category: 'dilemma',
    icon: 'moralDilemma',
    title: { en: 'The Estranged Relative’s Plea', vi: 'Lời Cầu Cứu Từ Người Họ Hàng Xa Cách' },
    minAge: 20,
    maxAge: 84,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'An estranged cousin you have not spoken to in eight years shows up unannounced at your doorstep in {city}, pleading for an urgent {usd:3500} loan to cover emergency clinic bills.',
          vi: 'Một người anh em họ đã tám năm không liên lạc bất ngờ tìm tới tận cửa nhà bạn ở {city}, khẩn thiết vay gấp {usd:3500} để chi trả viện phí cấp cứu.',
        },
        choices: [
          {
            id: 'verify_hospital_bill',
            label: { en: 'Ask calmly to review the clinic invoice before transferring anything', vi: 'Bình tĩnh đề nghị xem hóa đơn bệnh viện trước khi chuyển tiền' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your cousin hesitates and admits half the sum is for an actual clinic bill—while the rest is owed to unlicensed loan sharks threatening him tonight.',
                  vi: 'Người họ hàng ngập ngừng rồi thú nhận chỉ một nửa là tiền viện phí thật — phần còn lại là nợ tín dụng đen đang đòi ráo riết trong đêm.',
                },
                effects: { smarts: 2 },
                nextNodeId: 's2_truth_revealed',
              },
            ],
          },
          {
            id: 'lend_blindly',
            label: { en: 'Transfer {usd:3500} immediately out of family loyalty', vi: 'Chuyển ngay {usd:3500} vì tình nghĩa gia đình' },
            costUsd: 3500,
            outcomes: [
              {
                weight: 45,
                modifiers: { karmaHigh: 20 },
                text: {
                  en: 'Your generosity pulls them back from the brink. Two years later they repay every dollar with sincere remorse.',
                  vi: 'Sự hào phóng của bạn giúp họ vượt qua vực sâu. Họ giữ lời cam kết và trân trọng ân nghĩa suốt đời.',
                },
                effects: { cash: -3500, karma: 14, happiness: 8 },
                scheduleArc: { arcEventId: 'arc_stranger_repayment', delayMinYears: 2, delayMaxYears: 4 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 55,
                text: {
                  en: 'You later learn the entire sum went straight to gambling creditors; your cousin stops answering messages the next morning.',
                  vi: 'Sau đó bạn mới biết toàn bộ số tiền bị ném vào nợ cờ bạc; người họ hàng chặn liên lạc ngay sáng hôm sau.',
                },
                effects: { cash: -3500, happiness: -8, stress: 10 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'refuse_firmly',
            label: { en: 'Express sympathy yet maintain firm financial boundaries', vi: 'Bày tỏ sự cảm thông nhưng giữ vững ranh giới tài chính' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your cousin leaves visibly disappointed, yet you avoid entanglement in opaque private debts.',
                  vi: 'Người họ hàng ra về đầy thất vọng, nhưng bạn tránh được việc vướng vào những khoản nợ thiếu minh bạch.',
                },
                effects: { stress: -2, karma: -2 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_truth_revealed: {
        id: 's2_truth_revealed',
        stageNumber: 2,
        prompt: {
          en: 'With the full truth on the table, your cousin sits with head bowed waiting for your decision.',
          vi: 'Khi toàn bộ sự thật đã rõ ràng, người họ hàng cúi đầu chờ quyết định của bạn.',
        },
        choices: [
          {
            id: 'pay_clinic_directly',
            label: { en: 'Pay the {usd:1600} clinic invoice directly and connect them with legal aid', vi: 'Thanh toán trực tiếp {usd:1600} viện phí và giới thiệu tư vấn pháp lý' },
            costUsd: 1600,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You protect the patient’s care without feeding illegal lenders, earning deep family respect and lasting Karma.',
                  vi: 'Bạn bảo đảm việc chữa bệnh mà không tiếp tay cho tín dụng đen, nhận được sự kính trọng từ cả gia đình.',
                },
                effects: { cash: -1600, karma: 15, happiness: 10, smarts: 2, stress: -6 },
                familyRelDelta: 8,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'decline_after_deception',
            label: { en: 'Decline financial aid due to the initial dishonesty', vi: 'Từ chối hỗ trợ tài chính vì đã thiếu trung thực ngay từ đầu' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You stand firm on honesty and close the door calmly, protecting your savings.',
                  vi: 'Bạn giữ vững nguyên tắc trung thực và khép cửa điềm tĩnh, bảo toàn tiền tiết kiệm.',
                },
                effects: { karma: 2, stress: -4 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== 5. DELAYED MULTI-YEAR STORY ARC FOLLOW-UPS (4 TREES) ====================
  {
    id: 'arc_robber_revenge',
    category: 'arc_followup',
    icon: 'robberMugging',
    dangerCue: 'crime',
    title: { en: 'A Familiar Silhouette Returns', vi: 'Bóng Dáng Kẻ Cướp Năm Xưa Quay Trở Lại' },
    minAge: 17,
    maxAge: 95,
    totalStages: 3,
    entryNodeId: 's1',
    isFollowUpArc: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Years after escaping that late-night alley encounter in {district}, you freeze at a crosswalk: the exact same scarred mugger locks eyes with you from across the street and mutters to an accomplice as they cross toward your side.',
          vi: 'Nhiều năm sau lần thoát khỏi vụ cướp đêm ở {district}, bạn khựng lại tại vạch sang đường: chính tên cướp có vết sẹo năm xưa vừa nhìn chằm chằm vào bạn từ bên kia đường và ra hiệu cho đồng bọn băng sang.',
        },
        choices: [
          {
            id: 'enter_busy_store_call',
            label: { en: 'Step straight into a busy pharmacy and quietly alert {police}', vi: 'Bước thẳng vào hiệu thuốc đông người và âm thầm báo {police}' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Patrol officers recognize the repeat offender’s description immediately and converge on the block within minutes.',
                  vi: 'Cảnh sát tuần tra nhận ngay đặc điểm đối tượng tái phạm và lập tức bao vây khu phố chỉ sau vài phút.',
                },
                nextNodeId: 's2_final_arrest',
              },
            ],
          },
          {
            id: 'confront_in_alley',
            label: { en: 'Stand your ground firmly on the brightly lit avenue', vi: 'Đứng vững tại chỗ ngay trên đại lộ sáng đèn' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 65,
                modifiers: { martialArtsBonus: 35, healthHigh: 20 },
                text: {
                  en: 'You deflect his reckless shove cleanly and hold him down as shopkeepers rush out to assist until {police} arrive.',
                  vi: 'Bạn gạt gọn cú xô liều lĩnh và khống chế hắn tại chỗ khi các chủ tiệm xung quanh chạy ra hỗ trợ chờ {police}.',
                },
                nextNodeId: 's2_final_arrest',
              },
              {
                weight: 35,
                text: {
                  en: 'His accomplice clips your jaw with a brass knuckle before sirens scatter both men into the traffic.',
                  vi: 'Tên đồng bọn bất ngờ đánh lén vào hàm bạn trước khi tiếng còi cảnh sát khiến cả hai tháo chạy vào dòng xe.',
                },
                effects: { health: -15, stress: 15 },
                inflictInjury: 'concussion',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_final_arrest: {
        id: 's2_final_arrest',
        stageNumber: 2,
        prompt: {
          en: '{police} place the repeat offender in handcuffs permanently, closing the open file from years ago.',
          vi: '{police} còng tay đối tượng tái phạm nguy hiểm, khép lại vĩnh viễn hồ sơ vụ cướp từ nhiều năm trước.',
        },
        choices: [
          {
            id: 'close_revenge_arc',
            label: { en: 'Confirm your prior statement and put the threat behind you forever', vi: 'Xác nhận lại hồ sơ cũ và khép lại mối đe dọa vĩnh viễn' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Justice finally catches up to your old assailant. You receive a {usd:2000} witness compensation grant and lasting peace of mind.',
                  vi: 'Công lý cuối cùng cũng bắt kịp kẻ cũ. Bạn nhận khoản hỗ trợ nhân chứng {usd:2000} và hoàn toàn yên tâm sinh sống.',
                },
                effects: { cash: 2000, happiness: 10, karma: 8, stress: -12 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'arc_cursed_antique',
    category: 'arc_followup',
    icon: 'ghostHaunting',
    dangerCue: 'ghost',
    title: { en: 'The Escalating Antique Curse', vi: 'Lời Nguyền Cổ Vật Trỗi Dậy' },
    minAge: 17,
    maxAge: 95,
    totalStages: 3,
    entryNodeId: 's1',
    isFollowUpArc: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Years after keeping the antique ring from the sealed lacquer box, hairline fractures of pale frost crawl across your bedroom ceiling every night at midnight. Every lightbulb shatters when you wake.',
          vi: 'Nhiều năm sau khi giữ lại chiếc nhẫn cổ từ hộp sơn mài niêm phong, những vết sương giá mỏng lan khắp trần phòng ngủ mỗi nửa đêm. Bóng đèn liên tục nổ vỡ mỗi khi bạn giật mình tỉnh dậy.',
        },
        choices: [
          {
            id: 'hire_master_exorcist',
            label: { en: 'Summon a senior {exorcist} to perform a permanent sealing rite', vi: 'Mời bậc cao nhân {exorcist} tiến hành lễ phong ấn vĩnh viễn' },
            costUsd: 2500,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'After an intense three-hour ceremony, the frost evaporates in a single warm gust and the ring turns dull and completely inert.',
                  vi: 'Sau nghi lễ trang nghiêm kéo dài ba giờ, toàn bộ sương lạnh tan biến trong luồng gió ấm và chiếc nhẫn trở nên bình thường hoàn toàn.',
                },
                effects: { cash: -2500, happiness: 10, karma: 8, stress: -16 },
                clearHaunted: true,
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'melt_down_ring',
            label: { en: 'Cast the cursed ring into a furnace to break the tether yourself', vi: 'Tự nung chảy chiếc nhẫn nguyền rủa để cắt đứt liên kết' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 60,
                modifiers: { healthHigh: 20, karmaHigh: 20 },
                text: {
                  en: 'The gold melts into a bright white flash; the oppressive weight vanishes from your life forever.',
                  vi: 'Vàng tan chảy trong luồng sáng trắng rực rỡ; cảm giác nặng nề biến mất vĩnh viễn khỏi cuộc sống của bạn.',
                },
                effects: { happiness: 8, stress: -12 },
                clearHaunted: true,
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 40,
                text: {
                  en: 'A burst of freezing backlash leaves you gasping with severe psychological trauma before the curse finally dissipates.',
                  vi: 'Luồng phản chấn lạnh buốt khiến bạn sang chấn tâm lý nặng trước khi lời nguyền cuối cùng tan biến.',
                },
                effects: { health: -14, happiness: -10, stress: 18 },
                inflictInjury: 'psychological_trauma',
                clearHaunted: true,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'mutant_devour_curse',
            label: { en: 'Absorb the lingering spectral energy into your Mutant core', vi: 'Hấp thụ toàn bộ linh khí nguyền rủa vào lõi Dị nhân' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You draw the ancient malice directly into your bloodstream and refine it into pure vigor. The curse is annihilated forever.',
                  vi: 'Bạn thu toàn bộ oán khí cổ xưa vào dòng máu và chuyển hóa thành nguồn sinh lực thuần túy. Lời nguyền bị xóa sổ hoàn toàn.',
                },
                effects: { health: 10, happiness: 10, stress: -15 },
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'arc_stranger_repayment',
    category: 'arc_followup',
    icon: 'emergencyRescue',
    title: { en: 'An Unexpected Debt Repaid', vi: 'Ân Nghĩa Năm Xưa Được Đền Đáp' },
    minAge: 18,
    maxAge: 95,
    totalStages: 2,
    entryNodeId: 's1',
    isFollowUpArc: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'A polite formal invitation arrives from a thriving venture founder in {city}. At a quiet tea room, you immediately recognize the person whose family crisis you helped resolve years ago.',
          vi: 'Một tấm thiệp mời trang trọng được gửi từ nhà sáng lập một quỹ đầu tư thành đạt tại {city}. Tại phòng trà yên tĩnh, bạn nhận ra ngay người mà bạn từng giúp đỡ lúc hoạn nạn nhiều năm trước.',
        },
        choices: [
          {
            id: 'listen_warmly',
            label: { en: 'Sit down warmly and catch up on how their family is doing', vi: 'Ngồi trò chuyện ấm áp và hỏi thăm tình hình gia đình họ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They share that their family made a complete recovery and their company just completed a major exit—insisting on sharing a dedicated angel allocation with you.',
                  vi: 'Họ xúc động kể rằng gia đình đã bình an trọn vẹn và công ty vừa gọi vốn thành công lớn — nhất quyết dành tặng bạn một suất cổ phần thiên thần.',
                },
                nextNodeId: 's2_gratitude_choice',
              },
            ],
          },
        ],
      },
      s2_gratitude_choice: {
        id: 's2_gratitude_choice',
        stageNumber: 2,
        prompt: {
          en: 'They slide a clean legal dividend check worth {usd:28000} across the table alongside an open executive mentorship offer.',
          vi: 'Họ trang trọng đặt trước mặt bạn tấm séc cổ tức hợp pháp trị giá {usd:28000} cùng lời mời cố vấn sự nghiệp dài hạn.',
        },
        choices: [
          {
            id: 'accept_venture_payout',
            label: { en: 'Accept the {usd:28000} gratitude payout with sincere thanks', vi: 'Trân trọng nhận khoản tri ân {usd:28000}' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Kindness planted years ago blossoms into a life-changing {usd:28000} windfall and renewed faith in human decency.',
                  vi: 'Hạt mầm tử tế gieo nhiều năm trước nay nở hoa thành khoản tri ân {usd:28000} cùng niềm tin sâu sắc vào lòng nhân ái.',
                },
                effects: { cash: 28000, happiness: 16, karma: 8, stress: -12 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'accept_mentorship_network',
            label: { en: 'Request a modest gift and deep executive mentorship instead', vi: 'Nhận món quà nhỏ và chọn chương trình cố vấn chiến lược chuyên sâu' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Their private mentorship sharpens your strategic acumen significantly while elevating your public reputation across {city}.',
                  vi: 'Sự dẫn dắt tận tâm của họ nâng tầm tư duy chiến lược và uy tín của bạn rõ rệt khắp {city}.',
                },
                effects: { cash: 9500, smarts: 8, karma: 12, happiness: 14, stress: -10 },
                popularityDelta: 10,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'arc_cold_case_inquiry',
    category: 'arc_followup',
    icon: 'moralDilemma',
    title: { en: 'The Reopened Cold-Case Inquiry', vi: 'Lật Lại Hồ Sơ Điều Tra Năm Cũ' },
    minAge: 18,
    maxAge: 95,
    totalStages: 2,
    entryNodeId: 's1',
    isFollowUpArc: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Two plainclothes investigators from {police} arrive politely at your door holding newly decrypted financial and CCTV records tied to an unethical decision you made years ago.',
          vi: 'Hai điều tra viên mặc thường phục của {police} lịch sự tìm đến nhà bạn, mang theo dữ liệu tài chính và camera mới giải mã liên quan đến quyết định sai lệch của bạn nhiều năm trước.',
        },
        choices: [
          {
            id: 'hire_counsel_settle',
            label: { en: 'Retain senior legal counsel to negotiate a civil restitution settlement', vi: 'Thuê luật sư cao cấp đàm phán bồi thường dân sự khép hồ sơ' },
            costUsd: 6500,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 75,
                modifiers: { smartsHigh: 20, highWealthBonus: 20 },
                text: {
                  en: 'Your attorney negotiates full civil restitution and closes the inquiry quietly without criminal conviction.',
                  vi: 'Luật sư của bạn đàm phán hoàn tất bồi thường dân sự và khép lại cuộc điều tra êm thấm, tránh được án hình sự.',
                },
                effects: { cash: -6500, karma: 4, stress: -8 },
                tone: 'neutral',
                nextNodeId: null,
              },
              {
                weight: 25,
                text: {
                  en: 'Prosecutors decline an out-of-court settlement and formally indict you for trial.',
                  vi: 'Cơ quan công tố từ chối hòa giải ngoài tòa và chính thức ra quyết định truy tố.',
                },
                effects: { cash: -6500 },
                nextNodeId: 's2_indictment',
              },
            ],
          },
          {
            id: 'deny_without_lawyer',
            label: { en: 'Deny recollection without paying for counsel', vi: 'Phủ nhận ký ức mà không thuê luật sư bảo vệ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Confronted with timestamped digital records, investigators issue a formal courtroom summons.',
                  vi: 'Trước các bằng chứng số có dấu thời gian rõ ràng, cơ quan điều tra ban hành lệnh triệu tập hầu tòa.',
                },
                nextNodeId: 's2_indictment',
              },
            ],
          },
        ],
      },
      s2_indictment: {
        id: 's2_indictment',
        stageNumber: 2,
        prompt: {
          en: 'A district prosecutor files formal obstruction and illicit-gain charges stemming from the reopened cold case.',
          vi: 'Viện kiểm sát lập cáo trạng chính thức về hành vi che giấu và thu lợi bất chính từ hồ sơ vừa được lật lại.',
        },
        choices: [
          {
            id: 'enter_courtroom_trial',
            label: { en: 'Prepare your defense for the courtroom hearing', vi: 'Chuẩn bị bào chữa cho phiên xét xử tại tòa án' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your past has caught up with you—your case is now scheduled before a judge.',
                  vi: 'Sai lầm quá khứ đã tìm tới — vụ án của bạn chính thức được đưa ra xét xử trước tòa.',
                },
                triggerTrial: {
                  chargeTitle: { en: 'Obstruction & Unlawful Financial Gain', vi: 'Che giấu Tội phạm & Thu lợi Bất chính' },
                  chargeSummary: {
                    en: 'Newly decrypted evidence linked your name to a prior bribery or illicit cash cover-up.',
                    vi: 'Chứng cứ mới giải mã chỉ ra liên đới của bạn trong vụ che giấu tài chính hoặc nhận tiền bịt miệng trước đây.',
                  },
                  severity: 'moderate',
                  violent: false,
                  basePrisonYears: 2,
                  fineUsd: 10000,
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },
];
