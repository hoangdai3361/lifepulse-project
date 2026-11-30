# Complete Random Life Events Catalog

> Read-only export directly from game data (zero game code or properties modified).

## Summary

| Pool | Source File | Pool Type | Count |
| --- | --- | --- | ---: |
| Standard Random Life Events (`LIFE_EVENTS`) | `src/data/events.ts` | Legacy / Ordinary | 150 |
| Model Scout Discovery (`MODEL_SCOUT_EVENT`) | `src/data/events.ts` | Legacy / Special Discovery | 1 |
| Special Multi-Stage Encounters (`ENCOUNTER_MULTI_STAGE_EVENTS`) | `src/data/encounterEvents.ts` | Rare Encounter | 13 |
| School Life Multi-Stage Events (`SCHOOL_LIFE_EVENTS`) | `src/data/schoolLifeEvents.ts` | Daily / Ordinary (School) | 14 |
| Family Life Multi-Stage Events (`FAMILY_LIFE_EVENTS`) | `src/data/familyLifeEvents.ts` | Daily / Ordinary (Family) | 15 |
| Multi-Stage Dilemma Events (`MULTI_STAGE_DILEMMA_EVENTS`) | `src/data/multiStageEvents.ts` | Legacy / Multi-Stage Dilemma | 9 |
| Mutant Dormant Events (`MUTANT_DORMANT_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Dormant) | 8 |
| Mutant Awakened Events (`MUTANT_AWAKENED_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Awakened) | 12 |
| Mutant Annual Log Events (`MUTANT_ANNUAL_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Annual Log) | 22 |
| **TOTAL** | | | **244** |

---

## 1. Standard Random Life Events (`LIFE_EVENTS`) (150)

### 1. `child_blocks_tower` — The Skyscraper Tower / Tòa Tháp Khối Gỗ
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 2–4 | **Conditions:** None | **Stages:** 1
- **Prompt:** You stacked wooden blocks higher than your own head, and the family cat is eyeing the base. *(VI: Bạn vừa xếp một tòa tháp khối gỗ cao quá đầu, và chú mèo nhà đang rình mò ở chân tháp.)*
- **Choices:** [`protect`] Guard the tower carefully (*Canh giữ tòa tháp cẩn thận*) | [`smash`] Knock it down yourself for fun (*Tự tay xô đổ cho vui*)

### 2. `child_veggies` — Broccoli Showdown / Cuộc Chiến Bông Cải Xanh
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 2–5 | **Conditions:** None | **Stages:** 1
- **Prompt:** Dinner has a mountain of steamed greens. Your parents promise dessert only if the bowl is clean. *(VI: Bữa tối có một đĩa rau xanh đầy ụ. Bố mẹ hứa chỉ cho ăn tráng miệng nếu bạn ăn sạch.)*
- **Choices:** [`eat`] Chew bravely and finish it all (*Cắn răng ăn sạch không chừa miếng nào*) | [`hide`] Slip it into a napkin (*Lén giấu vào khăn giấy*)

### 3. `child_marker_wall` — Living Room Mural / Bức Tranh Tường Phòng Khách
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 3–5 | **Conditions:** None | **Stages:** 1
- **Prompt:** You found an unattended pack of permanent markers right next to a spotless white living room wall. *(VI: Bạn tìm thấy một hộp bút dạ không phai ngay cạnh bức tường trắng tinh ở phòng khách.)*
- **Choices:** [`draw_wall`] Paint a giant dragon on the wall (*Vẽ một con rồng khổng lồ lên tường*) | [`use_paper`] Ask for drawing paper instead (*Xin giấy vẽ thay vì vẽ lên tường*)

### 4. `child_stray_kitten` — Rainy Alley Kitten / Chú Mèo Con Dưới Mưa
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 3–6 | **Conditions:** None | **Stages:** 1
- **Prompt:** A tiny shivering kitten follows you home from the park. *(VI: Một chú mèo con ướt sũng, run rẩy đi theo bạn từ công viên về tận cửa nhà.)*
- **Choices:** [`beg_keep`] Dry it with a towel and ask to feed it (*Lau khô cho mèo và xin bố mẹ cho nuôi*) | [`shelter`] Bring it to a kind neighbor who rescues cats (*Đưa sang nhờ cô hàng xóm hay cứu hộ mèo*)

### 5. `child_playground_swing` — High-Altitude Swings / Xích Đu Lên Tận Mây
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 4–7 | **Conditions:** None | **Stages:** 1
- **Prompt:** Another kid dares you to jump off the swing at the highest arc. *(VI: Một đứa trẻ khác thách bạn nhảy khỏi chiếc xích đu đúng lúc bay lên cao nhất.)*
- **Choices:** [`jump`] Launch into the air! (*Lấy đà bay luôn!*) | [`decline`] Slow down safely (*Giảm tốc độ và xuống an toàn*)

### 6. `child_lucky_red_envelope` — Holiday Gift Money / Phong Bao Lì Xì Ngày Tết
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 3–8 | **Conditions:** None | **Stages:** 1
- **Prompt:** A visiting relative slips a crisp envelope of gift money into your pocket. *(VI: Một người họ hàng đến chúc Tết và dúi vào túi bạn một phong bao lì xì dày cộp.)*
- **Choices:** [`piggy_bank`] Lock it inside your piggy bank (*Bỏ ngay vào ống heo tiết kiệm*) | [`toys`] Spend it immediately on snacks and toys (*Mua ngay đồ chơi và bánh kẹo*)

### 7. `child_piano_discovery` — The Dusty Keyboard / Chiếc Đàn Phím Bụi Phủ
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 4–7 | **Conditions:** None | **Stages:** 1
- **Prompt:** You discover an old electronic keyboard tucked in the corner and start pressing keys. *(VI: Bạn tìm thấy chiếc đàn organ cũ trong góc nhà và bắt đầu bấm thử từng phím.)*
- **Choices:** [`practice`] Try to copy melodies by ear (*Tự dò giai điệu bài hát yêu thích*) | [`ignore`] Run back outside to chase butterflies (*Chạy ra sân đuổi bướm cho vui*)

### 8. `child_tooth_fairy` — Wobbly Front Tooth / Chiếc Răng Sữa Lung Lay
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 5–7 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your front tooth is hanging by a thread just before picture day. *(VI: Chiếc răng cửa của bạn lung lay sắp rụng ngay trước ngày chụp ảnh lớp.)*
- **Choices:** [`apple`] Bite into a crisp apple (*Cắn mạnh một quả táo giòn*) | [`leave_it`] Leave it alone until it falls out (*Để yên chờ tự rụng*)

### 9. `school_bully_lunch` — Cafeteria Shakedown / Bị Bắt Nạt Ở Căng-Tin
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 7–12 | **Conditions:** None | **Stages:** 1
- **Prompt:** An older kid corners your classmate in the hallway and demands their lunch money. *(VI: Một học sinh lớp trên dồn bạn cùng lớp vào góc hành lang để trấn lột tiền ăn trưa.)*
- **Choices:** [`stand_up`] Step in and tell the bully to back off (*Đứng ra bênh vực bạn mình*) | [`teacher`] Sprint to alert the hall monitor teacher (*Chạy ngay đi báo thầy cô giám thị*) | [`walk_away`] Keep your head down and walk away (*Cúi đầu lặng lẽ bỏ đi*)

### 10. `school_science_fair` — Science Fair Finals / Chung Kết Hội Chợ Khoa Học
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 8–12 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your solar-powered water filter is ready for the regional school fair, but a rival team has flashy neon LEDs. *(VI: Mô hình lọc nước năng lượng mặt trời của bạn đã sẵn sàng dự thi, nhưng đội đối thủ lại có mô hình gắn đèn LED cực bắt mắt.)*
- **Choices:** [`demonstrate_data`] Present real water-clarity test data (*Thuyết trình bằng số liệu đo đạc thực tế*) | [`add_flash`] Stay up late adding glowing effects (*Thức khuya gắn thêm hiệu ứng ánh sáng*)

### 11. `school_spelling_bee` — Stage Fright at the Mic / Đứng Trước Micro Cuộc Thi Chữ
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 7–11 | **Conditions:** None | **Stages:** 1
- **Prompt:** In the final round of the school language contest, you draw an unexpectedly tricky word. *(VI: Ở vòng chung kết cuộc thi ngôn ngữ của trường, bạn bốc trúng một từ cực kỳ hóc búa.)*
- **Choices:** [`root_words`] Break down the word roots calmly (*Bình tĩnh phân tích gốc từ*) | [`guess_fast`] Blurted out your first instinct (*Đọc bừa ngay theo phản xạ đầu tiên*)

### 12. `school_coding_club` — After-School Coding Lab / Câu Lạc Bộ Lập Trình
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 9–13 | **Conditions:** None | **Stages:** 1
- **Prompt:** A teacher invites students to stay late and build a tiny browser game from scratch. *(VI: Thầy tin học rủ vài bạn ở lại sau giờ học để tự lập trình một trò chơi nhỏ.)*
- **Choices:** [`join_lab`] Join the lab and build a maze game (*Tham gia và tự tay viết game mê cung*) | [`soccer`] Head to the field for street soccer instead (*Ra sân đá bóng với tụi bạn*)

### 13. `school_found_wallet` — Wallet on the Bus Seat / Chiếc Ví Rơi Trên Xe Buýt
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 8–14 | **Conditions:** None | **Stages:** 1
- **Prompt:** On your ride home from school, you spot a leather wallet stuffed with cash tucked under the seat. *(VI: Trên chuyến xe buýt tan học, bạn nhặt được một chiếc ví da kẹp đầy tiền rơi dưới gầm ghế.)*
- **Choices:** [`return_owner`] Hand it to the driver and contact the owner (*Giao cho tài xế và liên hệ trả lại chủ nhân*) | [`pocket_cash`] Keep the cash and toss the wallet (*Lấy toàn bộ tiền rồi bỏ lại ví*)

### 14. `school_class_president` — Class Representative Vote / Bầu Cử Lớp Trưởng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 10–13 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your homeroom is electing a new class representative for the year. *(VI: Lớp bạn đang tổ chức bầu lớp trưởng mới cho cả năm học.)*
- **Choices:** [`run_campaign`] Give an honest, funny speech (*Phát biểu tranh cử chân thành và hài hước*) | [`skip_run`] Vote for a friend and enjoy free time (*Bầu cho đứa bạn thân rồi nghỉ cho khỏe*)

### 15. `school_summer_camp` — Midnight Campfire Story / Trại Hè Đêm Lửa Trại
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 9–13 | **Conditions:** None | **Stages:** 1
- **Prompt:** During summer camp in the pine hills, older counselors organize a night treasure hunt. *(VI: Trong chuyến trại hè trên đồi thông, các anh chị phụ trách tổ chức trò chơi tìm kho báu ban đêm.)*
- **Choices:** [`lead_team`] Grab the flashlight and lead your squad (*Cầm đèn pin dẫn đầu cả đội*) | [`stay_campfire`] Stay by the fire roasting sweet potatoes (*Ở lại bên bếp lửa nướng khoai lang*)

### 16. `school_glasses_check` — Blurry Chalkboard / Bảng Đen Bỗng Mờ Nhòe
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`) | **Ages:** 8–14 | **Conditions:** None | **Stages:** 1
- **Prompt:** You have been squinting from the back row for weeks trying to read math equations. *(VI: Mấy tuần nay ngồi bàn cuối bạn phải nheo mắt mới nhìn thấy chữ trên bảng.)*
- **Choices:** [`get_glasses`] Tell your parents and get stylish glasses (*Nói với bố mẹ đi đo mắt và cắt kính*) | [`squint_on`] Keep squinting and sit silently (*Cố nheo mắt chịu đựng không nói gì*)

