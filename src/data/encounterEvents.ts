import type { MultiStageEventSpec } from '../types';

/**
 * High-Stakes Multi-Stage Encounter Suites (13 full 3-stage branching trees)
 * - 4 Paranormal & Ghost Encounters
 * - 5 Robbers, Muggers & Home Invasions
 * - 4 Serial Killers, Stalkers & Abductions
 *
 * All cash amounts are stored strictly in raw USD.
 * Tokens `{city}`, `{district}`, `{landmark}`, `{station}`, `{police}`, `{exorcist}`, `{property}`, `{family}`
 * are dynamically resolved per country (`VN`, `US`, `KR`, `JP`, `UK`) at runtime.
 */
export const ENCOUNTER_MULTI_STAGE_EVENTS: MultiStageEventSpec[] = [
  // ==================== 1. PARANORMAL & GHOST ENCOUNTERS (4 TREES) ====================
  {
    id: 'para_hallway_footsteps',
    category: 'paranormal',
    icon: 'ghostHaunting',
    dangerCue: 'ghost',
    title: { en: '3:00 AM Hallway Footsteps', vi: 'Tiếng Bước Chân Lúc 3 Giờ Sáng' },
    minAge: 16,
    maxAge: 95,
    totalStages: 3,
    entryNodeId: 's1',
    requiresPropertyOrRental: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'At exactly 3:07 AM inside {property}, slow, measured footsteps pace along the empty upper hallway. Your breath fogs in the sudden chill, and a framed photograph slides off the mantel without a draft.',
          vi: 'Đúng 3 giờ 07 phút sáng trong {property}, những bước chân chậm rãi vang lên dọc hành lang tầng trên vốn không một bóng người. Hơi thở bạn bỗng hóa thành làn sương lạnh, và một khung ảnh trượt khỏi kệ dù cửa sổ đóng kín.',
        },
        choices: [
          {
            id: 'investigate_alone',
            label: { en: 'Step into the hallway with a flashlight', vi: 'Cầm đèn pin bước ra hành lang kiểm tra' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 55,
                modifiers: { healthHigh: 15, smartsHigh: 10 },
                text: {
                  en: 'You steady your breathing and follow the frost trail toward the locked attic door.',
                  vi: 'Bạn giữ nhịp thở ổn định và lần theo vệt sương lạnh dẫn về phía cánh cửa gác mái khóa kín.',
                },
                effects: { stress: 8 },
                nextNodeId: 's2_confront',
              },
              {
                weight: 45,
                modifiers: { stressHigh: 15 },
                text: {
                  en: 'The flashlight flickers out as a translucent figure glides past the staircase landing.',
                  vi: 'Ánh đèn pin chập chờn rồi tắt lịm khi một bóng mờ lướt qua chiếu nghỉ cầu thang.',
                },
                effects: { happiness: -6, stress: 14 },
                nextNodeId: 's2_confront',
              },
            ],
          },
          {
            id: 'research_history',
            label: { en: 'Lock the door and research the property archive', vi: 'Khóa cửa phòng và tra cứu hồ sơ lịch sử ngôi nhà' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 70,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Municipal records in {city} reveal a former owner vanished here decades ago, leaving behind an unsealed cellar compartment.',
                  vi: 'Hồ sơ địa chính tại {city} tiết lộ chủ cũ từng mất tích bí ẩn nhiều thập kỷ trước, để lại một ngăn hầm chưa từng được mở.',
                },
                effects: { smarts: 2, stress: 5 },
                nextNodeId: 's2_archive',
              },
              {
                weight: 30,
                text: {
                  en: 'The records are heavily redacted, yet three soft knocks echo directly on your bedroom door.',
                  vi: 'Hồ sơ bị xóa mờ nhiều đoạn, đúng lúc ba tiếng gõ nhẹ vang lên ngay ngoài cửa phòng ngủ của bạn.',
                },
                effects: { stress: 10 },
                nextNodeId: 's2_confront',
              },
            ],
          },
          {
            id: 'ignore_sleep',
            label: { en: 'Pull the blanket up and ignore the noise', vi: 'Kéo chăn kín đầu và phớt lờ âm thanh' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The footsteps pause outside your doorway. By morning, every clock in the house has stopped at 3:07.',
                  vi: 'Tiếng bước chân dừng lại ngay trước cửa. Sáng hôm sau, toàn bộ đồng hồ trong nhà đều đứng kim lúc 3 giờ 07.',
                },
                effects: { happiness: -5, stress: 10 },
                setHaunted: true,
                nextNodeId: 's2_confront',
              },
            ],
          },
        ],
      },
      s2_confront: {
        id: 's2_confront',
        stageNumber: 2,
        prompt: {
          en: 'A pale silhouette stands motionless beside the stairwell, murmuring in a voice barely above static. The floorboards groan as the temperature plunges further.',
          vi: 'Một bóng người nhợt nhạt đứng bất động bên cầu thang, thì thầm bằng giọng nói đứt quãng như sóng nhiễu. Sàn gỗ rên lên khi nhiệt độ tiếp tục hạ sâu.',
        },
        choices: [
          {
            id: 'summon_exorcist',
            label: { en: 'Retreat until dawn and summon {exorcist}', vi: 'Rút lui chờ trời sáng và mời {exorcist} đến làm lễ' },
            costUsd: 1800,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You spend the rest of the night in a well-lit café and arrange a formal cleansing ceremony at sunrise.',
                  vi: 'Bạn thức trắng tại một quán cà phê sáng đèn và thu xếp nghi lễ thanh tẩy trang nghiêm ngay lúc bình minh.',
                },
                effects: { cash: -1800 },
                nextNodeId: 's3_ritual',
              },
            ],
          },
          {
            id: 'hold_seance',
            label: { en: 'Remain calm and ask what it wants', vi: 'Giữ bình tĩnh và hỏi linh hồn đang tìm kiếm điều gì' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 60,
                modifiers: { karmaHigh: 25, smartsHigh: 15 },
                text: {
                  en: 'The apparition points steadily toward a loose brick panel beneath the lower stairwell before fading.',
                  vi: 'Bóng mờ lặng lẽ chỉ về phía mảng gạch lỏng dưới gầm cầu thang rồi tan biến.',
                },
                nextNodeId: 's3_archive_vault',
              },
              {
                weight: 40,
                text: {
                  en: 'The air violently turns hostile; chairs overturn across the landing as an icy pressure grips your chest.',
                  vi: 'Bầu không khí lập tức trở nên thù địch; bàn ghế đổ rạp dọc hành lang trong khi luồng khí lạnh siết chặt lồng ngực bạn.',
                },
                effects: { health: -8, stress: 15 },
                nextNodeId: 's3_cursed',
              },
            ],
          },
          {
            id: 'mutant_banish',
            label: { en: 'Unleash psychic/mutant aura to consume the anomaly', vi: 'Giải phóng năng lượng dị nhân để nuốt chửng thực thể' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You channel raw mutant resonance across the hallway. The apparition shrieks once and collapses into drifting embers that strengthen your own aura. The house falls completely silent.',
                  vi: 'Bạn giải phóng luồng cộng hưởng dị nhân khắp hành lang. Thực thể rít lên một tiếng ngắn ngủi rồi tan thành tàn lửa bị bạn hấp thụ hoàn toàn. Ngôi nhà trở lại tĩnh lặng tuyệt đối.',
                },
                effects: { happiness: 8, stress: -10, sanity: -3 },
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'god_banish',
            label: { en: 'Command the wandering spirit to depart into the void', vi: 'Hạ lệnh trục xuất vong linh khỏi thực tại' },
            qualificationTag: 'god_power',
            requiresGod: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'With a single spoken syllable, the spirit bows and dissolves into serene golden light, leaving the residence permanently sanctified.',
                  vi: 'Chỉ bằng một lời phán truyền, vong linh cúi đầu tan vào luồng sáng vàng thanh khiết, khiến ngôi nhà vĩnh viễn yên bình.',
                },
                effects: { happiness: 10, karma: 5 },
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_archive: {
        id: 's2_archive',
        stageNumber: 2,
        prompt: {
          en: 'Armed with the municipal blueprints, you locate a false plaster wall behind the cellar stairs. A faint scratching sound emanates from the other side.',
          vi: 'Dựa theo bản vẽ địa chính, bạn phát hiện một bức tường thạch cao giả sau cầu thang tầng hầm. Tiếng cào nhẹ vang lên từ phía bên kia.',
        },
        choices: [
          {
            id: 'open_vault',
            label: { en: 'Pry open the hidden compartment carefully', vi: 'Cẩn thận cậy mở ngăn tường bí mật' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Inside lies a rusted tin box alongside old personal letters waiting to be put to rest.',
                  vi: 'Bên trong là một hộp thiếc gỉ sét đặt cạnh xấp thư cũ chưa bao giờ được gửi đi.',
                },
                nextNodeId: 's3_archive_vault',
              },
            ],
          },
          {
            id: 'seal_and_exorcist',
            label: { en: 'Leave it sealed and bring in {exorcist}', vi: 'Giữ nguyên hiện trạng và mời {exorcist} đến giải lễ' },
            costUsd: 1800,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You step back and wait for {exorcist} to inspect the cellar with proper rites.',
                  vi: 'Bạn lùi lại chờ {exorcist} tiến hành nghi thức kiểm tra tầng hầm theo đúng lễ nghi.',
                },
                effects: { cash: -1800 },
                nextNodeId: 's3_ritual',
              },
            ],
          },
          {
            id: 'sell_discount',
            label: { en: 'List the residence immediately at a 25% discount', vi: 'Bán gấp bất động sản ngay lập tức với giá giảm 25%' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You accept a quick cash offer from a skeptical developer and hand over the keys before sunset, leaving the haunting behind.',
                  vi: 'Bạn chấp nhận lời mua nhanh bằng tiền mặt từ một nhà đầu tư và giao chìa khóa trước hoàng hôn, chấm dứt chuỗi đêm bất an.',
                },
                effects: { stress: -12, happiness: -2 },
                sellHauntedDiscountPct: 0.25,
                clearHaunted: true,
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_ritual: {
        id: 's3_ritual',
        stageNumber: 3,
        prompt: {
          en: '{exorcist} walks each room carrying incense and sacred texts. As the final chant reaches the upper landing, the hallway temperature abruptly rises back to normal.',
          vi: '{exorcist} đi qua từng căn phòng cùng hương trầm và kinh văn. Khi bài khấn cuối cùng vang lên tại chiếu nghỉ tầng trên, nhiệt độ hành lang đột ngột ấm trở lại.',
        },
        choices: [
          {
            id: 'conclude_blessing',
            label: { en: 'Offer sincere gratitude and place the protective talisman', vi: 'Thành tâm cảm tạ và an vị bùa bình an' },
            outcomes: [
              {
                weight: 82,
                modifiers: { karmaHigh: 15 },
                text: {
                  en: 'The cleansing succeeds completely. The heavy atmosphere lifts from {property}, and you sleep peacefully for the first time in months.',
                  vi: 'Buổi lễ thanh tẩy thành công trọn vẹn. Bầu không khí nặng nề rời khỏi {property}, và bạn có giấc ngủ yên bình đầu tiên sau nhiều tháng.',
                },
                effects: { happiness: 10, karma: 6, stress: -15 },
                clearHaunted: true,
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 18,
                text: {
                  en: 'The ceremony calms the house, though {exorcist} warns the restless energy lingered slightly—requiring months of quiet vigilance.',
                  vi: 'Nghi lễ giúp ngôi nhà yên ổn hơn, nhưng {exorcist} cảnh báo tàn dư âm khí vẫn chưa dứt hẳn và cần giữ tâm thanh tịnh.',
                },
                effects: { stress: -5, happiness: 2 },
                setCurseYears: 1,
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_archive_vault: {
        id: 's3_archive_vault',
        stageNumber: 3,
        prompt: {
          en: 'Beneath the loose masonry rests a pre-war cache containing tarnished gold bullion bars and an unmailed family testament.',
          vi: 'Bên dưới lớp gạch lỏng là một hộc cất giấu từ thời trước chiến tranh gồm những thỏi vàng cổ và một bản di chúc chưa kịp trao tay.',
        },
        choices: [
          {
            id: 'deliver_testament_keep_gold',
            label: { en: 'Deliver the letters to the descendants and claim the unclaimed bullion', vi: 'Trao lại thư cho hậu duệ chủ cũ và giữ phần vàng vô chủ' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The descendants weep with relief at receiving their ancestor’s final words and insist you keep the gold cache as a finder’s reward. The footsteps never return.',
                  vi: 'Hậu duệ chủ cũ xúc động khi nhận lại di bút của tổ tiên và nhất quyết để bạn giữ số vàng cổ làm hậu tạ. Tiếng bước chân không bao giờ xuất hiện nữa.',
                },
                effects: { cash: 18500, happiness: 14, karma: 10, stress: -14 },
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'keep_all_secretly',
            label: { en: 'Pocket the gold quietly and burn the old letters', vi: 'Âm thầm giữ toàn bộ số vàng và đốt xấp thư cũ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You liquidate the gold discreetly for a substantial sum, yet a persistent chill follows you from room to room for the next three years.',
                  vi: 'Bạn bán kín số vàng thu về khoản tiền lớn, nhưng luồng khí lạnh u ám bám theo bạn suốt ba năm liền.',
                },
                effects: { cash: 26000, karma: -14, happiness: -6, stress: 12 },
                setCurseYears: 3,
                setHaunted: true,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_cursed: {
        id: 's3_cursed',
        stageNumber: 3,
        prompt: {
          en: 'The stairwell shakes violently as a framed mirror shatters beside you. You must get out of the corridor immediately.',
          vi: 'Cầu thang rung chuyển dữ dội khi tấm gương lớn vỡ tung ngay bên cạnh. Bạn buộc phải thoát khỏi hành lang ngay lập tức.',
        },
        choices: [
          {
            id: 'flee_house',
            label: { en: 'Sprint outside and stay at a hotel overnight', vi: 'Chạy ra ngoài và thuê khách sạn qua đêm' },
            costUsd: 250,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You escape the corridor shaken and exhausted. The haunting leaves lingering trauma and an active poltergeist curse on {property}.',
                  vi: 'Bạn thoát ra ngoài trong trạng thái hoảng loạn và kiệt sức. Biến cố để lại chấn thương tâm lý cùng lời nguyền vong linh bám theo {property}.',
                },
                effects: { cash: -250, happiness: -10, stress: 16 },
                inflictInjury: 'psychological_trauma',
                setCurseYears: 2,
                setHaunted: true,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'stand_ground',
            label: { en: 'Hold your ground and recite a calm prayer for peace', vi: 'Đứng vững tại chỗ và đọc lời cầu an bình tĩnh' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 60,
                modifiers: { karmaHigh: 25 },
                text: {
                  en: 'Your steady voice breaks the frenzy. The wind dies down instantly, and the heavy presence withdraws without returning.',
                  vi: 'Giọng nói điềm tĩnh của bạn làm dịu cơn cuồng nộ. Gió lạnh lập tức ngừng thổi và sự hiện diện nặng nề tan biến hoàn toàn.',
                },
                effects: { happiness: 6, karma: 8, stress: -8 },
                clearHaunted: true,
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 40,
                text: {
                  en: 'A flying wooden chair clips your shoulder before the silence returns, leaving fractured ribs and deep unease.',
                  vi: 'Một chiếc ghế gỗ bay trúng vai bạn trước khi căn nhà im bặt, để lại vết rạn xương sườn và nỗi bất an sâu sắc.',
                },
                effects: { health: -12, happiness: -8, stress: 14 },
                inflictInjury: 'fractured_ribs',
                setCurseYears: 2,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'para_ancestral_mirror',
    category: 'paranormal',
    icon: 'ghostHaunting',
    dangerCue: 'ghost',
    title: { en: 'The Ancestral House Mirror', vi: 'Tấm Gương Cổ Trong Nhà Tổ' },
    minAge: 14,
    maxAge: 90,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'While visiting an inherited ancestral townhouse in {city}, you wash your face before an antique teak-framed mirror. When you step back, your reflection lingers half a second too long.',
          vi: 'Khi ghé thăm căn nhà cổ của dòng họ tại {city}, bạn rửa mặt trước tấm gương khung gỗ lim cũ. Khi bạn lùi lại, bóng phản chiếu trong gương chậm hơn nửa nhịp.',
        },
        choices: [
          {
            id: 'inspect_frame',
            label: { en: 'Inspect the backing of the antique mirror', vi: 'Kiểm tra mặt sau của khung gương cổ' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Tucked behind the tarnished silver glass are faded calligraphy warnings and an oxidized brass key.',
                  vi: 'Giấu sau lớp thủy bạc ố màu là mảnh giấy viết lời răn cổ và một chiếc chìa khóa đồng xanh rỉ.',
                },
                effects: { smarts: 2, stress: 5 },
                nextNodeId: 's2_key',
              },
            ],
          },
          {
            id: 'cover_cloth',
            label: { en: 'Drape a heavy linen sheet over the mirror', vi: 'Phủ tấm vải lanh dày che kín mặt gương' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Minutes later, the sheet slides smoothly onto the floor as a faint handprint mists across the glass.',
                  vi: 'Vài phút sau, tấm vải tự trượt xuống sàn để lộ dấu bàn tay mờ trên mặt kính lạnh.',
                },
                effects: { stress: 9 },
                nextNodeId: 's2_whisper',
              },
            ],
          },
          {
            id: 'shatter_glass',
            label: { en: 'Strike the mirror with a brass candlestick', vi: 'Đập vỡ tấm gương bằng chân nến đồng' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Glass bursts across the floorboards; a sharp shard grazes your forearm while a cold draft rushes through the parlor.',
                  vi: 'Mảnh kính văng khắp sàn gỗ; một mảnh sắc cứa vào cẳng tay bạn khi luồng gió lạnh tràn khắp phòng khách.',
                },
                effects: { health: -6, karma: -4, stress: 12 },
                nextNodeId: 's2_whisper',
              },
            ],
          },
        ],
      },
      s2_key: {
        id: 's2_key',
        stageNumber: 2,
        prompt: {
          en: 'The brass key fits a narrow altar drawer upstairs. As you turn the lock, the room lights dim and an elderly whisper calls your family surname.',
          vi: 'Chiếc chìa khóa đồng khớp với ngăn kéo bàn thờ cổ trên lầu. Khi bạn xoay khóa, ánh đèn mờ dần và giọng thì thầm già nua gọi đúng họ gia tộc bạn.',
        },
        choices: [
          {
            id: 'light_incense',
            label: { en: 'Light incense respectfully before opening the drawer', vi: 'Thắp hương thành kính trước khi mở ngăn kéo' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Warmth returns to the room. The drawer yields an antique jade seal and historic property deeds.',
                  vi: 'Hơi ấm trở lại khắp căn phòng. Trong ngăn kéo là một ấn ngọc cổ và bộ giấy tờ tài sản lâu đời.',
                },
                nextNodeId: 's3_blessing',
              },
            ],
          },
          {
            id: 'grab_and_leave',
            label: { en: 'Snatch the contents immediately and hurry downstairs', vi: 'Vơ vội đồ bên trong và chạy nhanh xuống lầu' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The staircase railing shudders violently; you slip on the final steps while clutching the jade seal.',
                  vi: 'Lan can cầu thang rung mạnh; bạn trượt chân ở những bậc cuối trong khi vẫn ôm chặt ấn ngọc.',
                },
                effects: { health: -8, karma: -6 },
                nextNodeId: 's3_curse_warning',
              },
            ],
          },
        ],
      },
      s2_whisper: {
        id: 's2_whisper',
        stageNumber: 2,
        prompt: {
          en: 'The room grows dead silent save for rhythmic tapping behind the glass. Every door latch in the ancestral parlor clicks shut simultaneously.',
          vi: 'Căn phòng im phăng phắc chỉ còn tiếng gõ đều đặn từ sau mặt kính. Mọi chốt cửa trong gian phòng cổ đồng loạt sập xuống.',
        },
        choices: [
          {
            id: 'call_exorcist_mirror',
            label: { en: 'Commission {exorcist} to consecrate the parlor', vi: 'Mời {exorcist} đến trấn trạch và giải lễ gian phòng' },
            costUsd: 1400,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'By morning, {exorcist} removes the mirror safely and performs a formal memorial blessing.',
                  vi: 'Sáng hôm sau, {exorcist} tháo dỡ tấm gương an toàn và thực hiện lễ cầu siêu trang trọng.',
                },
                effects: { cash: -1400 },
                nextNodeId: 's3_blessing',
              },
            ],
          },
          {
            id: 'force_exit',
            label: { en: 'Force the balcony shutters open and leave immediately', vi: 'Đẩy tung cửa ban công và rời khỏi nhà ngay lập tức' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You escape into the street gasping for air, but recurring nightmares follow you home.',
                  vi: 'Bạn thoát ra đường thở dốc, nhưng những cơn ác mộng lặp đi lặp lại bám theo bạn về tận nhà.',
                },
                nextNodeId: 's3_curse_warning',
              },
            ],
          },
          {
            id: 'mutant_shatter_spirit',
            label: { en: 'Overwhelm the mirror resonance with Mutant willpower', vi: 'Dùng ý chí Dị nhân áp chế hoàn toàn tà khí trong gương' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your aura fractures the spectral tether effortlessly. The parlor warms at once, leaving the estate completely free of anomalies.',
                  vi: 'Khí thế dị nhân của bạn cắt đứt sợi dây tâm linh dễ dàng. Gian phòng ấm trở lại ngay lập tức và vĩnh viễn thoát khỏi dị tượng.',
                },
                effects: { happiness: 6, stress: -10 },
                clearHaunted: true,
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_blessing: {
        id: 's3_blessing',
        stageNumber: 3,
        prompt: {
          en: 'A museum appraiser confirms the antique jade heirloom discovered in the house carries genuine historical value, and the residence feels serene at last.',
          vi: 'Chuyên gia giám định bảo tàng xác nhận ấn ngọc cổ trong ngôi nhà mang giá trị lịch sử cao, và không gian nhà cổ đã hoàn toàn thanh tịnh.',
        },
        choices: [
          {
            id: 'auction_heirloom',
            label: { en: 'Sell the jade seal through a licensed auction house', vi: 'Đấu giá ấn ngọc qua nhà đấu giá hợp pháp' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Collectors bid briskly for the authentic heirloom, earning you a clean windfall while preserving family dignity.',
                  vi: 'Các nhà sưu tầm tranh mua cổ vật xác thực, mang về khoản tiền đáng kể trong sự tôn trọng dành cho gia tộc.',
                },
                effects: { cash: 12000, happiness: 10, karma: 4, stress: -10 },
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'donate_museum',
            label: { en: 'Donate the heirloom to the {city} History Museum', vi: 'Hiến tặng cổ vật cho Bảo tàng Lịch sử {city}' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Curators honor your family name on a permanent exhibition plaque, elevating both your Karma and public standing.',
                  vi: 'Bảo tàng khắc tên dòng họ bạn trên bảng vinh danh thường trực, nâng cao nhân phẩm và uy tín công chúng.',
                },
                effects: { happiness: 12, karma: 15, stress: -12 },
                popularityDelta: 8,
                clearHaunted: true,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_curse_warning: {
        id: 's3_curse_warning',
        stageNumber: 3,
        prompt: {
          en: 'Days after leaving the ancestral house, mirrors around your own home fog up every evening at dusk.',
          vi: 'Nhiều ngày sau khi rời nhà cổ, gương soi trong chính nhà bạn cứ đến chạng vạng lại phủ sương mờ.',
        },
        choices: [
          {
            id: 'seek_therapy_blessing',
            label: { en: 'Donate to a local temple and seek calm rest', vi: 'Công đức tại chùa/nhà thờ địa phương và nghỉ ngơi tĩnh tâm' },
            costUsd: 600,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'After weeks of disciplined rest and quiet charity, the uneasy dreams finally subside.',
                  vi: 'Sau nhiều tuần nghỉ ngơi điều độ và làm việc thiện, những giấc mơ bất an cuối cùng cũng lắng xuống.',
                },
                effects: { cash: -600, karma: 6, stress: -6 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'endure_alone',
            label: { en: 'Dismiss it as exhaustion and carry on', vi: 'Cho rằng chỉ là kiệt sức và tiếp tục sinh hoạt bình thường' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Sleepless nights take a steep toll, leaving you with lingering psychological strain and a two-year shadow of misfortune.',
                  vi: 'Những đêm mất ngủ bào mòn tinh thần nghiêm trọng, để lại tổn thương tâm lý và hai năm vận xui kéo dài.',
                },
                effects: { happiness: -9, health: -5, stress: 15 },
                inflictInjury: 'psychological_trauma',
                setCurseYears: 2,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'para_mountain_lodge',
    category: 'paranormal',
    icon: 'ghostHaunting',
    dangerCue: 'ghost',
    title: { en: 'Cold Spot at the Rural Lodge', vi: 'Điểm Lạnh Bất Thường Tại Nhà Nghỉ Núi' },
    minAge: 18,
    maxAge: 85,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'A heavy storm strands your weekend retreat at an isolated wooden lodge near {landmark}. Around midnight, the padlocked cellar door begins rattling steadily despite zero wind inside.',
          vi: 'Trận bão lớn khiến chuyến nghỉ cuối tuần của bạn bị mắc kẹt tại một nhà gỗ hẻo lánh gần {landmark}. Nửa đêm, cánh cửa hầm khóa chặt bỗng rung lắc đều đặn dù trong nhà không có gió.',
        },
        choices: [
          {
            id: 'check_cellar',
            label: { en: 'Descend with a lantern to check the latch', vi: 'Cầm đèn bão xuống kiểm tra chốt cửa hầm' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The padlock hangs ice-cold. Beyond the timber slats, a faint blue glow drifts beside an old mountaineer’s pack.',
                  vi: 'Ổ khóa sắt lạnh buốt. Qua khe gỗ, một vầng sáng xanh nhạt lập lòe cạnh chiếc ba lô leo núi cũ kỹ.',
                },
                effects: { stress: 8 },
                nextNodeId: 's2_cellar',
              },
            ],
          },
          {
            id: 'barricade_room',
            label: { en: 'Stay upstairs by the hearth and monitor the corridor', vi: 'Ở lại tầng trên cạnh lò sưởi và quan sát hành lang' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A wet trail of bootprints appears across the pine floorboards leading toward the lodge guestbook.',
                  vi: 'Một hàng dấu giày ướt hiện ra trên sàn gỗ thông, dẫn thẳng về phía cuốn sổ lưu trú của nhà nghỉ.',
                },
                effects: { stress: 7 },
                nextNodeId: 's2_guestbook',
              },
            ],
          },
          {
            id: 'drive_storm',
            label: { en: 'Pack immediately and drive down the mountain road in the storm', vi: 'Thu dọn đồ ngay và lái xe xuống núi giữa cơn bão' },
            outcomes: [
              {
                weight: 55,
                modifiers: { smartsHigh: 15, healthHigh: 15 },
                text: {
                  en: 'You white-knuckle the foggy hairpin bends and reach the highway safely before dawn, shaken but unharmed.',
                  vi: 'Bạn căng thẳng cầm lái qua những khúc cua mù sương và ra tới quốc lộ an toàn trước bình minh.',
                },
                effects: { stress: 10, happiness: -2 },
                tone: 'neutral',
                nextNodeId: null,
              },
              {
                weight: 45,
                text: {
                  en: 'A fallen pine branch forces your car into a muddy ditch; your head strikes the window frame before rescue arrives.',
                  vi: 'Một cành thông gãy khiến xe trượt xuống rãnh bùn; đầu bạn va mạnh vào khung cửa trước khi đội cứu hộ tới.',
                },
                effects: { health: -14, cash: -950, stress: 14 },
                inflictInjury: 'concussion',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_cellar: {
        id: 's2_cellar',
        stageNumber: 2,
        prompt: {
          en: 'Inside the cellar lies a decades-old mountaineer’s journal and silver compass beside a frost-covered wall. The air hums with quiet sorrow rather than malice.',
          vi: 'Trong hầm là cuốn nhật ký leo núi hàng chục năm tuổi cùng chiếc la bàn bạc đặt bên bức tường đóng sương. Không khí mang cảm giác buồn bã hơn là ác ý.',
        },
        choices: [
          {
            id: 'retrieve_journal',
            label: { en: 'Take the journal carefully to return it to the hiker’s family', vi: 'Cẩn thận mang cuốn nhật ký về trao lại gia đình người leo núi' },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The blue glow fades gently as soon as you promise to bring their story home.',
                  vi: 'Vầng sáng xanh dịu đi và tan biến ngay khi bạn hứa sẽ đưa kỷ vật về với gia đình họ.',
                },
                nextNodeId: 's3_closure',
              },
            ],
          },
          {
            id: 'sell_compass',
            label: { en: 'Keep the silver compass and leave the journal behind', vi: 'Giữ lại chiếc la bàn bạc và bỏ lại cuốn nhật ký' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The cellar door slams shut behind you; frost bites your fingertips before you force the bolt open.',
                  vi: 'Cánh cửa hầm đóng sầm lại sau lưng; hơi lạnh buốt làm tê cóng tay trước khi bạn mở được chốt thoát ra.',
                },
                effects: { cash: 1600, karma: -10, health: -6, stress: 12 },
                setCurseYears: 2,
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_guestbook: {
        id: 's2_guestbook',
        stageNumber: 2,
        prompt: {
          en: 'The guestbook lies open to a 1984 page recording a missing surveyor whose body was never found near {landmark}. Beside the page sits a compass pointing north.',
          vi: 'Cuốn sổ mở sẵn tại trang năm 1984 ghi nhận một kỹ sư trắc địa mất tích gần {landmark}. Cạnh trang sổ là chiếc la bàn chỉ thẳng hướng Bắc.',
        },
        choices: [
          {
            id: 'notify_authorities',
            label: { en: 'Photograph the ledger and report the coordinates to {police}', vi: 'Chụp lại sổ ghi chép và báo tọa độ cho {police}' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'At daybreak, mountain rescue follows the ledger notes to recover the long-lost expedition pack.',
                  vi: 'Rạng sáng, đội cứu hộ núi lần theo ghi chú và tìm thấy hành trang của đoàn khảo sát mất tích năm xưa.',
                },
                nextNodeId: 's3_closure',
              },
            ],
          },
          {
            id: 'leave_quietly',
            label: { en: 'Close the book and leave at sunrise without getting involved', vi: 'Đóng sổ lại và rời đi lúc bình minh không can dự' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You return to {city} safely, though the memory of those wet bootprints lingers for weeks.',
                  vi: 'Bạn trở về {city} an toàn, nhưng ký ức về hàng dấu giày ướt còn ám ảnh nhiều tuần sau đó.',
                },
                effects: { stress: 5 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_closure: {
        id: 's3_closure',
        stageNumber: 3,
        prompt: {
          en: 'Weeks later, the mountaineer’s aging sister contacts you in tears after decades without closure, offering a grateful reward from the family trust.',
          vi: 'Vài tuần sau, người em gái già yếu của nhà thám hiểm liên hệ với bạn trong nước mắt sau nhiều thập kỷ chờ đợi, ngỏ ý gửi khoản hậu tạ từ quỹ gia đình.',
        },
        choices: [
          {
            id: 'accept_modest_reward',
            label: { en: 'Accept the gratitude reward respectfully', vi: 'Trân trọng nhận khoản hậu tạ của gia đình' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You receive a generous thank-you gift and quiet peace of mind knowing a decades-old mystery has finally been laid to rest.',
                  vi: 'Bạn nhận khoản hậu tạ trang trọng cùng cảm giác bình an khi giúp khép lại bí ẩn kéo dài nhiều thập kỷ.',
                },
                effects: { cash: 6500, happiness: 12, karma: 12, stress: -10 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'decline_for_memorial',
            label: { en: 'Decline the money and ask them to fund a trail safety marker', vi: 'Từ chối tiền và đề nghị dùng để dựng biển cảnh báo an toàn đường núi' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Local press praises your quiet integrity. The lodge owner reports the cold spot vanished completely the night the memorial was placed.',
                  vi: 'Báo chí địa phương ca ngợi tấm lòng tử tế của bạn. Chủ nhà nghỉ báo tin điểm lạnh kỳ lạ đã biến mất hoàn toàn từ đêm dựng bia tưởng niệm.',
                },
                effects: { happiness: 14, karma: 18, stress: -12 },
                popularityDelta: 6,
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
    id: 'para_abandoned_landmark',
    category: 'paranormal',
    icon: 'ghostHaunting',
    dangerCue: 'ghost',
    title: { en: 'The Sealed Lacquer Box', vi: 'Chiếc Hộp Sơn Mài Niêm Phong' },
    minAge: 16,
    maxAge: 88,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'At an estate clearance near {landmark}, an elderly vendor hands you an ornate black lacquer box bound with a faded vermilion seal for practically nothing, muttering that it refuses to stay sold.',
          vi: 'Tại một phiên thanh lý đồ cổ gần {landmark}, một người bán hàng lớn tuổi để lại cho bạn chiếc hộp sơn mài đen dán bùa chu sa cũ với giá rất rẻ, lẩm bẩm rằng nó luôn quay về tay chủ cũ.',
        },
        choices: [
          {
            id: 'buy_box',
            label: { en: 'Purchase the antique box out of curiosity', vi: 'Mua chiếc hộp cổ vì tò mò' },
            costUsd: 180,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'That very night, faint tapping rises from inside the lacquer box on your study desk.',
                  vi: 'Ngay đêm đó, tiếng gõ nhẹ vang lên từ bên trong chiếc hộp sơn mài đặt trên bàn làm việc của bạn.',
                },
                effects: { cash: -180, stress: 7 },
                nextNodeId: 's2_nightmares',
              },
            ],
          },
          {
            id: 'inspect_seal',
            label: { en: 'Study the faded inscription before touching it', vi: 'Đọc kỹ dòng chữ cổ trên niêm phong trước khi chạm vào' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 75,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'You recognize classical containment script warning against breaking the seal and walk away wiser.',
                  vi: 'Bạn nhận ra nét chữ cổ cảnh báo không được phá niêm phong và chọn cách rời đi khôn ngoan.',
                },
                effects: { smarts: 3, karma: 3 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 25,
                text: {
                  en: 'The vendor presses the box into your bag anyway; by evening you find it resting inexplicably inside your hallway.',
                  vi: 'Người bán vẫn cố nhét nó vào túi; đến tối bạn kinh ngạc thấy chiếc hộp đã nằm sẵn ở hành lang nhà mình.',
                },
                effects: { stress: 8 },
                nextNodeId: 's2_nightmares',
              },
            ],
          },
          {
            id: 'decline_politely',
            label: { en: 'Decline politely and leave the market', vi: 'Lịch sự từ chối và rời khỏi phiên chợ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You trust your instincts and leave the unsettling curio behind, enjoying a peaceful evening.',
                  vi: 'Bạn tin vào trực giác, bỏ lại món đồ kỳ lạ và tận hưởng một buổi tối bình yên.',
                },
                effects: { karma: 2, stress: -3 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_nightmares: {
        id: 's2_nightmares',
        stageNumber: 2,
        prompt: {
          en: 'For three consecutive nights, objects on your desk rearrange themselves into a neat circle around the lacquer box. The vermilion seal begins peeling on its own.',
          vi: 'Suốt ba đêm liền, đồ đạc trên bàn tự sắp xếp thành vòng tròn quanh chiếc hộp sơn mài. Lá bùa chu sa bắt đầu tự bong mép.',
        },
        choices: [
          {
            id: 'break_seal_open',
            label: { en: 'Break the vermilion seal and pry open the lid', vi: 'Xé niêm phong chu sa và mở nắp hộp' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Inside rests an antique gold ring worth thousands—accompanied by a freezing whisper that brushes past your ear.',
                  vi: 'Bên trong là chiếc nhẫn vàng cổ trị giá hàng nghìn đô la — đi kèm một lời thì thầm lạnh buốt lướt qua tai bạn.',
                },
                nextNodeId: 's3_decision',
              },
            ],
          },
          {
            id: 'deliver_monastery',
            label: { en: 'Deliver the sealed box to {exorcist} immediately', vi: 'Mang chiếc hộp còn nguyên niêm phong giao cho {exorcist} ngay' },
            costUsd: 500,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{exorcist} locks the vessel inside a consecrated vault and praises your restraint. The nightmares cease immediately.',
                  vi: '{exorcist} niêm cất chiếc hộp vào kho thờ tự và khen ngợi sự tỉnh táo của bạn. Ác mộng chấm dứt ngay trong đêm.',
                },
                effects: { cash: -500, karma: 10, stress: -10, happiness: 5 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_decision: {
        id: 's3_decision',
        stageNumber: 3,
        prompt: {
          en: 'The antique ring glints warmly under your desk lamp, yet the frost on your windowpane forms jagged streaks inward.',
          vi: 'Chiếc nhẫn cổ lấp lánh dưới ánh đèn bàn, nhưng lớp sương giá trên cửa kính kết thành từng vệt sắc lạnh hướng vào trong.',
        },
        choices: [
          {
            id: 'keep_cursed_ring',
            label: { en: 'Keep the gold ring and lock the empty box in a closet', vi: 'Giữ chiếc nhẫn vàng và cất hộp rỗng vào tủ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You appraise the ring at {usd:9200}, but an ominous unease settles over your home. Something dormant has begun to wake.',
                  vi: 'Chiếc nhẫn được định giá {usd:9200}, nhưng cảm giác bất an lặng lẽ phủ lấy căn nhà. Một điều gì đó vừa bị đánh thức.',
                },
                effects: { cash: 9200, karma: -8, stress: 10 },
                scheduleArc: { arcEventId: 'arc_cursed_antique', delayMinYears: 1, delayMaxYears: 3 },
                setStoryFlag: 'kept_cursed_antique',
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'donate_ring_bless',
            label: { en: 'Surrender both ring and box to {exorcist} for purification', vi: 'Giao cả nhẫn lẫn hộp cho {exorcist} để hóa giải hoàn toàn' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You refuse the tainted wealth. {exorcist} seals the relic safely, leaving you with clear conscience and calm sleep.',
                  vi: 'Bạn từ chối món tài sản bất minh. {exorcist} phong ấn cổ vật an toàn, trả lại cho bạn giấc ngủ yên bình và tâm thế nhẹ nhõm.',
                },
                effects: { karma: 14, happiness: 8, stress: -12 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== 2. ROBBERS, MUGGERS & HOME INVASIONS (5 TREES) ====================
  {
    id: 'rob_alley_mugging',
    category: 'robbery',
    icon: 'robberMugging',
    dangerCue: 'crime',
    title: { en: 'Late-Night Armed Mugging', vi: 'Vụ Cướp Có Vũ Khí Đêm Khuya' },
    minAge: 16,
    maxAge: 88,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Walking back through a dimly lit shortcut in {district} at 11:40 PM, a masked figure steps out from behind a parked van brandishing a switchblade and demands your wallet and phone.',
          vi: 'Trên đường đi bộ qua con hẻm thiếu sáng ở {district} lúc 23 giờ 40, một kẻ bịt mặt bước ra từ sau chiếc xe tải nhỏ, giơ dao bấm yêu cầu bạn giao ví và điện thoại.',
        },
        choices: [
          {
            id: 'hand_over_calmly',
            label: { en: 'Keep your hands visible and hand over your wallet', vi: 'Giơ tay chậm rãi và giao ví tiền để tránh đổ máu' },
            outcomes: [
              {
                weight: 70,
                text: {
                  en: 'The mugger snatches your cash and sprints toward the avenue. You report the incident to {police} unharmed.',
                  vi: 'Tên cướp giật lấy tiền mặt rồi chạy mất ra đại lộ. Bạn trình báo {police} mà không bị thương tích.',
                },
                effects: { cash: -650, happiness: -6, stress: 10 },
                tone: 'negative',
                nextNodeId: null,
              },
              {
                weight: 30,
                text: {
                  en: 'The mugger pockets the cash, then notices your watch and steps closer aggressively.',
                  vi: 'Tên cướp nhét tiền vào túi, nhưng liếc thấy chiếc đồng hồ của bạn và bước áp sát đầy đe dọa.',
                },
                effects: { cash: -650, stress: 12 },
                nextNodeId: 's2_standoff',
              },
            ],
          },
          {
            id: 'martial_counter',
            label: { en: 'Deflect the blade wrist with disciplined Martial Arts', vi: 'Áp dụng thế võ khóa cổ tay tước dao' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 45,
                modifiers: { martialArtsBonus: 45, healthHigh: 15 },
                text: {
                  en: 'You pivot cleanly outside the knife arc, trapping the attacker’s wrist and forcing the switchblade to clatter onto the asphalt.',
                  vi: 'Bạn né gọn khỏi đường dao, khóa chặt cổ tay kẻ tấn công khiến con dao bấm văng xuống mặt đường.',
                },
                nextNodeId: 's2_disarmed',
              },
              {
                weight: 55,
                text: {
                  en: 'The attacker jerks backward and lunges wildly—closing the gap faster than expected.',
                  vi: 'Kẻ cướp giật lùi rồi lao tới đâm loạn xạ nhanh hơn dự tính.',
                },
                effects: { health: -10, stress: 12 },
                nextNodeId: 's2_standoff',
              },
            ],
          },
          {
            id: 'sprint_away',
            label: { en: 'Toss a decoy coin pouch and sprint toward the main avenue', vi: 'Ném vật đánh lạc hướng rồi chạy thẳng ra trục đường lớn' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 60,
                modifiers: { healthHigh: 25, smartsHigh: 10 },
                text: {
                  en: 'You burst into a full sprint toward a lit convenience store; the mugger curses and abandons the chase.',
                  vi: 'Bạn tăng tốc chạy thẳng tới cửa hàng tiện lợi sáng đèn; kẻ cướp chửi thề rồi bỏ cuộc.',
                },
                effects: { happiness: 4, stress: 6 },
                scheduleArc: { arcEventId: 'arc_robber_revenge', delayMinYears: 1, delayMaxYears: 4 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 40,
                text: {
                  en: 'Your foot slips on wet pavement; the mugger catches up to you halfway down the alley.',
                  vi: 'Bạn trượt chân trên mặt đường ướt; kẻ cướp đuổi kịp ngay giữa con hẻm.',
                },
                effects: { health: -6, stress: 12 },
                nextNodeId: 's2_standoff',
              },
            ],
          },
          {
            id: 'mutant_intimidate',
            label: { en: 'Flare your Mutant eyes and bend the streetlamp pole', vi: 'Khởi phát dị năng làm cong trụ đèn đường để thị uy' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The iron lamp post groans and warps with a metallic snap. The mugger drops the blade and bolts down the street in sheer terror.',
                  vi: 'Trụ đèn sắt vặn xoắn phát ra tiếng kêu rợn người. Tên cướp đánh rơi con dao và bỏ chạy tán loạn trong hoảng sợ.',
                },
                effects: { happiness: 8, stress: -6 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_standoff: {
        id: 's2_standoff',
        stageNumber: 2,
        prompt: {
          en: 'Cornered beside the brick wall, the mugger lunges forward with the switchblade raised. You have a split second to react.',
          vi: 'Bị dồn sát bức tường gạch, tên cướp lao tới với con dao giơ cao. Bạn chỉ còn đúng một tích tắc để phản ứng.',
        },
        choices: [
          {
            id: 'use_weapon_force',
            label: { en: 'Use concealed self-defense weapon with lethal force', vi: 'Dùng vũ khí phòng thân phản đòn ở mức sát thương cao' },
            qualificationTag: 'owned_weapon',
            outcomes: [
              {
                weight: 70,
                modifiers: { ownedWeaponBonus: 30, smartsHigh: 10 },
                text: {
                  en: 'You neutralize the attacker immediately and call an ambulance, but {police} detain you for formal legal review over excessive force.',
                  vi: 'Bạn hạ gục kẻ tấn công ngay lập tức và gọi cấp cứu, nhưng {police} tạm giữ bạn để điều tra pháp lý về mức độ phòng vệ.',
                },
                nextNodeId: 's3_legal_aftermath',
              },
              {
                weight: 30,
                text: {
                  en: 'During the chaotic grapple, the blade slices deep across your ribs before bystanders intervene.',
                  vi: 'Trong lúc giằng co hỗn loạn, lưỡi dao rạch sâu vào mạn sườn bạn trước khi người đi đường kịp can thiệp.',
                },
                effects: { health: -20, stress: 18 },
                inflictInjury: 'stab_wound',
                nextNodeId: 's3_hospital_recovery',
              },
            ],
          },
          {
            id: 'shield_vital_organs',
            label: { en: 'Tuck your chin, deflect the strike, and shout for witnesses', vi: 'Che chắn vùng hiểm, gạt đòn và tri hô người xung quanh' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 55,
                modifiers: { martialArtsBonus: 25, healthHigh: 20 },
                text: {
                  en: 'Two late-shift delivery riders rush into the alley at your shout, sending the mugger fleeing empty-handed.',
                  vi: 'Hai tài xế giao hàng ca đêm lao vào hẻm theo tiếng tri hô của bạn, khiến tên cướp bỏ chạy tay trắng.',
                },
                effects: { health: -5, happiness: 5, stress: 8 },
                scheduleArc: { arcEventId: 'arc_robber_revenge', delayMinYears: 1, delayMaxYears: 3 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 45,
                text: {
                  en: 'You absorb a painful blow to the ribs and a shallow cut before headlights sweep into the alley.',
                  vi: 'Bạn chịu một cú đấm mạnh vào sườn cùng vết rách trước khi ánh đèn ô tô rọi thẳng vào hẻm.',
                },
                effects: { health: -16, cash: -400, stress: 15 },
                inflictInjury: 'stab_wound',
                nextNodeId: 's3_hospital_recovery',
              },
            ],
          },
        ],
      },
      s2_disarmed: {
        id: 's2_disarmed',
        stageNumber: 2,
        prompt: {
          en: 'The mugger stumbles onto one knee, disarmed and breathless. Sirens are faint in the distance, while a passing pedestrian records on a phone.',
          vi: 'Tên cướp khuỵu một gối xuống đất, mất vũ khí và thở dốc. Tiếng còi cảnh sát còn ở xa trong khi một người qua đường đang quay video.',
        },
        choices: [
          {
            id: 'pin_for_police',
            label: { en: 'Hold the attacker safely in a lock until {police} arrive', vi: 'Khống chế an toàn cho tới khi {police} có mặt' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Officers arrest a suspect wanted for six prior robberies in {city}. You receive a civic commendation and a crime-stopper reward.',
                  vi: 'Cảnh sát bắt giữ nghi phạm đang bị truy nã vì sáu vụ cướp trước đó tại {city}. Bạn nhận giấy khen công dân và khoản thưởng tố giác tội phạm.',
                },
                effects: { cash: 2500, happiness: 12, karma: 10, stress: -6 },
                popularityDelta: 6,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'let_flee',
            label: { en: 'Kick the knife into the storm drain and let them run', vi: 'Đá con dao xuống cống và để kẻ đó bỏ chạy' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The mugger scrambles away glaring back over one shoulder. You walk home intact, though they clearly remember your face.',
                  vi: 'Tên cướp lồm cồm bỏ chạy nhưng vẫn ngoái nhìn đầy hậm hực. Bạn về nhà an toàn nhưng kẻ đó đã ghi nhớ khuôn mặt bạn.',
                },
                effects: { happiness: 4, stress: 4 },
                scheduleArc: { arcEventId: 'arc_robber_revenge', delayMinYears: 1, delayMaxYears: 4 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_legal_aftermath: {
        id: 's3_legal_aftermath',
        stageNumber: 3,
        prompt: {
          en: 'Prosecutors review security footage from the alley. Because lethal force was used with an unregistered item, the district office prepares charges.',
          vi: 'Viện kiểm sát rà soát camera an ninh trong hẻm. Do mức độ sát thương cao bằng công cụ tự chế, cơ quan công tố lập hồ sơ khởi tố.',
        },
        choices: [
          {
            id: 'face_court_defense',
            label: { en: 'Present full self-defense evidence before the court', vi: 'Trình bày đầy đủ chứng cứ phòng vệ chính đáng trước tòa' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You are summoned to stand trial to establish legitimate self-defense before a judge.',
                  vi: 'Bạn được triệu tập ra tòa để chứng minh hành vi phòng vệ chính đáng trước hội đồng xét xử.',
                },
                triggerTrial: {
                  chargeTitle: { en: 'Excessive Self-Defense Force', vi: 'Vượt quá Giới hạn Phòng vệ Chính đáng' },
                  chargeSummary: {
                    en: 'Prosecutors argue your lethal counterattack against an alley mugger exceeded proportional self-defense.',
                    vi: 'Công tố viên cho rằng đòn phản công gây thương tích nặng của bạn với tên cướp đã vượt quá giới hạn phòng vệ.',
                  },
                  severity: 'moderate',
                  violent: true,
                  basePrisonYears: 3,
                  fineUsd: 6500,
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_hospital_recovery: {
        id: 's3_hospital_recovery',
        stageNumber: 3,
        prompt: {
          en: 'Paramedics stabilize your wound at the emergency room. The attending physician advises follow-up surgery and careful rehabilitation.',
          vi: 'Nhân viên cấp cứu xử lý vết thương tại bệnh viện. Bác sĩ trực khuyến cáo cần tiếp tục điều trị chuyên sâu để hồi phục hoàn toàn.',
        },
        choices: [
          {
            id: 'sign_discharge',
            label: { en: 'File the police report and focus on recovery', vi: 'Hoàn tất biên bản công an và tập trung dưỡng thương' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You survive the mugging with a documented stab wound that requires hospital follow-up in Health & Mind.',
                  vi: 'Bạn sống sót sau vụ cướp nhưng mang vết thương do dao đâm cần tiếp tục điều trị tại mục Sức khỏe & Tinh thần.',
                },
                effects: { cash: -850, happiness: -6 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'rob_carjacking',
    category: 'robbery',
    icon: 'robberMugging',
    dangerCue: 'crime',
    title: { en: 'Intersection Carjacking Ambush', vi: 'Phục Kích Cướp Xe Tại Ngã Tư' },
    minAge: 18,
    maxAge: 85,
    totalStages: 3,
    entryNodeId: 's1',
    requiresLuxuryVehicle: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Stopped at a deserted red light in {city}, a matte-black sedan swerves diagonally across your bumper. Two hooded men leap out yanking at your locked driver’s door.',
          vi: 'Đang dừng đèn đỏ tại một ngã tư vắng ở {city}, một chiếc sedan đen lao cắt chéo đầu xe bạn. Hai gã trùm mũ nhảy xuống giật mạnh cửa ghế lái.',
        },
        choices: [
          {
            id: 'reverse_escape',
            label: { en: 'Shift into reverse and execute a sharp J-turn escape', vi: 'Cài số lùi và đánh lái gắt thoát khỏi vòng vây' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 68,
                modifiers: { smartsHigh: 20, healthHigh: 15 },
                text: {
                  en: 'Your tires screech cleanly across the tarmac, clipping their fender as you accelerate toward a staffed highway tollbooth.',
                  vi: 'Lốp xe rít mạnh trên mặt đường, sượt qua cản xe chúng trước khi bạn tăng tốc thẳng về trạm thu phí có nhân viên trực.',
                },
                effects: { cash: -900, happiness: 6, stress: 10 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 32,
                text: {
                  en: 'A concrete median blocks your reverse path; one attacker smashes the side window with a tire iron.',
                  vi: 'Dải phân cách bê tông chặn đường lùi; một tên vung tuýp sắt đập vỡ kính bên ghế lái.',
                },
                effects: { health: -8, stress: 14 },
                nextNodeId: 's2_broken_window',
              },
            ],
          },
          {
            id: 'surrender_keys',
            label: { en: 'Unlock the door calmly and step away with hands raised', vi: 'Mở khóa bình tĩnh và bước ra xa với hai tay giơ cao' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They speed off in your vehicle, leaving you shaken on the curb. GPS tracking lets {police} locate it hours later.',
                  vi: 'Chúng phóng xe bạn đi mất, để bạn đứng bàng hoàng bên vệ đường. Định vị GPS giúp {police} tìm thấy xe vài giờ sau đó.',
                },
                nextNodeId: 's2_insurance_claim',
              },
            ],
          },
          {
            id: 'step_out_fight',
            label: { en: 'Kick the door open into the nearest attacker and fight', vi: 'Đạp tung cửa xe hất văng kẻ gần nhất rồi giao chiến' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 50,
                modifiers: { martialArtsBonus: 35, healthHigh: 15 },
                text: {
                  en: 'The heavy door sends the first carjacker reeling; you disarm his partner with a clean elbow strike as oncoming headlights blare.',
                  vi: 'Cánh cửa nặng hất văng tên đầu tiên; bạn khóa tay hạ gục đồng bọn đúng lúc đèn pha nhiều xe phía sau rọi tới.',
                },
                nextNodeId: 's3_heroic_arrest',
              },
              {
                weight: 50,
                text: {
                  en: 'The second attacker swings a blunt iron bar across your ribs before both men scramble back into their sedan.',
                  vi: 'Tên thứ hai vung thanh sắt đánh trúng mạn sườn bạn trước khi cả hai tháo chạy về xe của chúng.',
                },
                effects: { health: -16, stress: 16 },
                inflictInjury: 'fractured_ribs',
                nextNodeId: 's3_recovery_car',
              },
            ],
          },
        ],
      },
      s2_broken_window: {
        id: 's2_broken_window',
        stageNumber: 2,
        prompt: {
          en: 'Shattered safety glass sprays across your lap as an arm reaches inside for the steering wheel.',
          vi: 'Kính vỡ văng đầy lên đùi bạn khi cánh tay kẻ cướp thò vào giằng vô lăng.',
        },
        choices: [
          {
            id: 'floor_accelerator',
            label: { en: 'Floor the accelerator and push past their bumper', vi: 'Đạp lút chân ga húc văng đầu xe chặn đường' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The torque forces a narrow gap past their hood; you tear away with scratched paintwork and ringing ears.',
                  vi: 'Lực kéo mạnh mở ra khe hở sát mũi xe chúng; bạn thoát thân với thân xe trầy xước và đôi tai ù đặc.',
                },
                effects: { cash: -2400, health: -4, stress: 12 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'exit_and_comply',
            label: { en: 'Unbuckle and surrender the vehicle to avoid fatal injury', vi: 'Tháo dây an toàn và nhường xe để bảo toàn tính mạng' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You step out onto the curb bruised by shattered glass while they speed into the night.',
                  vi: 'Bạn bước xuống lề đường với vài vết xước kính trong khi chúng lao xe vào màn đêm.',
                },
                effects: { health: -6, stress: 10 },
                nextNodeId: 's2_insurance_claim',
              },
            ],
          },
        ],
      },
      s2_insurance_claim: {
        id: 's2_insurance_claim',
        stageNumber: 2,
        prompt: {
          en: '{police} recover your vehicle stripped of electronics on the outskirts of {city}. Your insurer reviews the deductible and dashcam footage.',
          vi: '{police} tìm thấy xe bạn bị tháo trộm thiết bị ở vùng ven {city}. Công ty bảo hiểm xem xét mức khấu trừ và camera hành trình.',
        },
        choices: [
          {
            id: 'file_comprehensive',
            label: { en: 'Submit full dashcam evidence and pay repair deductible', vi: 'Nộp toàn bộ video camera hành trình và đóng phí khấu trừ sửa xe' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Insurance covers the restoration after your deductible, and your dashcam helps detectives identify the carjacking crew.',
                  vi: 'Bảo hiểm chi trả phần lớn chi phí phục hồi sau mức khấu trừ, và camera hành trình giúp cảnh sát truy vết băng cướp.',
                },
                effects: { cash: -3200, karma: 4, stress: -4 },
                tone: 'neutral',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_heroic_arrest: {
        id: 's3_heroic_arrest',
        stageNumber: 3,
        prompt: {
          en: 'Passing motorists assist until patrol cruisers seal off the intersection. Local reporters arrive at the scene.',
          vi: 'Người đi đường hỗ trợ giữ hiện trường cho tới khi xe tuần tra phong tỏa ngã tư. Phóng viên địa phương có mặt ghi nhận.',
        },
        choices: [
          {
            id: 'give_calm_statement',
            label: { en: 'Give a measured witness statement to {police}', vi: 'Cung cấp lời khai điềm tĩnh cho {police}' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Detectives dismantle a regional luxury-car theft ring thanks to your intervention, earning you a public safety commendation and reward.',
                  vi: 'Cảnh sát triệt phá cả đường dây trộm siêu xe nhờ sự can thiệp của bạn, trao thưởng và tuyên dương trước công chúng.',
                },
                effects: { cash: 4500, happiness: 12, karma: 8, stress: -6 },
                popularityDelta: 7,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_recovery_car: {
        id: 's3_recovery_car',
        stageNumber: 3,
        prompt: {
          en: 'You kept your vehicle, but sharp pain shoots across your chest with every breath as paramedics wrap your torso.',
          vi: 'Bạn giữ lại được chiếc xe, nhưng cơn đau nhói lan khắp lồng ngực mỗi nhịp thở khi nhân viên y tế băng cố định sườn.',
        },
        choices: [
          {
            id: 'follow_medical_orders',
            label: { en: 'Accept emergency stabilization and arrange hospital follow-up', vi: 'Tiếp nhận sơ cứu và hẹn lịch điều trị bệnh viện' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Doctors confirm fractured ribs; you will need proper hospital treatment in Health & Mind to restore full vitality.',
                  vi: 'Bác sĩ xác nhận rạn xương sườn; bạn cần điều trị tại mục Sức khỏe & Tinh thần để phục hồi hoàn toàn.',
                },
                effects: { cash: -1100, happiness: -6 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'rob_midnight_invasion',
    category: 'robbery',
    icon: 'homeInvasion',
    dangerCue: 'crime',
    title: { en: 'Midnight Home Invasion', vi: 'Đột Nhập Nhà Riêng Lúc Nửa Đêm' },
    minAge: 18,
    maxAge: 90,
    totalStages: 3,
    entryNodeId: 's1',
    requiresPropertyOrRental: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'At 2:18 AM inside {property}, the sharp crack of a pried ground-floor window wakes you instantly. Heavy boots cross the kitchen tile while {family} sleeps down the hall.',
          vi: 'Lúc 2 giờ 18 phút sáng tại {property}, tiếng cạy cửa kính tầng trệt làm bạn tỉnh giấc ngay lập tức. Tiếng bước chân nặng nề vang trên sàn bếp trong khi {family} đang ngủ ở cuối hành lang.',
        },
        choices: [
          {
            id: 'trigger_alarm_lockdown',
            label: { en: 'Trigger silent panic alarm and barricade the bedroom corridor', vi: 'Kích hoạt báo động im lặng và chốt chặn hành lang phòng ngủ' },
            qualificationTag: 'high_security',
            outcomes: [
              {
                weight: 65,
                modifiers: { highSecurityBonus: 35, smartsHigh: 15 },
                text: {
                  en: 'Reinforced smart-locks engage automatically as silent dispatch alerts {police} to your exact address.',
                  vi: 'Hệ thống khóa gia cố tự động đóng chốt khi tín hiệu khẩn im lặng báo chính xác địa chỉ tới {police}.',
                },
                nextNodeId: 's2_lockdown',
              },
              {
                weight: 35,
                text: {
                  en: 'The intruder cuts the main breaker box, plunging the corridor into pitch darkness as footsteps climb the stairs.',
                  vi: 'Kẻ đột nhập ngắt cầu dao tổng, khiến cả hành lang chìm trong bóng tối khi tiếng bước chân bắt đầu lên cầu thang.',
                },
                effects: { stress: 14 },
                nextNodeId: 's2_stairs_confront',
              },
            ],
          },
          {
            id: 'confront_at_stairs',
            label: { en: 'Intercept the intruder silently at the top of the staircase', vi: 'Chặn đầu kẻ đột nhập ngay đầu cầu thang' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 52,
                modifiers: { martialArtsBonus: 35, healthHigh: 15 },
                text: {
                  en: 'Using the height advantage, you catch the masked burglar off balance before they reach the bedrooms.',
                  vi: 'Tận dụng lợi thế độ cao cầu thang, bạn tung đòn bất ngờ khiến kẻ trộm mất thăng bằng trước khi hắn tiếp cận phòng ngủ.',
                },
                nextNodeId: 's2_subdue_intruder',
              },
              {
                weight: 48,
                text: {
                  en: 'A second accomplice appears behind the first, swinging a heavy flashlight toward your temple.',
                  vi: 'Một tên đồng bọn bất ngờ xuất hiện phía sau, vung chiếc đèn pin kim loại nặng về phía thái dương bạn.',
                },
                effects: { health: -14, stress: 16 },
                inflictInjury: 'concussion',
                nextNodeId: 's2_stairs_confront',
              },
            ],
          },
          {
            id: 'arm_yourself',
            label: { en: 'Retrieve self-defense weapon and issue a stern warning', vi: 'Lấy vũ khí phòng thân và phát cảnh báo đanh thép' },
            qualificationTag: 'owned_weapon',
            outcomes: [
              {
                weight: 65,
                modifiers: { ownedWeaponBonus: 30, smartsHigh: 15 },
                text: {
                  en: 'Hearing the unmistakable metallic click from the dark landing, the intruders bolt back through the kitchen window.',
                  vi: 'Nghe tiếng lên cò dứt khoát từ chiếu nghỉ tối om, những kẻ đột nhập lập tức tháo chạy ngược ra cửa bếp.',
                },
                effects: { happiness: 6, stress: 8 },
                familyRelDelta: 8,
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 35,
                text: {
                  en: 'One intruder charges blindly up the stairs despite your warning, forcing a split-second life-or-death decision.',
                  vi: 'Một tên liều lĩnh lao thẳng lên cầu thang bất chấp cảnh báo, buộc bạn quyết định trong tích tắc.',
                },
                nextNodeId: 's2_lethal_choice',
              },
            ],
          },
        ],
      },
      s2_lockdown: {
        id: 's2_lockdown',
        stageNumber: 2,
        prompt: {
          en: 'From behind the reinforced upstairs door, you hear frantic prying downstairs followed by approaching red-and-blue sirens outside.',
          vi: 'Từ sau cánh cửa gia cố trên lầu, bạn nghe tiếng lục lọi vội vã ở tầng dưới rồi tiếng còi xe cảnh sát vang lên ngay trước cổng.',
        },
        choices: [
          {
            id: 'stay_put_until_clear',
            label: { en: 'Keep {family} calm until officers announce all clear', vi: 'Giữ bình tĩnh cho {family} cho tới khi cảnh sát báo an toàn' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{police} arrest the burglars on the lawn before a single heirloom is taken. Your calm leadership deepens family trust.',
                  vi: '{police} bắt gọn nhóm đột nhập ngay ngoài sân trước khi chúng kịp lấy đi món đồ nào. Sự bình tĩnh của bạn khiến gia đình thêm gắn kết.',
                },
                effects: { happiness: 10, karma: 6, stress: -8 },
                familyRelDelta: 12,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_stairs_confront: {
        id: 's2_stairs_confront',
        stageNumber: 2,
        prompt: {
          en: 'An armed burglar reaches the upper hallway demanding the safe combination and household valuables.',
          vi: 'Một tên trộm có vũ khí bước lên hành lang tầng trên, uy hiếp đòi mật khẩu két sắt và toàn bộ tiền mặt trong nhà.',
        },
        choices: [
          {
            id: 'comply_protect_family',
            label: { en: 'Surrender household cash to guarantee {family} stays unharmed', vi: 'Giao tiền mặt để bảo đảm {family} tuyệt đối an toàn' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They sweep up cash and jewelry worth {usd:4200} and flee into the night. Everyone is shaken, yet completely uninjured.',
                  vi: 'Chúng vét số tiền mặt và trang sức trị giá {usd:4200} rồi tẩu thoát. Mọi người đều hoảng sợ nhưng hoàn toàn bình an vô sự.',
                },
                effects: { cash: -4200, happiness: -10, stress: 16 },
                familyRelDelta: 6,
                inflictInjury: 'psychological_trauma',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'tackle_down_stairs',
            label: { en: 'Drive your shoulder forward to knock them down the stairs', vi: 'Lao vai húc mạnh đẩy kẻ xâm nhập ngã xuống cầu thang' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 60,
                modifiers: { healthHigh: 25, martialArtsBonus: 25 },
                text: {
                  en: 'The intruder tumbles down the stairwell and drops his crowbar, fleeing limping into the street while neighbors call {police}.',
                  vi: 'Tên trộm lăn xuống cầu thang đánh rơi xà beng rồi khập khiễng tháo chạy ra đường khi hàng xóm gọi {police}.',
                },
                effects: { health: -6, happiness: 6, stress: 10 },
                familyRelDelta: 10,
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 40,
                text: {
                  en: 'A violent scuffle erupts; you suffer a deep stab wound before the intruder panics and runs.',
                  vi: 'Cuộc giằng co dữ dội nổ ra; bạn bị đâm trọng thương trước khi kẻ đột nhập hoảng loạn bỏ chạy.',
                },
                effects: { health: -24, cash: -1500, stress: 20 },
                inflictInjury: 'stab_wound',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_subdue_intruder: {
        id: 's2_subdue_intruder',
        stageNumber: 2,
        prompt: {
          en: 'The burglar lies winded at the base of the stairs while {family} dials emergency dispatch from upstairs.',
          vi: 'Tên đột nhập nằm bất động ở chân cầu thang trong khi {family} gọi đường dây nóng cảnh sát từ trên lầu.',
        },
        choices: [
          {
            id: 'hold_for_officers',
            label: { en: 'Maintain safe distance and hold the exit until {police} arrive', vi: 'Giữ khoảng cách an toàn và chặn lối ra chờ {police}' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Officers take the intruder into custody without further injury. Neighbors and family commend your composed courage.',
                  vi: 'Cảnh sát áp giải kẻ xâm nhập mà không có thêm thương tích. Gia đình và hàng xóm hết lời khen ngợi bản lĩnh điềm tĩnh của bạn.',
                },
                effects: { happiness: 12, karma: 8, stress: -6 },
                familyRelDelta: 14,
                popularityDelta: 5,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_lethal_choice: {
        id: 's2_lethal_choice',
        stageNumber: 2,
        prompt: {
          en: 'The intruder closes within two paces in the dark corridor, raising a metal crowbar overhead.',
          vi: 'Kẻ xâm nhập áp sát chỉ còn cách hai bước chân trong hành lang tối, giơ cao thanh xà beng sắt.',
        },
        choices: [
          {
            id: 'fire_defensively',
            label: { en: 'Neutralize the threat immediately to protect the household', vi: 'Triệt hạ mối đe dọa ngay lập tức để bảo vệ gia đình' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The household is saved, but because the weapon was unlicensed, prosecutors open a formal self-defense homicide inquiry.',
                  vi: 'Gia đình bạn được bảo vệ nguyên vẹn, nhưng do vũ khí chưa đăng ký, cơ quan công tố mở phiên xét xử thẩm định phòng vệ chính đáng.',
                },
                effects: { stress: 18 },
                familyRelDelta: 10,
                triggerTrial: {
                  chargeTitle: { en: 'Lethal Home-Defense Weapon Charge', vi: 'Tàng trữ Vũ khí & Phòng vệ Gây tử vong' },
                  chargeSummary: {
                    en: 'State prosecutors are reviewing whether lethal force with an unlicensed weapon during a midnight break-in met legal self-defense standards.',
                    vi: 'Viện kiểm sát xem xét liệu việc sử dụng vũ khí trái phép gây tử vong trong vụ đột nhập lúc nửa đêm có vượt quá giới hạn pháp luật hay không.',
                  },
                  severity: 'moderate',
                  violent: true,
                  basePrisonYears: 4,
                  fineUsd: 9000,
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'mutant_instant_neutralize',
            label: { en: 'Knock both intruders unconscious with a silent kinetic pulse', vi: 'Đánh ngất cả hai kẻ xâm nhập bằng xung chấn dị năng im lặng' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A focused tremor slams both intruders into the hallway wall without waking a soul. You deposit them outside the gate for patrol officers.',
                  vi: 'Một luồng xung chấn tập trung quật ngất cả hai tên mà không làm ai thức giấc. Bạn ném chúng ra trước cổng để cảnh sát tuần tra xử lý.',
                },
                effects: { happiness: 10, stress: -10 },
                familyRelDelta: 8,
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
    id: 'rob_atm_ambush',
    category: 'robbery',
    icon: 'robberMugging',
    dangerCue: 'crime',
    title: { en: 'Parking Garage Cash Ambush', vi: 'Bị Theo Dõi & Chặn Cướp Tại Hầm Xe' },
    minAge: 18,
    maxAge: 85,
    totalStages: 3,
    entryNodeId: 's1',
    requiresHighCashUsd: 8000,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'After withdrawing a substantial cash envelope from a bank branch in {city}, you notice two men in matching windbreakers splitting up to flank you inside the underground parking garage.',
          vi: 'Sau khi rút phong bì tiền mặt lớn tại ngân hàng ở {city}, bạn nhận ra hai gã mặc áo khoác giống nhau đang tách ra kẹp chặt lối đi trong hầm gửi xe.',
        },
        choices: [
          {
            id: 'duck_security_booth',
            label: { en: 'Change direction calmly toward the staffed security booth', vi: 'Điềm tĩnh đổi hướng đi thẳng về phía chốt bảo vệ có camera' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 70,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Spotting the security guard stepping out at your signal, the pair abort their approach and slip up the stairwell.',
                  vi: 'Thấy bảo vệ bước ra theo tín hiệu của bạn, hai gã lập tức hủy kế hoạch và rút nhanh lên cầu thang bộ.',
                },
                effects: { smarts: 2, happiness: 5, stress: 4 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 30,
                text: {
                  en: 'The booth is momentarily unattended; both men step out from behind a concrete pillar blocking the elevator lobby.',
                  vi: 'Chốt bảo vệ tạm thời trống người; cả hai bước ra từ sau cột bê tông chắn lối vào thang máy.',
                },
                effects: { stress: 10 },
                nextNodeId: 's2_garage_corner',
              },
            ],
          },
          {
            id: 'sprint_vehicle',
            label: { en: 'Trigger your panic keyfob alarm and bolt for the exit ramp', vi: 'Bấm còi báo động khẩn và chạy vọt lên dốc thoát hiểm' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Ear-splitting horn blasts echo across the concrete deck, drawing eyes while one assailant lunges to cut you off.',
                  vi: 'Tiếng còi báo động vang dội khắp hầm bê tông thu hút sự chú ý, nhưng một tên vẫn lao tới chặn đầu bạn.',
                },
                nextNodeId: 's2_garage_corner',
              },
            ],
          },
        ],
      },
      s2_garage_corner: {
        id: 's2_garage_corner',
        stageNumber: 2,
        prompt: {
          en: 'One robber grabs your coat lapel demanding the bank envelope while the second keeps watch near the exit lane.',
          vi: 'Một tên túm cổ áo bạn đòi phong bì ngân hàng trong khi tên còn lại canh chừng lối ra.',
        },
        choices: [
          {
            id: 'throw_decoy_envelope',
            label: { en: 'Toss a fake receipt envelope far away and sprint opposite', vi: 'Ném phong bì biên lai giả ra xa rồi chạy hướng ngược lại' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 72,
                modifiers: { smartsHigh: 20, healthHigh: 15 },
                text: {
                  en: 'Both robbers dive for the decoy packet as you sprint up the ramp into broad daylight with your real cash intact.',
                  vi: 'Cả hai lao về phía phong bì giả đúng lúc bạn chạy thoát lên mặt đường sáng đèn cùng số tiền nguyên vẹn.',
                },
                effects: { happiness: 8, stress: 5 },
                tone: 'positive',
                nextNodeId: null,
              },
              {
                weight: 28,
                text: {
                  en: 'The lookout catches on immediately and shoves you hard against a parked hood, cracking your head against the metal.',
                  vi: 'Tên canh chừng nhận ra ngay và xô mạnh khiến đầu bạn đập vào nắp ca-pô xe bên cạnh.',
                },
                effects: { health: -14, cash: -3500, stress: 16 },
                inflictInjury: 'concussion',
                nextNodeId: 's3_aftermath',
              },
            ],
          },
          {
            id: 'surrender_envelope',
            label: { en: 'Release the cash envelope immediately to avoid injury', vi: 'Giao ngay phong bì tiền mặt để tránh thương tích' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They snatch {usd:3500} and speed away on a stolen motorbike. Garage cameras capture their jacket markings for {police}.',
                  vi: 'Chúng giật mất {usd:3500} rồi phóng xe máy trốn thoát. Camera tầng hầm ghi lại đặc điểm nhận dạng cho {police}.',
                },
                effects: { cash: -3500, happiness: -8, stress: 12 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'martial_takedown',
            label: { en: 'Break the lapel grip with a clean Martial Arts hip throw', vi: 'Phá thế túm áo bằng đòn quật hông võ thuật' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 58,
                modifiers: { martialArtsBonus: 35, healthHigh: 15 },
                text: {
                  en: 'The lead mugger hits the concrete breathless; his partner panics and flees as garage security rushes over.',
                  vi: 'Tên cầm đầu ngã mạnh xuống nền bê tông tắt thở tạm thời; đồng bọn hoảng sợ bỏ chạy khi bảo vệ chạy tới.',
                },
                effects: { happiness: 10, karma: 6, stress: -4 },
                nextNodeId: 's3_aftermath',
              },
              {
                weight: 42,
                text: {
                  en: 'The second robber blindsides you from the flank before escaping with part of the cash.',
                  vi: 'Tên thứ hai đánh úp từ bên hông trước khi tẩu thoát cùng một phần số tiền.',
                },
                effects: { health: -15, cash: -2200, stress: 15 },
                inflictInjury: 'fractured_ribs',
                nextNodeId: 's3_aftermath',
              },
            ],
          },
        ],
      },
      s3_aftermath: {
        id: 's3_aftermath',
        stageNumber: 3,
        prompt: {
          en: 'Garage security seals the barrier gate while {police} detectives review CCTV clips of the ambush.',
          vi: 'Bảo vệ tòa nhà hạ barie phong tỏa lối ra khi điều tra viên {police} trích xuất camera vụ phục kích.',
        },
        choices: [
          {
            id: 'press_charges',
            label: { en: 'Sign a formal witness affidavit to prosecute the gang', vi: 'Ký biên bản nhân chứng để truy tố băng nhóm cướp giật' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your detailed testimony helps {police} track down a recurring bank-following ring operating across {city}.',
                  vi: 'Lời khai chi tiết của bạn giúp {police} triệt phá băng nhóm chuyên theo dõi khách rút tiền ngân hàng tại {city}.',
                },
                effects: { karma: 8, happiness: 4 },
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
    id: 'rob_estate_heist',
    category: 'robbery',
    icon: 'homeInvasion',
    dangerCue: 'crime',
    title: { en: 'Organized Residence Heist', vi: 'Vụ Đột Nhập Có Tổ Chức Vào Tư Gia' },
    minAge: 22,
    maxAge: 92,
    totalStages: 3,
    entryNodeId: 's1',
    requiresOwnedProperty: true,
    requiresHighCashUsd: 50000,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Late on a rainy Thursday at {property}, your phone alerts you that perimeter cameras went offline simultaneously. Through the study window, a white utility van idles silently by the garden gate.',
          vi: 'Tối thứ Năm mưa lớn tại {property}, điện thoại báo toàn bộ camera vòng ngoài đồng loạt mất tín hiệu. Qua cửa sổ phòng làm việc, một chiếc xe tải trắng đang đỗ im lìm bên cổng vườn.',
        },
        choices: [
          {
            id: 'panic_room_dispatch',
            label: { en: 'Retreat to the fortified safe room and contact tactical {police}', vi: 'Rút vào phòng an toàn gia cố và gọi lực lượng phản ứng nhanh {police}' },
            qualificationTag: 'high_security',
            outcomes: [
              {
                weight: 75,
                modifiers: { highSecurityBonus: 30, highWealthBonus: 15 },
                text: {
                  en: 'Backup cellular uplink bypasses their jammer; armed tactical units arrive within four minutes.',
                  vi: 'Đường truyền di động dự phòng vượt qua thiết bị phá sóng; cảnh sát cơ động có mặt chỉ sau bốn phút.',
                },
                nextNodeId: 's2_siege_resolved',
              },
              {
                weight: 25,
                text: {
                  en: 'Before the safe-room bolt engages, three masked professionals step into the study armed with suppressed pistols.',
                  vi: 'Trước khi chốt phòng an toàn kịp khóa, ba kẻ bịt mặt chuyên nghiệp bước vào phòng làm việc cùng vũ khí giảm thanh.',
                },
                effects: { stress: 18 },
                nextNodeId: 's2_vault_standoff',
              },
            ],
          },
          {
            id: 'negotiate_calmly',
            label: { en: 'Step into the foyer calmly to buy time while discreetly alerting neighbors', vi: 'Bình tĩnh bước ra sảnh câu giờ trong lúc gửi tín hiệu cầu cứu ngầm' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The crew leader eyes your calm demeanor warily and orders you toward the wall safe.',
                  vi: 'Tên cầm đầu quan sát thái độ điềm tĩnh của bạn đầy cảnh giác rồi ra lệnh dẫn tới két tường.',
                },
                nextNodeId: 's2_vault_standoff',
              },
            ],
          },
          {
            id: 'god_vaporize_threat',
            label: { en: 'Freeze time in the hallway and disarm the entire crew', vi: 'Ngưng đọng không gian hành lang và tước vũ khí toàn bộ nhóm trộm' },
            qualificationTag: 'god_power',
            requiresGod: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Reality stills for three heartbeats. When motion resumes, the crew finds themselves neatly bound beside their van as patrol lights turn the corner.',
                  vi: 'Thực tại ngừng trôi trong ba nhịp tim. Khi thời gian tiếp tục, cả băng cướp kinh hoàng thấy mình đã bị trói gọn bên xe đúng lúc xe tuần tra rẽ vào phố.',
                },
                effects: { happiness: 10, stress: -15 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_siege_resolved: {
        id: 's2_siege_resolved',
        stageNumber: 2,
        prompt: {
          en: 'Red-and-blue floodlights sweep the courtyard as officers surround the utility van. The crew drops their tools and surrenders without firing a shot.',
          vi: 'Đèn pha cảnh sát quét khắp sân vườn khi lực lượng chức năng bao vây chiếc xe tải. Nhóm đột nhập buông dụng cụ đầu hàng không nổ một phát súng.',
        },
        choices: [
          {
            id: 'upgrade_security_praise',
            label: { en: 'Thank the responding officers and reinforce perimeter sensors', vi: 'Cảm ơn lực lượng chức năng và nâng cấp cảm biến vòng ngoài' },
            costUsd: 2500,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your home and assets remain completely untouched, and your estate security protocols become virtually impenetrable.',
                  vi: 'Tài sản và tư gia được bảo toàn nguyên vẹn, đồng thời hệ thống an ninh của bạn được củng cố vững chắc.',
                },
                effects: { cash: -2500, happiness: 10, stress: -10 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_vault_standoff: {
        id: 's2_vault_standoff',
        stageNumber: 2,
        prompt: {
          en: 'The crew leader holds a suppressed pistol steady at your chest, demanding {usd:18000} in liquid reserves from the study safe within thirty seconds.',
          vi: 'Tên cầm đầu chĩa khẩu súng gắn giảm thanh vào ngực bạn, yêu cầu mở két sắt giao {usd:18000} tiền mặt dự trữ trong vòng ba mươi giây.',
        },
        choices: [
          {
            id: 'open_safe_comply',
            label: { en: 'Open the safe without sudden movements to preserve everyone’s life', vi: 'Mở két chậm rãi, không manh động để bảo toàn tính mạng' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They empty {usd:18000} into a duffel bag and vanish into the rain. You survive physically intact, though shaken by the precision of the raid.',
                  vi: 'Chúng gom {usd:18000} vào túi vải rồi biến mất trong màn mưa. Bạn thoát nạn nguyên vẹn nhưng chịu cú sốc tinh thần nặng nề.',
                },
                effects: { cash: -18000, happiness: -12, stress: 18 },
                inflictInjury: 'psychological_trauma',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'fight_gunman',
            label: { en: 'Deflect the barrel and counterattack at point-blank range', vi: 'Gạt nòng súng và phản công ở cự ly gần' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 42,
                modifiers: { martialArtsBonus: 35, ownedWeaponBonus: 20, healthHigh: 15 },
                text: {
                  en: 'You wrench the pistol clear as the shot embeds into the ceiling plaster; stunned by the noise, the crew flees empty-handed.',
                  vi: 'Bạn gạt phăng nòng súng khiến phát đạn găm lên trần nhà; bất ngờ trước tiếng nổ, cả nhóm tháo chạy tay trắng.',
                },
                effects: { happiness: 12, stress: 10 },
                popularityDelta: 8,
                tone: 'milestone',
                nextNodeId: null,
              },
              {
                weight: 58,
                text: {
                  en: 'A suppressed round tears through your shoulder before sirens scatter the crew into the rainy night.',
                  vi: 'Một viên đạn giảm thanh xuyên qua vai bạn trước khi tiếng còi cảnh sát khiến nhóm cướp tán loạn tháo chạy.',
                },
                effects: { health: -32, cash: -6000, stress: 22 },
                inflictInjury: 'gunshot_trauma',
                nextNodeId: 's3_trauma_ward',
              },
            ],
          },
          {
            id: 'mutant_shatter_weapons',
            label: { en: 'Crush their firearms simultaneously with Mutant force', vi: 'Bóp nát toàn bộ vũ khí của chúng cùng lúc bằng sức mạnh Dị nhân' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Steel barrels crumple like paper in their palms. The seasoned thieves collapse to their knees begging for mercy before you send them running.',
                  vi: 'Những nòng súng thép bẹp dúm như giấy ngay trong tay chúng. Băng cướp chuyên nghiệp khuỵu gối xin tha trước khi tháo chạy bán sống bán chết.',
                },
                effects: { happiness: 10, stress: -12 },
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_trauma_ward: {
        id: 's3_trauma_ward',
        stageNumber: 3,
        prompt: {
          en: 'Surgeons extract the bullet fragment at the trauma center. Recovery will require dedicated hospital rehabilitation.',
          vi: 'Các bác sĩ phẫu thuật gắp mảnh đạn tại trung tâm chấn thương. Bạn cần tiếp tục điều trị hồi phục chuyên sâu tại bệnh viện.',
        },
        choices: [
          {
            id: 'begin_rehab',
            label: { en: 'Commit to full medical recovery and cooperate with detectives', vi: 'Tập trung điều trị y tế và phối hợp điều tra với cảnh sát' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You pull through surgery with severe gunshot trauma logged on your medical chart. Visit Health & Mind to treat the injury.',
                  vi: 'Bạn vượt qua ca phẫu thuật nhưng mang chấn thương do đạn bắn. Hãy tới mục Sức khỏe & Tinh thần để điều trị dứt điểm.',
                },
                effects: { cash: -2800, happiness: -8 },
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== 3. SERIAL KILLERS, STALKERS & ABDUCTIONS (4 TREES) ====================
  {
    id: 'stalk_cipher_killer',
    category: 'stalker',
    icon: 'serialStalker',
    dangerCue: 'killer',
    title: { en: 'The Cipher Killer Alert', vi: 'Báo Động Sát Nhân Mật Mã' },
    minAge: 16,
    maxAge: 85,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: '{city} has been gripped by a city-wide serial killer alert for three weeks. Returning home at dusk, you discover a folded grey envelope taped to your mailbox containing the exact geometric cipher shown on {police} news bulletins.',
          vi: '{city} đang rúng động suốt ba tuần vì cảnh báo sát nhân hàng loạt. Trở về nhà lúc chạng vạng, bạn phát hiện một phong bì xám dán trên hộp thư chứa đúng ký hiệu hình học từng xuất hiện trên bản tin truy nã của {police}.',
        },
        choices: [
          {
            id: 'report_police_trap',
            label: { en: 'Preserve fingerprints and immediately contact {police} Homicide', vi: 'Giữ nguyên dấu vân tay và báo ngay cho Đội Trọng án {police}' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Detectives take the cipher seriously and place plainclothes officers along your commute near {station}.',
                  vi: 'Đội trọng án đánh giá nghiêm trọng mật mã này và bố trí trinh sát mặc thường phục dọc lộ trình gần {station}.',
                },
                nextNodeId: 's2_station_shadow',
              },
            ],
          },
          {
            id: 'decode_note_yourself',
            label: { en: 'Analyze the paper watermark and cipher pattern yourself', vi: 'Tự phân tích hoa văn giấy và quy luật mật mã' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'You recognize the timestamp refers to the empty overpass beside {station} tonight—giving you crucial lead time to coordinate with {police}.',
                  vi: 'Bạn giải ra dãy số chỉ cầu vượt vắng bên cạnh {station} vào tối nay — giúp bạn chủ động phối hợp trước với {police}.',
                },
                effects: { smarts: 3 },
                nextNodeId: 's2_station_shadow',
              },
              {
                weight: 35,
                text: {
                  en: 'While you study the note alone, your landline rings with quiet breathing on the other end—someone is watching your street right now.',
                  vi: 'Khi bạn đang tự giải mã, điện thoại bàn đổ chuông với tiếng thở đều đặn ở đầu dây bên kia — kẻ đó đang quan sát ngay ngoài phố.',
                },
                effects: { stress: 15 },
                nextNodeId: 's2_deadly_pursuit',
              },
            ],
          },
          {
            id: 'dismiss_prank',
            label: { en: 'Crumple the note as a cruel prank and head out for evening errands', vi: 'Vò nát lá thư vì nghĩ là trò đùa ác ý rồi đi ra ngoài như thường lệ' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Two blocks from {station}, a tall figure in a dark raincoat matches your exact stride in the rain.',
                  vi: 'Cách {station} hai dãy phố, một bóng người cao lớn mặc áo mưa tối màu bước đều ngay sau lưng bạn dưới trời mưa.',
                },
                effects: { stress: 14 },
                nextNodeId: 's2_deadly_pursuit',
              },
            ],
          },
        ],
      },
      s2_station_shadow: {
        id: 's2_station_shadow',
        stageNumber: 2,
        prompt: {
          en: 'Under the sodium lamps near {station}, the suspect steps into view carrying a concealed surgical kit, unaware detectives are closing in two hundred meters back.',
          vi: 'Dưới ánh đèn vàng gần {station}, nghi phạm xuất hiện với túi dụng cụ sắc nhọn giấu trong áo, không hay biết trinh sát đang khép vòng vây cách đó hai trăm mét.',
        },
        choices: [
          {
            id: 'lure_to_cameras',
            label: { en: 'Stay under brightly lit station cameras and stall calmly for 20 seconds', vi: 'Đứng đúng vùng sáng camera nhà ga và bình tĩnh câu giờ 20 giây' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 82,
                modifiers: { smartsHigh: 20, healthHigh: 10 },
                text: {
                  en: 'Plainclothes officers tackle the Cipher Killer cleanly beneath the station archway before they can draw a blade.',
                  vi: 'Các trinh sát lao tới khống chế gọn Sát Nhân Mật Mã ngay dưới mái vòm nhà ga trước khi hắn kịp rút hung khí.',
                },
                nextNodeId: 's3_testimony_reward',
              },
              {
                weight: 18,
                text: {
                  en: 'Sensing the trap at the last second, the killer lunges desperately across the walkway toward you!',
                  vi: 'Đánh hơi thấy cái bẫy vào giây cuối, tên sát nhân điên cuồng lao thẳng về phía bạn!',
                },
                nextNodeId: 's2_deadly_pursuit',
              },
            ],
          },
          {
            id: 'mutant_counter_killer',
            label: { en: 'Step into the shadow and turn the hunter into the prey', vi: 'Bước vào bóng tối và biến kẻ săn mồi thành con mồi' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You catch the killer’s blade effortlessly between two fingers and leave him unconscious beneath a streetlight with his cipher notes pinned neatly beside him.',
                  vi: 'Bạn kẹp gọn lưỡi dao bằng hai ngón tay rồi đánh ngất tên sát nhân ngay dưới cột đèn cùng xấp mật mã đặt gọn bên cạnh.',
                },
                effects: { cash: 15000, happiness: 12, karma: 10, stress: -12 },
                popularityDelta: 14,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_deadly_pursuit: {
        id: 's2_deadly_pursuit',
        stageNumber: 2,
        prompt: {
          en: 'The stairwell exit at {station} is deserted. The Cipher Killer blocks the landing with cold, unblinking composure and raises a gleaming scalpel.',
          vi: 'Lối cầu thang bộ tại {station} không một bóng người. Sát Nhân Mật Mã chặn kín chiếu nghỉ với ánh mắt lạnh lẽo và giơ cao lưỡi dao sắc lẹm.',
        },
        choices: [
          {
            id: 'desperate_fight_back',
            label: { en: 'Commit everything to a disciplined Martial Arts / physical counter', vi: 'Dồn toàn lực tung đòn võ thuật và thể lực phản kích' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 55,
                modifiers: { martialArtsBonus: 45, healthHigh: 25, ownedWeaponBonus: 25 },
                text: {
                  en: 'You smash the attacker’s wrist against the concrete handrail, disarming him and sprinting out to alert transit officers.',
                  vi: 'Bạn đập mạnh cổ tay hắn vào lan can bê tông, tước hung khí rồi lao ra ngoài báo cảnh sát nhà ga.',
                },
                nextNodeId: 's3_testimony_reward',
              },
              {
                weight: 30,
                text: {
                  en: 'You wrench free after a brutal struggle, collapsing outside the station doors with a deep stab wound as commuters rush to help.',
                  vi: 'Bạn giằng thoát được sau màn vật lộn khốc liệt, gục xuống cửa nhà ga với vết đâm sâu đúng lúc hành khách chạy tới cứu.',
                },
                effects: { health: -28, stress: 22 },
                inflictInjury: 'stab_wound',
                tone: 'negative',
                nextNodeId: null,
              },
              {
                weight: 15,
                text: {
                  en: 'Your foot slips on the rain-slick stairs. The city mourns another victim of the Cipher Killer before dawn.',
                  vi: 'Bạn trượt chân trên bậc thang trơn nước mưa. Thành phố bàng hoàng ghi nhận thêm một nạn nhân của Sát Nhân Mật Mã trước bình minh.',
                },
                causeDeath: {
                  en: 'Murdered by the infamous Cipher Killer near the transit station',
                  vi: 'Bị Sát Nhân Mật Mã sát hại tại cầu thang bộ nhà ga',
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'pull_fire_alarm_bolt',
            label: { en: 'Smash the stairwell fire alarm glass and vault the lower railing', vi: 'Đập vỡ hộp báo cháy cầu thang và nhảy qua lan can tầng dưới' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 72,
                modifiers: { healthHigh: 25, smartsHigh: 15 },
                text: {
                  en: 'Blaring fire bells flood the stairwell with commuters; the killer vanishes into the rain while you land bruised but alive.',
                  vi: 'Chuông báo cháy inh ỏi kéo hàng chục hành khách ùa vào; tên sát nhân lẩn mất trong màn mưa còn bạn tiếp đất bầm dập nhưng sống sót.',
                },
                effects: { health: -10, stress: 16 },
                inflictInjury: 'fractured_ribs',
                tone: 'negative',
                nextNodeId: null,
              },
              {
                weight: 28,
                text: {
                  en: 'The killer intercepts you before your hand reaches the alarm box. The stairwell falls tragically silent.',
                  vi: 'Tên sát nhân kịp áp sát trước khi tay bạn chạm tới nút báo cháy. Cầu thang chìm vào im lặng tang thương.',
                },
                causeDeath: {
                  en: 'Fell victim to the Cipher Killer during a late-night pursuit',
                  vi: 'Thiệt mạng trong cuộc truy đuổi của Sát Nhân Mật Mã vào đêm khuya',
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'god_smite_killer',
            label: { en: 'Utter a divine judgment that shatters the killer’s mind', vi: 'Tuyên phán thần lực khiến tâm trí tên sát nhân sụp đổ tại chỗ' },
            qualificationTag: 'god_power',
            requiresGod: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The killer drops to his knees weeping in terror and confesses every crime to the nearest police precinct.',
                  vi: 'Tên sát nhân quỳ sụp xuống khóc lóc trong kinh hoàng và tự thú toàn bộ tội ác tại đồn cảnh sát gần nhất.',
                },
                effects: { cash: 20000, happiness: 14, karma: 15 },
                popularityDelta: 15,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_testimony_reward: {
        id: 's3_testimony_reward',
        stageNumber: 3,
        prompt: {
          en: 'Your testimony closes the highest-profile serial investigation in {city} history. The municipal council awards a {usd:15000} citizen bounty and press outlets request an interview.',
          vi: 'Lời khai của bạn khép lại chuyên án sát nhân hàng loạt lớn nhất lịch sử {city}. Hội đồng thành phố trao thưởng công dân {usd:15000} và báo chí xin phỏng vấn.',
        },
        choices: [
          {
            id: 'accept_public_honor',
            label: { en: 'Accept the reward and speak calmly about public vigilance', vi: 'Nhận tiền thưởng và chia sẻ điềm tĩnh về cảnh giác cộng đồng' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Citizens across {city} hail your courage. Your Popularity surges alongside a generous civic reward.',
                  vi: 'Người dân khắp {city} ca ngợi bản lĩnh của bạn. Độ nổi tiếng tăng vọt cùng khoản tiền thưởng xứng đáng.',
                },
                effects: { cash: 15000, happiness: 15, karma: 12, stress: -10 },
                popularityDelta: 14,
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
    id: 'stalk_night_rideshare',
    category: 'stalker',
    icon: 'serialStalker',
    dangerCue: 'killer',
    title: { en: 'Late-Night Rideshare Deviation', vi: 'Chuyến Xe Công Nghệ Lệch Lộ Trình Đêm Khuya' },
    minAge: 16,
    maxAge: 82,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'Heading home from {district} past midnight, you realize the rideshare driver has quietly cancelled the trip inside the app, engaged the child-safety door locks, and turned off the highway toward the deserted industrial docks.',
          vi: 'Trên đường về từ {district} sau nửa đêm, bạn phát hiện tài xế xe công nghệ đã âm thầm hủy chuyến trên ứng dụng, bật chốt khóa trẻ em và rẽ khỏi quốc lộ hướng về khu cảng công nghiệp hoang vắng.',
        },
        choices: [
          {
            id: 'silent_gps_sos',
            label: { en: 'Stay composed and silently share live GPS coordinates with {police}', vi: 'Giữ vẻ bình tĩnh và âm thầm gửi tọa độ GPS trực tiếp tới {police}' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You dim your phone screen to minimum brightness and transmit an emergency silent text with the license plate and live route.',
                  vi: 'Bạn giảm độ sáng màn hình xuống mức thấp nhất và gửi tin nhắn khẩn im lặng kèm biển số xe cùng định vị trực tiếp.',
                },
                nextNodeId: 's2_warehouse_approach',
              },
            ],
          },
          {
            id: 'demand_stop_now',
            label: { en: 'Confront the driver immediately and grab the door handle', vi: 'Chất vấn tài xế ngay lập tức và giật tay nắm cửa' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The rear doors do not budge; the driver speeds up sharply and turns down an unlit warehouse lane.',
                  vi: 'Cửa sau bị khóa chặt; tài xế đạp ga tăng tốc rẽ thẳng vào con đường nhà kho không đèn.',
                },
                effects: { stress: 14 },
                nextNodeId: 's2_warehouse_approach',
              },
            ],
          },
        ],
      },
      s2_warehouse_approach: {
        id: 's2_warehouse_approach',
        stageNumber: 2,
        prompt: {
          en: 'The car slows to 35 km/h over a cracked railway crossing before the abandoned pier. The driver reaches down beside his seat for a roll of duct tape and a heavy wrench.',
          vi: 'Chiếc xe giảm tốc còn khoảng 35 km/h khi băng qua đoạn đường ray nứt trước bến cảng hoang. Tài xế cúi tay xuống cạnh ghế lấy cuộn băng keo và chiếc cờ-lê nặng.',
        },
        choices: [
          {
            id: 'headrest_strike',
            label: { en: 'Detach the headrest prong and force the driver off the road', vi: 'Rút thanh tựa đầu và khống chế buộc tài xế dừng xe' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 68,
                modifiers: { martialArtsBonus: 30, healthHigh: 20, smartsHigh: 15 },
                text: {
                  en: 'You hook the driver’s shoulder and yank the handbrake as the sedan skids into a chain-link fence right as patrol sirens close in!',
                  vi: 'Bạn khóa chặt vai tài xế và giật phanh tay khiến xe trượt sát hàng rào lưới thép đúng lúc tiếng còi xe tuần tra áp sát!',
                },
                nextNodeId: 's3_survivor_testimony',
              },
              {
                weight: 32,
                text: {
                  en: 'The car jolts violently into a concrete bollard; you climb out of the cracked front window with fractured ribs while the driver flees.',
                  vi: 'Chiếc xe đâm mạnh vào trụ bê tông; bạn chui qua kính trước thoát thân với vết rạn xương sườn khi tài xế bỏ chạy.',
                },
                effects: { health: -16, stress: 16 },
                inflictInjury: 'fractured_ribs',
                tone: 'negative',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'climb_front_bail',
            label: { en: 'Climb over the front console, pop the unlocked front door, and roll out', vi: 'Trèo lên khoang trước, mở cửa không khóa và lăn người thoát ra ngoài' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 70,
                modifiers: { healthHigh: 25 },
                text: {
                  en: 'You tuck your shoulder and tumble onto the gravel shoulder, sprinting to a lit security checkpoint bruised but alive.',
                  vi: 'Bạn thu vai lăn gọn xuống lề đường sỏi rồi chạy thẳng tới trạm gác sáng đèn — trầy xước nhưng sống sót hoàn toàn.',
                },
                effects: { health: -10, stress: 12 },
                inflictInjury: 'concussion',
                tone: 'neutral',
                nextNodeId: null,
              },
              {
                weight: 30,
                text: {
                  en: 'The driver slams on the brakes and lunges over the console with the wrench before you can clear the doorway.',
                  vi: 'Tài xế phanh gấp và vung cờ-lê tấn công ngay trước khi bạn kịp thoát khỏi cánh cửa.',
                },
                causeDeath: {
                  en: 'Abducted and killed by a predatory fake rideshare driver near the industrial docks',
                  vi: 'Bị kẻ giả mạo tài xế xe công nghệ sát hại gần khu cảng công nghiệp',
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'mutant_rip_door',
            label: { en: 'Tear the locked rear door clean off its hinges', vi: 'Xé toạc cánh cửa sau đang khóa khỏi bản lề bằng dị năng' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Screaming hinges snap like twigs. The horrified abductor slams the brakes and surrenders instantly as patrol lights pull up behind you.',
                  vi: 'Bản lề thép gãy vụn như cành khô. Kẻ bắt cóc kinh hãi phanh gấp và đầu hàng ngay tại chỗ khi xe cảnh sát vừa kịp tới.',
                },
                effects: { cash: 6000, happiness: 10, karma: 8, stress: -10 },
                popularityDelta: 8,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_survivor_testimony: {
        id: 's3_survivor_testimony',
        stageNumber: 3,
        prompt: {
          en: '{police} arrest the fake driver—linking him to three unsolved disappearances in {city}. The rideshare platform offers a formal safety settlement and public commendation.',
          vi: '{police} bắt giữ tên tài xế giả mạo — thủ phạm của ba vụ mất tích chưa có lời giải tại {city}. Nền tảng đặt xe gửi khoản bồi thường an toàn cùng lời tuyên dương.',
        },
        choices: [
          {
            id: 'accept_safety_settlement',
            label: { en: 'Accept the settlement and advocate for stronger passenger SOS checks', vi: 'Nhận khoản bồi thường và kêu gọi siết chặt kiểm tra an toàn hành khách' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your quick thinking prevented a tragedy and saved future passengers. You receive {usd:8500} and widespread public respect.',
                  vi: 'Sự nhanh trí của bạn đã ngăn chặn thảm kịch và bảo vệ nhiều hành khách khác. Bạn nhận {usd:8500} cùng sự trân trọng từ công chúng.',
                },
                effects: { cash: 8500, happiness: 12, karma: 10, stress: -8 },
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
    id: 'stalk_obsessive_fan',
    category: 'stalker',
    icon: 'serialStalker',
    dangerCue: 'killer',
    title: { en: 'The Obsessive Stalker', vi: 'Kẻ Rình Rập Ám Ảnh' },
    minAge: 18,
    maxAge: 78,
    totalStages: 3,
    entryNodeId: 's1',
    requiresHighLooksOrFame: true,
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'For two weeks, unaddressed bouquets and telephoto prints showing you inside your own living room have been slipped under your door in {city}. Tonight, the lobby concierge whispers that someone matching the sender’s description just rode up the service elevator.',
          vi: 'Suốt hai tuần liền, những bó hoa không đề tên và ảnh chụp lén bạn qua cửa sổ phòng khách liên tục bị nhét dưới khe cửa tại {city}. Tối nay, lễ tân báo khẽ rằng một kẻ khớp mô tả vừa đi lên bằng thang máy kỹ thuật.',
        },
        choices: [
          {
            id: 'alert_security_police',
            label: { en: 'Stay inside the concierge security desk and summon {police}', vi: 'Ở lại ngay quầy an ninh tầng trệt và báo {police}' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Building guards lock down the elevator bank, but the stalker triggers the stairwell exit and confronts you near the lobby glass.',
                  vi: 'Bảo vệ tòa nhà khóa thang máy, nhưng kẻ rình rập thoát theo cầu thang bộ và bất ngờ áp sát khu vực sảnh kính.',
                },
                nextNodeId: 's2_lobby_confront',
              },
            ],
          },
          {
            id: 'hire_private_detail',
            label: { en: 'Pay for an immediate private security sweep and legal restraining order', vi: 'Thuê đội vệ sĩ rà soát khẩn cấp và xin lệnh cấm tiếp cận pháp lý' },
            costUsd: 2400,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Licensed security specialists intercept the stalker on the mezzanine floor without incident and hand full evidence to {police}.',
                  vi: 'Đội vệ sĩ chuyên nghiệp chặn gọn kẻ rình rập ngay tầng lửng không gây xô xát và bàn giao đầy đủ chứng cứ cho {police}.',
                },
                effects: { cash: -2400 },
                nextNodeId: 's3_restraining_order',
              },
            ],
          },
        ],
      },
      s2_lobby_confront: {
        id: 's2_lobby_confront',
        stageNumber: 2,
        prompt: {
          en: 'Eyes wide and clutching a handwritten notebook filled with your daily schedule, the stalker steps in front of you insisting the two of you were destined to be together.',
          vi: 'Đôi mắt trừng lớn, tay ôm cuốn sổ ghi kín lịch trình hằng ngày của bạn, kẻ rình rập chắn lối và khăng khăng hai người sinh ra để thuộc về nhau.',
        },
        choices: [
          {
            id: 'deescalate_calmly',
            label: { en: 'Keep your voice level and steer toward the sunlit street entrance', vi: 'Giữ giọng nói điềm đạm và lùi dần về phía cửa chính đông người' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 72,
                modifiers: { smartsHigh: 25, karmaHigh: 10 },
                text: {
                  en: 'Your steady tone keeps the stalker talking long enough for patrol officers to step through the revolving doors and take him safely into custody.',
                  vi: 'Giọng nói điềm tĩnh của bạn giữ chân hắn vừa đủ lâu để cảnh sát tuần tra bước qua cửa xoay và áp giải an toàn.',
                },
                nextNodeId: 's3_restraining_order',
              },
              {
                weight: 28,
                text: {
                  en: 'The stalker erupts in rage and slashes wildly with a hidden box-cutter before guards tackle him to the marble floor.',
                  vi: 'Kẻ rình rập bỗng nổi điên vung dao rọc giấy chém loạn xạ trước khi bảo vệ kịp quật ngã hắn xuống sàn đá.',
                },
                effects: { health: -16, happiness: -12, stress: 18 },
                inflictInjury: 'psychological_trauma',
                nextNodeId: 's3_restraining_order',
              },
            ],
          },
          {
            id: 'martial_restrain',
            label: { en: 'Neutralize the lunge cleanly with a Martial Arts wrist lock', vi: 'Khóa tay khống chế gọn gàng bằng kỹ thuật Võ thuật' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 75,
                modifiers: { martialArtsBonus: 35, healthHigh: 15 },
                text: {
                  en: 'You pin the stalker smoothly until building security applies restraints, preventing any injury to bystanders.',
                  vi: 'Bạn khống chế gọn kẻ quá khích cho tới khi bảo vệ kịp khóa tay, không để bất kỳ ai bị thương.',
                },
                effects: { happiness: 6, stress: 4 },
                popularityDelta: 6,
                nextNodeId: 's3_restraining_order',
              },
              {
                weight: 25,
                text: {
                  en: 'A frantic scuffle leaves you bruised and deeply shaken before officers separate you.',
                  vi: 'Cuộc giằng co hỗn loạn khiến bạn bầm dập và sang chấn tâm lý trước khi cảnh sát kịp can thiệp.',
                },
                effects: { health: -10, stress: 16 },
                inflictInjury: 'psychological_trauma',
                nextNodeId: 's3_restraining_order',
              },
            ],
          },
          {
            id: 'mutant_psychic_wipe',
            label: { en: 'Use Mutant psychic pressure to permanently shatter their obsession', vi: 'Dùng áp lực tâm linh Dị nhân xóa sạch nỗi ám ảnh của kẻ rình rập' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your gaze locks onto theirs; the notebook slips from trembling fingers and the stalker turns silently away, never daring to approach you again.',
                  vi: 'Ánh mắt bạn ghim chặt lấy hắn; cuốn sổ rơi khỏi bàn tay run rẩy và kẻ rình rập lặng lẽ quay lưng rời đi, không bao giờ dám bén mảng nữa.',
                },
                effects: { happiness: 8, stress: -12 },
                tone: 'positive',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s3_restraining_order: {
        id: 's3_restraining_order',
        stageNumber: 3,
        prompt: {
          en: 'A magistrate grants a permanent restraining order and remands the stalker for psychiatric custody. Media outlets cover your composed handling of the ordeal.',
          vi: 'Tòa án ban hành lệnh cấm tiếp cận vĩnh viễn và đưa kẻ rình rập đi giám định cưỡng chế. Truyền thông đưa tin về cách xử lý bình tĩnh của bạn.',
        },
        choices: [
          {
            id: 'close_chapter',
            label: { en: 'Change building keycodes and reclaim your peace of mind', vi: 'Thay đổi mã khóa căn hộ và lấy lại sự bình yên' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Security protocols are tightened and the ordeal concludes cleanly, boosting sympathy and public admiration.',
                  vi: 'An ninh được thắt chặt và sự việc khép lại an toàn, mang lại sự đồng cảm và kính trọng từ công chúng.',
                },
                effects: { happiness: 8, stress: -8 },
                popularityDelta: 7,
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
    id: 'stalk_basement_escape',
    category: 'stalker',
    icon: 'emergencyRescue',
    dangerCue: 'killer',
    title: { en: 'The Locked Cellar Abduction', vi: 'Cuộc Trốn Thoát Khỏi Căn Hầm Khóa Kín' },
    minAge: 18,
    maxAge: 80,
    totalStages: 3,
    entryNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        stageNumber: 1,
        prompt: {
          en: 'You wake with a throbbing headache inside an unfamiliar concrete cellar outside {city}, your wrists bound with plastic zip-ties after stopping to help a staged roadside breakdown. Faint footsteps pace on the wooden floor directly overhead.',
          vi: 'Bạn tỉnh dậy với cơn đau đầu dữ dội trong một căn hầm bê tông lạ ở ngoại ô {city}, cổ tay bị trói bằng dây rút nhựa sau khi dừng xe giúp một vụ hỏng xe dàn dựng. Tiếng bước chân khẽ vang ngay trên sàn gỗ phía trên.',
        },
        choices: [
          {
            id: 'scan_room_quietly',
            label: { en: 'Control your breathing and scan the cellar for sharp edges or tools', vi: 'Điều hòa nhịp thở và quan sát căn hầm tìm cạnh sắc hoặc dụng cụ' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Beside a rusted boiler pipe lies a jagged copper bracket—enough to saw through the plastic zip-tie silently before the cellar latch clicks.',
                  vi: 'Cạnh ống lò hơi cũ có một thanh đồng sắc cạnh — vừa đủ để bạn âm thầm cưa đứt dây rút nhựa trước khi chốt cửa hầm bật mở.',
                },
                effects: { smarts: 2 },
                nextNodeId: 's2_cellar_stairs',
              },
            ],
          },
          {
            id: 'strain_bindings',
            label: { en: 'Snap the zip-tie by slamming your wrists sharply over your hip', vi: 'Dồn sức giật mạnh cổ tay ngang hông để bứt đứt dây rút' },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 65,
                modifiers: { healthHigh: 25, martialArtsBonus: 20 },
                text: {
                  en: 'The plastic ratchet snaps cleanly on the second jolt, freeing your hands just as the basement bulb flickers on.',
                  vi: 'Khớp khóa nhựa bung đứt ở cú giật thứ hai, giải phóng đôi tay bạn đúng lúc bóng đèn tầng hầm bật sáng.',
                },
                nextNodeId: 's2_cellar_stairs',
              },
              {
                weight: 35,
                text: {
                  en: 'The noise alerts your captor; heavy boots descend the wooden stairs immediately.',
                  vi: 'Tiếng động làm kẻ bắt cóc chú ý; tiếng giày nặng lập tức bước xuống cầu thang gỗ.',
                },
                effects: { health: -6, stress: 15 },
                nextNodeId: 's2_cellar_stairs',
              },
            ],
          },
          {
            id: 'mutant_shatter_cellar',
            label: { en: 'Shatter the restraints and blast the cellar door off its frame', vi: 'Phá tan dây trói và thổi bay cánh cửa hầm bằng sức mạnh Dị nhân' },
            qualificationTag: 'mutant_power',
            requiresMutant: true,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Splintered oak explodes upward into the cabin. You subdue the stunned abductor effortlessly and guide {police} to the hideout, ending a multi-year abduction case.',
                  vi: 'Cánh cửa gỗ sồi nổ tung lên tầng trên. Bạn khống chế gọn kẻ bắt cóc đang chết lặng và dẫn {police} tới sào huyệt, khép lại vụ án mất tích nhiều năm.',
                },
                effects: { cash: 18000, happiness: 14, karma: 12, stress: -14 },
                popularityDelta: 15,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
      s2_cellar_stairs: {
        id: 's2_cellar_stairs',
        stageNumber: 2,
        prompt: {
          en: 'The captor descends halfway down the stairs carrying a flashlight and a heavy rope, squinting into the dim corner where you pretend to remain bound.',
          vi: 'Kẻ bắt cóc bước xuống nửa cầu thang, tay cầm đèn pin và dây thừng, nheo mắt nhìn vào góc tối nơi bạn đang giả vờ vẫn bị trói.',
        },
        choices: [
          {
            id: 'ambush_and_bolt',
            label: { en: 'Strike the captor’s knee as they step down and bolt for the highway', vi: 'Đánh gục đầu gối kẻ bắt cóc khi hắn bước xuống rồi chạy thẳng ra quốc lộ' },
            qualificationTag: 'martial_arts',
            outcomes: [
              {
                weight: 68,
                modifiers: { martialArtsBonus: 35, healthHigh: 25, smartsHigh: 15 },
                text: {
                  en: 'You sweep the captor’s leg cleanly, lock the cellar bolt from the outside, and flag down a passing highway patrol car!',
                  vi: 'Bạn quét chân quật ngã hắn, cài chốt khóa cửa hầm từ bên ngoài và chặn được xe tuần tra quốc lộ đi ngang!',
                },
                nextNodeId: 's3_rescue_hero',
              },
              {
                weight: 20,
                text: {
                  en: 'You take a brutal blow to the ribs during the scramble but manage to smash through a ground window and reach the road bleeding.',
                  vi: 'Bạn lĩnh cú đánh mạnh vào mạn sườn lúc giằng co nhưng vẫn đập vỡ cửa sổ tầng trệt và lê ra tới đường lớn.',
                },
                effects: { health: -24, stress: 20 },
                inflictInjury: 'fractured_ribs',
                nextNodeId: 's3_rescue_hero',
              },
              {
                weight: 12,
                text: {
                  en: 'The captor anticipates your feint on the stairs. Days later, search teams find only your abandoned car on the shoulder.',
                  vi: 'Kẻ bắt cóc phát hiện đòn đánh lừa của bạn ngay trên cầu thang. Nhiều ngày sau, đội tìm kiếm chỉ thấy chiếc xe bỏ không bên lề đường.',
                },
                causeDeath: {
                  en: 'Did not survive a roadside abduction outside the city',
                  vi: 'Thiệt mạng trong vụ bắt cóc dàn dựng ở vùng ngoại ô',
                },
                tone: 'crime',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'climb_vent_shaft',
            label: { en: 'Slip quietly through the high coal-chute window while distracted', vi: 'Lách nhanh qua ô cửa thông gió cao trong lúc hắn sơ hở' },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 78,
                modifiers: { smartsHigh: 25, healthHigh: 15 },
                text: {
                  en: 'You squeeze silently out into the pine woods and reach a rural service station where the attendant immediately calls {police}.',
                  vi: 'Bạn lách êm ra khu rừng thông và chạy tới trạm xăng nông thôn nơi nhân viên lập tức gọi {police}.',
                },
                effects: { health: -6, stress: 12 },
                nextNodeId: 's3_rescue_hero',
              },
              {
                weight: 22,
                text: {
                  en: 'Loose brick gives way under your boot; the fall leaves you with a severe concussion before you crawl to the highway.',
                  vi: 'Viên gạch lỏng trượt dưới chân khiến bạn ngã chấn động não trước khi cố bò ra tới quốc lộ.',
                },
                effects: { health: -18, stress: 18 },
                inflictInjury: 'concussion',
                nextNodeId: 's3_rescue_hero',
              },
            ],
          },
        ],
      },
      s3_rescue_hero: {
        id: 's3_rescue_hero',
        stageNumber: 3,
        prompt: {
          en: 'Emergency paramedics wrap you in a thermal blanket as {police} raid the cabin and arrest a serial abductor wanted across three provinces.',
          vi: 'Nhân viên cấp cứu đắp chăn giữ nhiệt cho bạn khi {police} đột kích căn nhà gỗ và bắt giữ kẻ bắt cóc hàng loạt bị truy nã khắp nhiều tỉnh.',
        },
        choices: [
          {
            id: 'give_key_testimony',
            label: { en: 'Provide vital courtroom testimony and accept the citizen bounty', vi: 'Cung cấp lời khai then chốt trước tòa và nhận khoản thưởng công dân' },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your extraordinary composure under pressure earns national admiration, a {usd:16000} reward, and lasting resilience.',
                  vi: 'Bản lĩnh phi thường trong hoàn cảnh sinh tử mang lại sự ngưỡng mộ trên toàn quốc cùng khoản thưởng {usd:16000}.',
                },
                effects: { cash: 16000, happiness: 14, karma: 12, stress: -8 },
                popularityDelta: 15,
                tone: 'milestone',
                nextNodeId: null,
              },
            ],
          },
        ],
      },
    },
  },
];