### 17. `school_stray_dog` — The Limping Puppy / Chú Cún Con Bị Đau Chân
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`) | **Ages:** 7–12 | **Conditions:** None | **Stages:** 1
- **Prompt:** Outside the school gate, a friendly puppy is limping near a busy intersection. *(VI: Ngay cổng trường, một chú cún con thân thiện đang đi khập khiễng gần ngã tư đông xe.)*
- **Choices:** [`rescue_vet`] Carry it to safety and get a bandage (*Bế chú cún vào lề đường và băng bó giúp*) | [`alert_guard`] Call the school security guard to help (*Gọi chú bảo vệ trường ra hỗ trợ*)

### 18. `school_music_recital` — Annual Talent Show / Hội Diễn Văn Nghệ Trường
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 8–13 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your teacher asks if you want a solo spot in the spring talent show. *(VI: Cô giáo hỏi bạn có muốn đăng ký một tiết mục đơn ca hoặc biểu diễn trong hội diễn không.)*
- **Choices:** [`perform`] Rehearse hard and take the spotlight (*Tập luyện nghiêm túc và bước lên sân khấu*) | [`backstage`] Run the sound & lighting desk backstage (*Xung phong phụ trách âm thanh ánh sáng*)

### 19. `school_broken_window` — Shattered Classroom Glass / Cửa Kính Lớp Học Vỡ Tan
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 8–13 | **Conditions:** None | **Stages:** 1
- **Prompt:** An errant kick from your soccer ball shattered a classroom window during recess. No adults saw it. *(VI: Cú sút mạnh tay của bạn làm vỡ toang ô kính cửa sổ lớp học giờ ra chơi. Không thầy cô nào nhìn thấy.)*
- **Choices:** [`confess`] Admit it immediately to the principal (*Thẳng thắn lên nhận lỗi với ban giám hiệu*) | [`sneak`] Hide the ball and blend into the crowd (*Giấu bóng đi và lẩn vào đám đông*)

### 20. `school_comic_business` — Recess Sticker Hustle / Khởi Nghiệp Bán Sticker
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 10–14 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your hand-drawn stickers are suddenly the hottest collectible in class. *(VI: Những miếng dán tự vẽ của bạn bỗng trở thành món đồ sưu tầm hot nhất lớp.)*
- **Choices:** [`sell_packs`] Print packs and sell them at recess (*In thành bộ và bán vào giờ ra chơi*) | [`trade_free`] Trade them freely to make friends (*Tặng miễn phí để kết thân bạn bè*)

### 21. `teen_first_crush` — Rainy Afternoon Umbrella / Chiếc Ô Dưới Cơn Mưa Tan Trường
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`) | **Ages:** 13–17 | **Conditions:** None | **Stages:** 1
- **Prompt:** A sudden downpour traps your crush under the school awning without an umbrella. *(VI: Cơn mưa rào bất chợt khiến người bạn thầm thương bị kẹt ở cổng trường không có ô.)*
- **Choices:** [`share_umbrella`] Offer to share your umbrella and walk together (*Ngỏ lời che chung ô và đi bộ cùng nhau*) | [`give_umbrella`] Hand over your umbrella and sprint home (*Đưa luôn ô cho bạn ấy rồi đội mưa chạy về*)

### 22. `teen_viral_video` — Overnight Viral Clip / Clip Bỗng Dưng Lên Xu Hướng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`) | **Ages:** 13–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** A funny 15-second clip you filmed with your friends just crossed 400,000 views overnight! *(VI: Đoạn video hài hước dài 15 giây bạn quay cùng nhóm bạn bỗng đạt 400.000 lượt xem chỉ sau một đêm!)*
- **Choices:** [`monetize`] Post a follow-up series and accept brand sponsorships (*Quay thêm phần tiếp theo và nhận tài trợ*) | [`stay_lowkey`] Enjoy the laugh and turn off notifications (*Cười vui rồi tắt thông báo tập trung học*)

### 23. `teen_exam_cheat` — Leaked Exam Paper / Đề Thi Bị Lộ Trước Giờ G
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`) | **Ages:** 14–17 | **Conditions:** None | **Stages:** 1
- **Prompt:** Someone drops photos of tomorrow’s final math exam into the class group chat at midnight. *(VI: Nửa đêm có người tung ảnh chụp đề thi cuối kỳ môn Toán vào nhóm chat của lớp.)*
- **Choices:** [`delete_study`] Mute the chat and study your own notes (*Tắt thông báo nhóm và tự ôn bài của mình*) | [`memorize_leak`] Memorize every answer from the leaked photo (*Học thuộc lòng đáp án từ ảnh lộ đề*)

### 24. `teen_scooter_test` — First Road License Test / Ngày Thi Bằng Lái Đầu Tiên
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`teen`) | **Ages:** 16–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your hands sweat slightly at the starting line of the practical driving test. *(VI: Tay bạn hơi rịn mồ hôi tại vạch xuất phát của kỳ thi sát hạch lái xe thực hành.)*
- **Choices:** [`focus_steady`] Breathe deep and take the figure-eight slow (*Hít sâu và đi thật chậm, chắc tay lái*)

### 25. `teen_thrift_flip` — Vintage Jacket Find / Chiếc Áo Khoác Vintage Giá Hời
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 14–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** At a weekend flea market, you spot a rare limited-edition jacket priced at just {usd:15}. *(VI: Ở chợ đồ cũ cuối tuần, bạn phát hiện một chiếc áo khoác phiên bản giới hạn giá chỉ bằng bữa ăn sáng.)*
- **Choices:** [`resell`] Buy, wash, and resell it to collectors online (*Mua về giặt sạch rồi bán lại cho dân sưu tầm*) | [`wear_it`] Keep it and rock the new street style (*Giữ lại mặc nâng tầm phong cách*)

### 26. `teen_all_nighter` — 3 AM Energy Drink Trap / Cái Bẫy Thức Trắng 3 Giờ Sáng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`) | **Ages:** 15–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** A huge esports tournament finals and an important essay deadline collide on the same night. *(VI: Giải đấu game đỉnh cao và hạn nộp bài luận quan trọng rơi vào đúng cùng một đêm.)*
- **Choices:** [`sleep_first`] Finish the essay early and sleep 8 hours (*Làm xong bài luận sớm rồi đi ngủ đủ giấc*) | [`grind_all`] Chug caffeine and pull a full all-nighter (*Nốc cà phê thức trắng đêm chiến cả hai*)

### 27. `teen_gym_start` — Morning Track Invite / Lời Rủ Chạy Bộ Sáng Sớm
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`) | **Ages:** 14–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** A track athlete in your class invites you to train at 6 AM every morning this month. *(VI: Một bạn trong đội điền kinh rủ bạn dậy từ 6 giờ sáng tập chạy cùng suốt cả tháng.)*
- **Choices:** [`commit_run`] Set the alarm and commit for 30 days (*Đặt báo thức và kiên trì suốt 30 ngày*) | [`snooze`] Hit snooze and stay under the blanket (*Tắt báo thức ngủ nướng tiếp*)

### 28. `teen_parttime_offer` — Neighborhood Cafe Rush / Ca Làm Thêm Cuối Tuần Bận Rộn
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`) | **Ages:** 15–18 | **Conditions:** None | **Stages:** 1
- **Prompt:** A popular neighborhood cafe needs someone immediately to handle a sudden weekend tourist rush. *(VI: Quán cà phê đầu phố đang thiếu người gấp vì lượng khách cuối tuần tăng đột biến.)*
- **Choices:** [`step_in`] Put on an apron and hustle hard (*Đeo tạp dề vào phụ quán hết mình*) | [`pass`] Spend the weekend relaxing instead (*Từ chối để dành cuối tuần nghỉ ngơi*)

### 29. `teen_concert_tickets` — Sold-Out Stadium Tour / Vé Hòa Nhạc Cháy Hàng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`teen`) | **Ages:** 15–19 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your favorite artist announced one surprise show in town, but ticket scalpers want steep prices. *(VI: Thần tượng của bạn bất ngờ tổ chức một đêm diễn duy nhất trong thành phố, nhưng vé chợ đen đang bị thổi giá rất cao.)*
- **Choices:** [`buy_ticket`] Splurge on the ticket anyway (*Chịu chi mua vé đi quẩy hết mình*) | [`livestream`] Watch the official livestream with snacks (*Ở nhà xem livestream chính thức và ăn vặt*)

### 30. `adult_startup_equity` — Late-Night Startup Pitch / Lời Mời Gia Nhập Startup
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`) | **Ages:** 21–42 | **Conditions:** None | **Stages:** 1
- **Prompt:** Two college acquaintances offer you a founding seat at their new AI logistics startup—lower salary, high equity. *(VI: Hai người bạn cũ mời bạn làm đồng sáng lập một startup công nghệ mới—lương thấp hơn nhưng cổ phần hấp dẫn.)*
- **Choices:** [`take_equity`] Bet on yourself and buy in for {usd:4000} (*Đặt cược vào bản thân và góp vốn {usd:4000}*) | [`decline_safe`] Wish them luck and protect your savings (*Chúc họ may mắn và giữ an toàn tiền tiết kiệm*)

### 31. `adult_credit_stolen` — Stolen Presentation Credit / Đồng Nghiệp Cướp Công Báo Cáo
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`) | **Ages:** 20–55 | **Conditions:** Employed | **Stages:** 1
- **Prompt:** Right before the quarterly review, a teammate presents your two-week analysis with their name on the cover slide. *(VI: Ngay trước buổi họp quý, một đồng nghiệp trình bày bản phân tích hai tuần của bạn nhưng lại để tên họ trên trang bìa.)*
- **Choices:** [`show_proof`] Calmly walk through the live spreadsheet formulas (*Bình tĩnh mở file gốc giải thích chi tiết công thức*) | [`confront_loudly`] Call them out angrily across the table (*Lớn tiếng vạch mặt ngay giữa cuộc họp*)

### 32. `adult_coffee_ceo` — Espresso Collision in the Lobby / Va Phải Lãnh Đạo Ở Sảnh
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`) | **Ages:** 19–50 | **Conditions:** None | **Stages:** 1
- **Prompt:** Rushing through the revolving doors, you accidentally bump into a sharply dressed executive holding iced coffee. *(VI: Đang vội chạy qua cửa xoay, bạn vô tình đụng trúng một vị giám đốc làm đổ ly cà phê sữa đá.)*
- **Choices:** [`apologize_help`] Offer tissues, pay dry cleaning, and crack a warm joke (*Đưa khăn giấy, nhận trả tiền giặt ủi và cười xòa thân thiện*) | [`bolt`] Mutter sorry and dash into the elevator (*Lắp bắp xin lỗi rồi chui tọt vào thang máy*)

### 33. `adult_street_interview` — Street Mic Challenge / Phỏng Vấn Nhanh Trên Phố
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`) | **Ages:** 18–45 | **Conditions:** None | **Stages:** 1
- **Prompt:** A popular street interviewer thrusts a microphone toward you: "Give one piece of life advice or win {usd:500} trivia!" *(VI: Một YouTuber phỏng vấn dạo giơ micro hỏi bạn: "Chia sẻ một lời khuyên cuộc sống hoặc trả lời đố vui nhận {usd:500}!")*
- **Choices:** [`trivia`] Take the {usd:500} rapid-fire trivia (*Chọn thử thách đố nhanh {usd:500}*) | [`wisdom`] Share heartfelt wisdom about kindness (*Chia sẻ một lời khuyên chân thành về lòng tốt*)

### 34. `adult_crypto_cousin` — Cousin’s "Sure-Thing" Token / Kèo Coin "Chắc Thắng" Của Người Quen
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 20–55 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your cousin swears a brand-new dog-themed digital token will 10x before Friday. *(VI: Người anh họ thề rằng một đồng coin hình chú chó sắp tăng gấp 10 lần ngay thứ Sáu này.)*
- **Choices:** [`ape_in`] Put in {usd:2500} just in case (*Thử vận may vào {usd:2500}*) | [`pass_etf`] Politely decline and stick to fundamentals (*Khéo léo từ chối và giữ nguyên tắc đầu tư*)

### 35. `adult_mystery_briefcase` — Unattended Metal Briefcase / Chiếc Vali Nhôm Bỏ Quên
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 20–65 | **Conditions:** None | **Stages:** 1
- **Prompt:** Late at night near a quiet train platform, you notice an unlocked briefcase containing stacked bills. *(VI: Đêm muộn tại sân ga vắng người, bạn thấy một chiếc vali nhôm hé mở bên trong xếp đầy tiền mặt.)*
- **Choices:** [`police`] Call station security immediately (*Báo ngay cho bảo vệ nhà ga và công an*) | [`take_briefcase`] Grab the cash and vanish into an alley (*Ôm tiền chuồn lẹ vào ngõ tối*)

### 36. `adult_street_food_gamble` — 2 AM Street Cart Temptation / Xe Đồ Ăn Đêm Lúc 2 Giờ Sáng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`) | **Ages:** 18–70 | **Conditions:** None | **Stages:** 1
- **Prompt:** Walking home hungry at 2 AM, you smell sizzling skewers from a cart with questionable hygiene. *(VI: Đi bộ về nhà lúc 2 giờ sáng với cái bụng đói meo, bạn thấy mùi xiên nướng thơm lừng từ một xe đẩy khá sơ sài.)*
- **Choices:** [`eat_skewers`] Order three skewers with extra chili (*Gọi ngay ba xiên nướng thật cay*) | [`cook_home`] Wait ten minutes and scramble eggs at home (*Nhịn thêm mười phút về nhà tự chiên trứng*)

### 37. `adult_blind_date` — Rooftop Blind Date / Buổi Hẹn Giấu Mặt Trên Sân Thượng
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`) | **Ages:** 19–50 | **Conditions:** None | **Stages:** 1
- **Prompt:** A close friend insists on setting you up with someone charming at a cozy rooftop bistro. *(VI: Đứa bạn thân nhất quyết mai mối cho bạn một buổi hẹn tại quán bistro sân thượng ấm cúng.)*
- **Choices:** [`go_date`] Dress sharp and show up with an open mind (*Ăn mặc chỉn chu và đến hẹn với tâm thế cởi mở*) | [`cancel_date`] Cancel and enjoy a solo movie night (*Hủy kèo để ở nhà xem phim một mình*)

### 38. `adult_marathon_dare` — City Half-Marathon / Giải Chạy Bán Marathon Thành Phố
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`) | **Ages:** 19–55 | **Conditions:** None | **Stages:** 1
- **Prompt:** Coworkers signed up for a charity 21km race this Sunday and challenge you to join. *(VI: Đồng nghiệp rủ nhau đăng ký giải chạy thiện nguyện 21km vào Chủ nhật và thách bạn tham gia.)*
- **Choices:** [`run_race`] Lace up and run all 21 kilometers (*Xỏ giày vào chạy trọn 21 cây số*) | [`volunteer_water`] Volunteer at the hydration booth instead (*Xung phong đứng trạm tiếp nước cổ vũ*)

### 39. `adult_tax_refund` — Accounting Surprise / Bất Ngờ Từ Quyết Toán Thuế
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 21–65 | **Conditions:** None | **Stages:** 1
- **Prompt:** An official envelope from the revenue office lands in your mailbox. *(VI: Một phong thư chính thức từ cơ quan thuế vừa được gửi tới hòm thư nhà bạn.)*
- **Choices:** [`open_letter`] Open the envelope right away (*Mở thư ra xem ngay lập tức*)

### 40. `adult_whistleblower` — Shredded Safety Logs / Hồ Sơ An Toàn Bị Tiêu Hủy
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 22–58 | **Conditions:** Employed | **Stages:** 1
- **Prompt:** Late at the office, you discover a senior manager quietly falsifying product safety inspection logs. *(VI: Ở lại văn phòng muộn, bạn vô tình phát hiện một quản lý cấp cao đang lén sửa số liệu kiểm định an toàn.)*
- **Choices:** [`report_ethics`] Report the anomaly to regulators (*Báo cáo sự việc lên thanh tra độc lập*) | [`look_away`] Pretend you saw nothing and go home (*Làm ngơ như chưa thấy gì và đi về*)

### 41. `adult_lottery_scratch` — Corner Store Scratch-Off / Tờ Vé Số Cào Cuối Quầy
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 18–85 | **Conditions:** None | **Stages:** 1
- **Prompt:** While paying for groceries, the cashier notes there is one last {usd:10} golden scratch ticket left. *(VI: Lúc tính tiền siêu thị, thu ngân chỉ vào tờ vé số cào {usd:10} cuối cùng còn lại trên quầy.)*
- **Choices:** [`scratch_it`] Buy it and scratch right there (*Mua luôn và cào thử tại chỗ*) | [`skip_ticket`] Keep your {usd:10} in your pocket (*Giữ lại {usd:10} trong ví cho chắc*)

### 42. `adult_antique_vase` — Garage Sale Porcelain / Chiếc Bình Gốm Trong Kho Cũ
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`) | **Ages:** 24–75 | **Conditions:** None | **Stages:** 1
- **Prompt:** You spot a dusty hand-painted porcelain vase marked {usd:35} at a neighborhood estate sale. *(VI: Bạn bắt gặp một chiếc bình gốm vẽ tay bám bụi được rao bán chỉ {usd:35} tại phiên thanh lý đồ cũ.)*
- **Choices:** [`appraise`] Buy it and take it to an antique appraiser (*Mua ngay rồi mang đi thẩm định cổ vật*) | [`leave_vase`] Walk past without buying clutter (*Đi qua để tránh tha thêm đồ chật nhà*)

### 43. `adult_toxic_boss` — 9 PM Weekend Email / Email Giao Việc Lúc 9 Giờ Tối Thứ Bảy
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`) | **Ages:** 21–58 | **Conditions:** Employed | **Stages:** 1
- **Prompt:** Your manager sends a non-urgent slide deck request at 9 PM on Saturday demanding edits by Sunday sunrise. *(VI: Sếp gửi email yêu cầu sửa một bộ slide không gấp vào lúc 9 giờ tối thứ Bảy, đòi sáng Chủ nhật phải có.)*
- **Choices:** [`boundary`] Set a polite boundary for Monday morning (*Khéo léo hẹn xử lý vào đầu giờ sáng thứ Hai*) | [`do_now`] Cancel plans and finish it tonight (*Hủy hẹn cuối tuần để làm cho xong ngay tối nay*)

### 44. `adult_lost_dog_reward` — Missing Shiba Poster / Tờ Rơi Tìm Chó Lạc
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 18–75 | **Conditions:** None | **Stages:** 1
- **Prompt:** You recognize a chubby Shiba Inu sniffing around a bakery from a "{usd:1000} Reward" poster down the block. *(VI: Bạn nhận ra chú chó Shiba mũm mĩm đang ngửi mùi bánh mì chính là chú chó trên tờ rơi "Hậu tạ {usd:1000}".)*
- **Choices:** [`reunite`] Keep the pup safe with water and call the owner (*Cho cún uống nước và gọi ngay cho chủ nhân*)

### 45. `adult_roommate_rent` — Late Rent Excuse / Bạn Cùng Phòng Khất Tiền Nhà
- **Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`) | **Ages:** 19–34 | **Conditions:** None | **Stages:** 1
- **Prompt:** Your roommate asks to spot their half of the rent this month while they wait on a delayed paycheck. *(VI: Bạn cùng phòng hỏi mượn tạm nửa tiền nhà tháng này vì công ty họ đang chậm lương.)*
- **Choices:** [`help_out`] Cover their half ({usd:550}) for two weeks (*Ứng trước giúp họ {usd:550} trong hai tuần*) | [`decline_rent`] Explain you cannot afford to cover it (*Thẳng thắn từ chối vì tài chính của bạn cũng eo hẹp*)

