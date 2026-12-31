'use strict';
const repo='https://github.com/ezn24/DroidCar';
const imageBase='https://raw.githubusercontent.com/ezn24/DroidCar/main/docs/screenshots/';
const words={
inAppUpdates:["App 內可手動檢查 GitHub 更新、查看版本資訊，也可在診斷設定停用自動檢查。下載檔案會在開啟系統安裝程式前驗證 SHA-256。","App 内可手动检查 GitHub 更新、查看版本信息，也可在诊断设置关闭自动检查。下载文件会在打开系统安装程序前验证 SHA-256。","Check GitHub updates and release notes in the app, or turn off automatic checks in Diagnostics. Downloads are SHA-256 verified before the system installer opens."],
sessionImprovements:["地圖與媒體畫面會跟隨車機連線的影格率，重連時會嘗試恢復先前的地圖。診斷可複製完整工作階段日誌。","地图与媒体画面会跟随车机连接的帧率，重连时会尝试恢复先前的地图。诊断可复制完整会话日志。","Maps and media follow the session frame rate. DroidCar attempts to restore the previous map after reconnecting. Diagnostics can copy the complete session log."],
dockStyle:["Dock 樣式","Dock 样式","Dock style"],
dockStandard:["一般 Dock","普通 Dock","Standard Dock"],
dockFloating:["浮動 Dock","浮动 Dock","Floating Dock"],
branchFeaturesTitle:["顯示、通知與音訊","显示、通知与音频","Display, notifications and audio"],
branchDisplay:["曲面與斜邊螢幕可分別設定四側安全區；車機預覽會顯示調整結果，按套用後才生效。側邊 Dock 可移至右側，Dock 背景延伸至邊緣，控制項留在可見區域。","曲面与斜边屏幕可分别设置四侧安全区；车机预览会显示调整结果，点击应用后才生效。侧边 Dock 可移至右侧，Dock 背景延伸至边缘，控件留在可见区域。","Set the safe area independently on all four sides of curved or slanted displays. Preview changes on the car and apply them explicitly. The side Dock can move right; its background reaches the edge while controls stay visible."],
branchDashboard:["儀表板地圖與媒體可選自動比例，或固定 60:40 至 80:20（地圖在前）；設定即時套用並按車保存。","仪表板地图与媒体可选自动比例，或固定 60:40 至 80:20（地图在前）；设置即时应用并按车辆保存。","Choose Auto or a fixed 60:40 to 80:20 map-to-media ratio. Changes apply immediately and are saved per car."],
branchAppSize:["每車 App 尺寸設定也套用至超取樣顯示，結束聊天模式後仍會保留。","每车 App 尺寸设置也适用于超采样显示，结束聊天模式后仍会保留。","Per-car app sizing also applies to supersampled displays and is retained after chat mode ends."],
branchPrivacy:["車機通知可顯示完整內容、只顯示 App，或關閉通知。手機鎖定時會隱藏橫幅內文。","车机通知可显示完整内容、仅显示 App，或关闭通知。手机锁定时会隐藏横幅正文。","Show full notifications, show the app only, or turn banners off. Banner text is hidden while the phone is locked."],
branchAudio:["可分別設定通話與語音輸入時的音樂行為。支援的手機也可選擇語音助理的邊緣光效或原生視窗。","可分别设置通话与语音输入时的音乐行为。受支持的手机也可选择语音助手的边缘光效或原生窗口。","Set how music behaves during calls and voice input. Voice assistant display options include an edge glow and, on supported phones, the native assistant window."],
developmentTitle:["CarPlay 實車測試","CarPlay 实车测试","CarPlay real-car testing"],
bikeTest:["CFMOTO 1000MT-X（機車）：可使用，包括車把按鍵。","CFMOTO 1000MT-X（摩托车）：可使用，包括车把按键。","CFMOTO 1000MT-X (motorcycle): works, including the handlebar buttons."],
testedCarsTitle:["已有實車確認","已有实车确认","Confirmed in a car"],
carBmwF20:["BMW 118i F20（iDrive 6）：畫面、觸控、App 與車輛重新啟動後重連正常；需從車機選單配對。","BMW 118i F20（iDrive 6）：画面、触控、App 与车辆重启后重连正常；需从车机菜单配对。","BMW 118i F20 (iDrive 6): picture, touch, apps and reconnecting after the car restarts. Pair from the car's own menu."],
carBmwMgu:["BMW（MGU-35-P 車機）：畫面、觸控、旋鈕與聲音在較長路程中正常；從倒車影像返回的修改待實車測試。","BMW（MGU-35-P 车机）：画面、触控、旋钮与声音在较长路程中正常；从倒车影像返回的修改待实车测试。","BMW (MGU-35-P head unit): picture, touch, knob and sound on longer drives. The change for returning from the reversing camera awaits a test."],
carTiguan:["VW Tiguan L（VW3260）：在 1.5 小時高速公路行程中穩定運作。","VW Tiguan L（VW3260）：在 1.5 小时高速公路行程中稳定运行。","VW Tiguan L (VW3260): stable on a 1.5-hour motorway drive."],
carVw3263:["Volkswagen（VW3263 車機）：可使用，上車後會自動重連；來電導致車機重啟的修正待車主確認。","Volkswagen（VW3263 车机）：可使用，上车后会自动重连；来电导致车机重启的修正待车主确认。","Volkswagen (VW3263 head unit): works and reconnects when you get in. The fix for incoming calls restarting the unit awaits confirmation."],
carJetour:["捷途 T-1：可使用；返回車輛原生畫面的按鈕待測試。","捷途 T-1：可使用；返回车辆原生画面的按钮待测试。","Jetour T-1: works. The button back to the car's own screen awaits a test."],
carHonda:["Honda Gathers VXU-227SWi（透過 Carlinkit 5.0 2air 轉接盒）：可使用，包括從原廠導航返回。","Honda Gathers VXU-227SWi（通过 Carlinkit 5.0 2air 转接盒）：可使用，包括从原厂导航返回。","Honda Gathers VXU-227SWi (through a Carlinkit 5.0 2air adapter): works, including the way back from the factory navigation."],
pendingCarsTitle:["部分確認或待測試","部分确认或待测试","Partly confirmed or awaiting a test"],
carBmwG01:["BMW G01（EntryEVO）：車主確認媒體聲音正常；電話通話待測試。","BMW G01（EntryEVO）：车主确认媒体声音正常；电话通话待测试。","BMW G01 (EntryEVO): media sound confirmed by its owner; phone calls await a test."],
carCt5:["Cadillac CT5（2025）：畫面與觸控可用；聲音及左側空白的修改待實車測試。","Cadillac CT5（2025）：画面与触控可用；声音及左侧空白的修改待实车测试。","Cadillac CT5 (2025): picture and touch work. Changes for sound and the empty left edge await a test."],
carLavida:["VW Lavida NF（VW4211）：可連線，但畫面曾保持全黑；修改待測試。","VW Lavida NF（VW4211）：可连接，但画面曾保持全黑；修改待测试。","VW Lavida NF (VW4211): connects, but the screen stayed black. A change awaits a test."],
developmentText:["以下為個別車型在 2026 年 12 月前後的測試結果，不代表同品牌或所有車機均相同。","以下为个别车型在 2026 年 12 月前后的测试结果，不代表同品牌或所有车机均相同。","Results from individual vehicles around December 2026. They do not apply to every car of the same brand or every head unit."],
settingsPreview:["Dock、桌布與顯示設定可預覽選定車機的版面。","Dock、壁纸和显示设置可预览所选车机的布局。","Preview the selected head unit's layout in Dock, Wallpaper and Display settings."],
diagnosticsReport:["可從診斷頁開啟 GitHub 問題表單並複製日誌；日誌太長時會改為匯出檔案供附加。複製、匯出或回報日誌時，藍牙位址與名稱及 Wi-Fi 名稱預設會隱藏；車機熱點密碼、位置、車身號碼、序號與歌名不再寫入日誌。舊版日誌可能含有熱點密碼，請勿公開張貼；包含隱私資訊的完整日誌也不應公開。","可从诊断页打开 GitHub 问题表单并复制日志；日志太长时会改为导出文件供附加。复制、导出或反馈日志时，蓝牙地址与名称及 Wi-Fi 名称默认会隐藏；车机热点密码、位置、车架号、序列号与歌名不再写入日志。旧版日志可能含有热点密码，请勿公开张贴；包含隐私信息的完整日志也不应公开。","Open a GitHub issue from Diagnostics and copy the log; a log that is too long is exported as a file to attach. Copied, exported and reported logs hide Bluetooth addresses and names and Wi-Fi names by default. The car hotspot's password, positions, vehicle and serial numbers and song titles are no longer logged. Logs from older versions can hold the hotspot password, so do not post them in public, nor a full log with private details."],
connectedCars:["每部車機分別保留顯示與連線設定；Dock 尺寸及儀表板版面可即時調整，無須重新連線。藍牙自動連線會沿用該車上次使用的協定。","每部车机分别保留显示与连接设置；Dock 尺寸及仪表板布局可实时调整，无需重新连接。蓝牙自动连接会沿用该车上次使用的协议。","Each head unit keeps its own display and connection settings. Adjust the dock and dashboard live; Bluetooth auto-connect uses the last protocol for that car."],
lockScreen:["手機鎖屏時繼續投放，假鎖屏可雙擊喚醒（尚未實車驗證）。","手机锁屏时继续投放，假锁屏可双击唤醒（尚未实车验证）。","Keep streaming while locked; double-tap to wake the fake lock screen (real-car verification pending)."],
mapAmapCaption:["高德地圖車機版","高德地图车机版","Amap Auto"],
mapWazeCaption:["Waze · 車機介面","Waze · 车机界面","Waze · car interface"],
mapGoogleCaption:["Google 地圖 · 車機介面","Google 地图 · 车机界面","Google Maps · car interface"],
mapsAmap:["高德地圖","高德地图","Amap Auto"],
mapsWaze:["Waze","Waze","Waze"],
mapsGoogle:["Google 地圖","Google 地图","Google Maps"],
mapsNote:["Google 地圖與 Waze 需使用相容版本，並非原版商店 App 直接支援。","Google 地图与 Waze 需使用兼容版本，并非原版商店 App 直接支持。","Google Maps and Waze require compatible versions; stock store apps do not directly support this interface."],
mapsText:["支援相容版 Google 地圖與 Waze 車機介面，以及高德地圖車機版。地圖可依車機與 App 即時調整尺寸，並隨車燈訊號或日出日落切換日夜模式。一般地圖 App 仍可使用手機版畫面。","支持兼容版 Google 地图与 Waze 车机界面，以及高德地图车机版。地图可按车机与 App 实时调整大小，并随车灯信号或日出日落切换日夜模式。普通地图 App 仍可使用手机版界面。","Compatible Google Maps and Waze car interfaces and Amap Auto are supported. Map size can be adjusted live per car and app; car map screens follow headlight signals or sunrise and sunset. Other apps can use their phone interface."],
mapsTitle:["熟悉的地圖，車機專用介面。","熟悉的地图，车机专用界面。","Your maps, designed for the car."],
headunit:["相容車機","兼容车机","Compatible head unit"],
roadmap:["查看完整路線圖與測試狀況","查看完整路线图与测试状况","View the roadmap and testing status"],
aaDesc:["無線 Android Auto 已在 Toyota RAV4（DENSO TEN T2）實車驗證畫面、觸控、媒體音訊、Waze 與日夜訊號；USB 尚未實車測試，整體仍屬實驗性。","无线 Android Auto 已在 Toyota RAV4（DENSO TEN T2）实车验证画面、触控、媒体音频、Waze 与昼夜信号；USB 尚未实车测试，整体仍属实验性。","Wireless Android Auto has been verified on a Toyota RAV4 (DENSO TEN T2) for display, touch, media audio, Waze and day/night signals. USB remains untested in a real car; support is still experimental."],
carlinkDesc:["已移植，尚未實車測試；目前沒有可用的無線測試台。","已移植，尚未实车测试；目前没有可用的无线测试台。","Ported; real-car testing pending. No wireless test bench currently available."],
carlifeDesc:["無線連線已完成，尚未實車測試。","无线连接已完成，尚未实车测试。","Wireless connection implemented; real-car testing pending."],
carplayDesc:["無線 CarPlay 支援相容車機和轉接盒。新版改善部分車機由車端發起的連線與重連；受測 RAV4 的 CarPlay 尚未成功連線。","无线 CarPlay 支持兼容车机和转接盒。新版改善部分车机由车端发起的连接与重连；受测 RAV4 的 CarPlay 尚未成功连接。","Wireless CarPlay supports compatible head units and adapters. Recent changes improve car-initiated connections and reconnections on some units. CarPlay has not yet connected successfully on the tested RAV4."],
experimental:["實驗性","实验性","Experimental"],
available:["已支援","已支持","Available"],
protocolText:["可在啟動連線時選擇車機協定，所有協定共用同一套車機桌面。","可在启动连接时选择车机协议，所有协议共用同一套车机桌面。","Choose the protocol when starting a connection. All protocols share the same car launcher."],
protocolTitle:["不只 CarPlay。","不只 CarPlay。","Beyond CarPlay."],
newFeatures:["更多車機整合功能。","更多车机集成功能。","More head-unit integrations."],
tested:["一般電話的車機音訊已有捷途 T-1 實車回報，旋鈕操控已在一輛配備 MGU-35-P 車機的 BMW 上確認。其他車型的通話與旋鈕、第三方 App 通話及儀表副螢幕仍待進一步驗證。","普通电话的车机音频已有捷途 T-1 实车反馈，旋钮操作已在一辆配备 MGU-35-P 车机的 BMW 上确认。其他车型的通话与旋钮、第三方 App 通话及仪表副屏仍待进一步验证。","Phone call audio through the car speakers was reported on a Jetour T-1, and knob control is confirmed on a BMW with the MGU-35-P head unit. Calls and knobs on other vehicles, third-party calling apps and secondary instrument displays still need further verification."],
releaseHighlightsTitle:["連線穩定性與通話","连接稳定性与通话","Connection stability and calls"],releaseVideo:["四種協定都會在連線壅塞時降低視訊位元率，恢復後再提高；若連線持續緩慢或手機過熱，會再降低影格率。編碼器停止輸出畫面時會要求關鍵影格。Android Auto、CarLife 與 CarLink 的音訊依自身節奏傳送。","四种协议都会在连接拥塞时降低视频码率，恢复后再提高；若连接持续缓慢或手机过热，会再降低帧率。编码器停止输出画面时会请求关键帧。Android Auto、CarLife 与 CarLink 的音频按自身节奏发送。","All four protocols lower video bitrate under congestion and raise it again after recovery. If the link stays slow or the phone gets too hot, the frame rate is lowered too. A key frame is requested if the encoder stops producing pictures. Android Auto, CarLife and CarLink send audio at its own pace."],releaseShizuku:["連線前會檢查 Shizuku 服務；偵測到顯示權限異常時會嘗試重新啟動一次，失敗原因寫入診斷日誌。","连接前会检查 Shizuku 服务；检测到显示权限异常时会尝试重新启动一次，失败原因写入诊断日志。","DroidCar checks Shizuku before connecting and attempts one restart if display permission is broken. Failures are recorded in the diagnostic log."],releaseMap:["重連後若地圖無法移至新車機畫面，會重新開啟地圖；正在進行的導航路線可能需要重新開始。","重连后如果地图无法移至新的车机画面，会重新打开地图；正在进行的导航路线可能需要重新开始。","If a map cannot move to the new car display after reconnecting, it is reopened. An active route may need to be started again."],releaseCalls:["一般電話可透過車機喇叭與麥克風通話，但需要 Android 14+ 且手機允許存取通話音訊；不符合條件時通話仍留在手機。車機播放通話時，手機聽筒會靜音或降至最低音量（已在 Galaxy S24 Ultra 確認）。","普通电话可通过车机扬声器与麦克风通话，但需要 Android 14+ 且手机允许访问通话音频；不符合条件时通话仍留在手机。车机播放通话时，手机听筒会静音或降至最低音量（已在 Galaxy S24 Ultra 确认）。","Regular phone calls can use the car speakers and microphone on Android 14+ when the phone grants call-audio access; otherwise the call stays on the phone. While the car plays the call, the phone's earpiece is muted or turned down to its lowest volume (confirmed on a Galaxy S24 Ultra)."],
mainBranchTitle:["近期正式版的改進","近期正式版的改进","Recent improvements in the stable release"],
mainBranchShizuku:["若 Shizuku 服務在短時間內反覆停止，App 會提示檢查電池限制與自動啟動設定；連線前也會重新檢查藍牙權限，並嘗試恢復無回應的觸控服務。","若 Shizuku 服务在短时间内反复停止，App 会提示检查电池限制与自动启动设置；连接前也会重新检查蓝牙权限，并尝试恢复无响应的触控服务。","If Shizuku repeatedly stops, the app prompts users to review its battery restrictions and auto-start settings. Bluetooth permission is checked before connecting, and an unresponsive touch service is given a recovery attempt."],
mainBranchDisplay:["車機畫面會定期回報使用者活動，避免閒置一段時間後變黑。Cadillac CT5 的安全顯示區只保留右側曲面邊界。","车机画面会定期回报用户活动，避免闲置一段时间后变黑。Cadillac CT5 的安全显示区域只保留右侧曲面边界。","The car display periodically reports user activity so it does not go black after a while without touches. The Cadillac CT5 safe area now keeps only its right-side curved-edge inset."],
mainBranchReconnect:["手機因車機 Wi-Fi 沒有網路而自行斷開時，若車機仍在附近，DroidCar 會自動重新連線（10 分鐘內最多 3 次）。未指定車機時，也會自動連接曾成功連線的車機。","手机因车机 Wi-Fi 没有网络而自行断开时，若车机仍在附近，DroidCar 会自动重新连接（10 分钟内最多 3 次）。未指定车机时，也会自动连接曾成功连接的车机。","If the phone drops the car's Wi-Fi because it has no internet and the car is still there, DroidCar reconnects, up to 3 times in 10 minutes. With no car chosen, it also connects to any car that has worked before."],
mainBranchVolkswagen:["Volkswagen 剛啟動時若拒絕手機連線，DroidCar 會持續重試曾成功連線的車輛，結束時也會先通知車機再離開 Wi-Fi（尚未實車確認）。","Volkswagen 刚启动时若拒绝手机连接，DroidCar 会持续重试曾成功连接的车辆，结束时也会先通知车机再离开 Wi-Fi（尚未实车确认）。","If a Volkswagen that worked before refuses the phone right after starting, DroidCar keeps retrying. It also tells the car before leaving its Wi-Fi (not yet confirmed on a car)."],
mainBranchPhoneAudio:["實驗性「手機保留自己的聲音」適用於 Samsung 手機：只有在車機上打開的 App 和預設音樂 App 在車上播放。預設關閉。","实验性“手机保留自己的声音”适用于 Samsung 手机：只有在车机上打开的 App 和默认音乐 App 在车上播放。默认关闭。","Experimental, Samsung phones: “Phone keeps its own sound” plays only apps opened on the car and the default music app in the car. Off by default."],
mainBranchSounds:["來電鈴聲只在車上播放，不再與手機同時響起；也可選擇在車上播放通知音（預設關閉）。","来电铃声只在车上播放，不再与手机同时响起；也可选择在车上播放通知音（默认关闭）。","Ringtones play only in the car instead of on the phone and car together. Notification sounds in the car are optional and off by default."],
mainBranchJetour:["捷途 T-1 切回車輛原生畫面時會暫停 CarPlay 影像，返回後再恢復；方向盤語音鍵保留給車輛自帶的語音助理（尚未實車確認）。","捷途 T-1 切回车辆原生画面时会暂停 CarPlay 视频，返回后再恢复；方向盘语音键保留给车辆自带的语音助手（尚未实车确认）。","On the Jetour T-1, CarPlay video pauses while the car's own screen is shown and resumes afterwards. The steering-wheel voice key is left to the car's own assistant (not yet confirmed on the car)."],
devVolkswagen:["修正 Volkswagen 來電問題：先前的正式版曾在一輛 VW 上因來電鈴聲使車機重新啟動。鈴聲改為混入媒體音訊播放；Volkswagen 與 Audi 車機暫時不使用獨立導航音訊通道（修正尚未實車確認）。","修正 Volkswagen 来电问题：先前的正式版曾在一辆 VW 上因来电铃声导致车机重启。铃声改为混入媒体音频播放；Volkswagen 与 Audi 车机暂时不使用独立导航音频通道（修正尚未实车确认）。","Volkswagen incoming calls: with the previous stable release, a ringtone made one VW head unit reboot. Ringtones now play inside the media sound, and Volkswagen and Audi units get no separate navigation channel for now (fix not yet confirmed on a car)."],
shellTitle:["Shizuku 或無線偵錯","Shizuku 或无线调试","Shizuku or wireless debugging"],
wirelessDebugNote:["使用無線偵錯時，請同時保持「USB 偵錯」開啟；手機重新開機後，需連上一次 Wi-Fi 才能重新啟動服務。配對、服務恢復與 CarPlay 模擬連線已在 Galaxy S24 Ultra 確認；手機重新開機後的恢復與實車連線尚未測試。Shizuku 仍為預設方式。","使用无线调试时，请同时保持“USB 调试”打开；手机重启后，需连接一次 Wi-Fi 才能重新启动服务。配对、服务恢复与 CarPlay 模拟连接已在 Galaxy S24 Ultra 确认；手机重启后的恢复与实车连接尚未测试。Shizuku 仍为默认方式。","With wireless debugging, leave USB debugging on as well. After a phone restart, the service needs Wi-Fi once to start again. Pairing, service recovery and a session on a CarPlay test receiver were checked on a Galaxy S24 Ultra; recovery after a phone restart and use in a real car are untested. Shizuku remains the default."],
devCarButtons:["車機自帶的地圖、媒體與電話按鈕現在會開啟對應的 App；媒體按鈕會優先開啟正在播放的 App。地圖與媒體按鈕只在 CarPlay 測試接收端確認。","车机自带的地图、媒体与电话按钮现在会打开对应的 App；媒体按钮会优先打开正在播放的 App。地图与媒体按钮仅在 CarPlay 测试接收端确认。","The car's own Maps, Media and Phone buttons now open the matching app; Media prefers the app that is playing. Maps and Media were checked on a CarPlay test receiver only."],
devBmwAudio:["BMW 切換至車輛收音機時會暫停手機音樂，按播放後取回聲音。iDrive 6 另修正使用麥克風時可能斷線，以及按一次播放鍵卻立即停止的問題（均尚未實車確認）。","BMW 切换至车辆收音机时会暂停手机音乐，按播放后取回声音。iDrive 6 另修正使用麦克风时可能断线，以及按一次播放键却立即停止的问题（均尚未实车确认）。","When a BMW switches to its radio, phone music pauses, and pressing play takes the sound back. For iDrive 6, there are also fixes for sessions that could drop when the microphone is used and for one play press starting and stopping music at once (none confirmed in a car yet)."],
devProtocols:["實驗性協定：支援 CarLife 2.0 登入驗證，以及只能以 App 全螢幕模式投放的 CarLink 車機；Android Auto 車機停止回報影格時，畫面不再永久停住。均尚未實車確認。","实验性协议：支持 CarLife 2.0 登录验证，以及只能以 App 全屏模式投放的 CarLink 车机；Android Auto 车机停止确认帧时，画面不再永久停住。均尚未实车确认。","Experimental protocols: support for the CarLife 2.0 sign-in check and for CarLink cars that only project in app fullscreen mode. The Android Auto picture no longer freezes for good when the car stops confirming frames. None confirmed in a car yet."],
devAssistantVolume:["調低導航音量時，語音助理的回覆不再跟著變小（已在 CarPlay 測試接收端確認）。","调低导航音量时，语音助手的回复不再跟着变小（已在 CarPlay 测试接收端确认）。","Turning navigation down no longer lowers the voice assistant's replies (checked on a CarPlay test receiver)."],
devScreenReturn:["從倒車影像或車輛原生畫面返回時，會立即重新傳送完整畫面，並一律回應車機的 CarPlay 按鈕；車機同時以多個原因借用畫面時，會等全部結束才返回。從原廠導航返回已在一部使用轉接盒的 Honda 車機確認；倒車影像尚待實車測試。","从倒车影像或车辆原生画面返回时，会立即重新发送完整画面，并始终响应车机的 CarPlay 按钮；车机同时因多个原因借用画面时，会等全部结束才返回。从原厂导航返回已在一部使用转接盒的 Honda 车机确认；倒车影像尚待实车测试。","After the reversing camera or the car's own screen, a complete picture is sent at once, and the car's CarPlay button is always answered. If the car borrows the screen for several reasons at once, DroidCar waits for all of them to end. Returning from the factory navigation is confirmed on a Honda unit with an adapter; the reversing camera still awaits a test."],
devVolume:["連線並播放聲音後，手機送往車機的音量會在數秒內升至最大，改由車機控制音量。首次連線前請先調低車機音量（尚未實車確認）。","连接并播放声音后，手机送往车机的音量会在数秒内升至最大，改由车机控制音量。首次连接前请先调低车机音量（尚未实车确认）。","Once sound plays after connecting, the phone's output to the car rises to full within a few seconds so the car sets the volume. Turn the car down before the first connection (not yet confirmed in a car)."],
devNavigation:["高德地圖語音會改走車機的導航音訊通道（如有提供）；BMW MGU-35-P 也新增導航通道支援。兩者均尚未實車確認。","高德地图语音会改走车机的导航音频通道（如有提供）；BMW MGU-35-P 也新增导航通道支持。两者均尚未实车确认。","Amap's voice now uses the car's navigation channel where one is available, and navigation channel support is added for the BMW MGU-35-P. Neither is confirmed in a car yet."],
devLogs:["日誌過大時會保留較新的一半，不再整份刪除；音樂與通話資訊只在車機顯示投放畫面時記錄。","日志过大时会保留较新的一半，不再整份删除；音乐与通话信息只在车机显示投放画面时记录。","A full log keeps its newest half instead of being deleted, and music and call details are logged only while a car shows the projection."],
releaseUnavailable:["暫時無法取得發佈資訊，請至 GitHub 查看最新版本。","暂时无法获取发布信息，请至 GitHub 查看最新版本。","Release information is unavailable. View the latest release on GitHub."],
callsTitle:["車機通話","車机通话","Calls on the head unit"],
callsText:["電話及 WhatsApp、Telegram、微信通話可在儀表板顯示通話卡片；一般電話透過車機喇叭與麥克風通話，需 Android 14+ 且手機允許存取通話音訊，否則通話留在手機。","电话及 WhatsApp、Telegram、微信通话可在仪表板显示通话卡片；普通电话通过车机扬声器与麦克风通话，需 Android 14+ 且手机允许访问通话音频，否则通话留在手机。","Phone, WhatsApp, Telegram and WeChat calls can show dashboard call cards. Regular phone calls use the car speakers and microphone only on Android 14+ devices that grant call-audio access; otherwise the call stays on the phone."],
clusterTitle:["儀表與 HUD","仪表与 HUD","Instrument cluster & HUD"],
clusterText:["向相容儀表傳送轉向導航、車道指示與播放資訊；支援獨立的儀表副螢幕。","向兼容仪表传送转向导航、车道指示与播放信息；支持独立的仪表副屏幕。","Send turn guidance, lane information and media details to compatible clusters; support a separate cluster screen."],
controlsTitle:["旋鈕與多指觸控","旋钮与多指触控","Physical controls & multi-touch"],
controlsText:["支援車機旋鈕、搖桿與實體按鍵操作，相容車機可使用雙指縮放。","支持车机旋钮、摇杆与实体按键操作，兼容车机可使用双指缩放。","Use knobs, joysticks and physical buttons; pinch to zoom on compatible multi-touch head units."],

navExperience:['體驗','体验','Experience'],navSetup:['安裝','安装','Setup'],navDownload:['下載','下载','Download'],
system:['跟隨系統','跟随系统','System'],light:['淺色','浅色','Light'],dark:['深色','深色','Dark'],
tagline:["讓 Android 手機像 iPhone 一樣連上車機。","让 Android 手机像 iPhone 一样连上车机。","Connect your Android phone to your car like an iPhone."],
intro:["透過無線 CarPlay 直接連接相容車機，無須轉接盒、改裝車機或 Root，只需要 Shizuku 或手機的無線偵錯。CarLife、ICCOA CarLink 與 Android Auto 為實驗性支援。","通过无线 CarPlay 直接连接兼容车机，无需转接盒、改装车机或 Root，只需要 Shizuku 或手机的无线调试。CarLife、ICCOA CarLink 与 Android Auto 为实验性支持。","Connect directly to a compatible wireless CarPlay head unit with no adapter, car modifications or root; only Shizuku or the phone's wireless debugging is required. CarLife, ICCOA CarLink and Android Auto are experimental."],
download:['下載最新版','下载最新版','Download latest'],source:['查看原始碼','查看源代码','View source'],actual:['實際車機介面','实际车机界面','Actual head-unit interface'],
experienceTitle:['為車載介面','为车载界面','Designed for '],experienceTitleEm:['而設計。','而设计。','your dashboard.'],
dashboardTitle:['地圖與音樂，並排呈現。','地图与音乐，并排呈现。','Maps and music, side by side.'],
dashboardText:["可直接拖曳、縮放地圖，並從主畫面切換至應用程式頁面。Dock 的媒體卡可顯示播放資訊及調整媒體與導航音量，也可設定預設音樂 App。","可直接拖动、缩放地图，并从主界面切换至应用页面。Dock 的媒体卡可显示播放信息并调节媒体与导航音量，也可设置默认音乐 App。","Pan and zoom the map, then swipe to your apps. The Dock’s media card shows what’s playing and lets you adjust media and navigation volume. You can also choose a default music app."],
layoutTitle:['適應不同車機尺寸。','适应不同车机尺寸。','Adapt to your display.'],
layoutText:["寬螢幕使用左右分割，較窄螢幕預設將 Dock 移到底部。可依車機調整畫面邊緣與 App 顯示大小，也可選用浮動 Dock。選擇尺寸與樣式查看官方截圖。","宽屏使用左右分割，较窄屏幕默认将 Dock 移到底部。可按车机调整画面边缘和 App 显示大小，也可选用浮动 Dock。选择尺寸和样式查看官方截图。","Wide screens use a split view; narrower screens default to a bottom Dock. Adjust display margins and app scaling per car, or enable the floating Dock. Choose a size and style to view the official screenshots."],
phoneTitle:['手機端，保持簡潔。','手机端，保持简洁。','Simple controls on your phone.'],
phoneText:["全新 Material You 手機介面，浮動分頁列可在連線、車機及診斷之間滑動切換，跟隨系統配色，另有純黑深色模式。","全新 Material You 手机界面，浮动标签栏可在连接、车机及诊断之间滑动切换，跟随系统配色，另有纯黑深色模式。","Redesigned Material You phone interface with a floating tab bar for Connect, Car and Diagnostics, system colors and optional pure black dark mode."],
audio:["車機媒體與導航音量可獨立調整，不影響手機音量；Android Auto、CarLife，以及提供導航音訊通道的 CarPlay 車機（Volkswagen 與 Audi 暫時除外），會以該通道播放導航語音。","车机媒体与导航音量可独立调节，不影响手机音量；Android Auto、CarLife，以及提供导航音频通道的 CarPlay 车机（Volkswagen 与 Audi 暂时除外），会以该通道播放导航语音。","Adjust car media and navigation volume independently without changing phone volume. Spoken directions use the car's navigation audio channel on Android Auto, CarLife and CarPlay cars that offer one (except Volkswagen and Audi for now)."],
wallpaper:['車機桌布、深淺主題自動切換','车机壁纸、深浅主题自动切换','Car wallpapers and automatic dark/light switching'],
notifications:['通知橫幅、輔助圓點與最近使用的應用程式','通知横幅、辅助圆点与最近使用的应用','Notification banners, assistive dot and recent apps'],
automation:['連線／斷線 Intent 自動化','连接／断开 Intent 自动化','Connect/disconnect Intent automation'],
geminiTitle:['Gemini 車機整合','Gemini 车机集成','Gemini on the head unit'],
geminiText:["實驗性功能，可在車機顯示 Gemini 介面並回應觸控。說出「OK Google」後，Gemini 會改用車機麥克風重新開啟，請等藍色圖示出現再說話；圖示會顯示等待、聆聽、處理與回答等狀態。","实验性功能，可在车机显示 Gemini 界面并响应触控。说出“OK Google”后，Gemini 会改用车机麦克风重新打开，请等蓝色图标出现再说话；图标会显示等待、聆听、处理与回答等状态。","Experimental support for showing the Gemini interface on the head unit with touch input. After “OK Google”, Gemini reopens on the car's microphone; wait for the blue icon before speaking. Icons show when it is waiting, listening, working or answering."],
setupTitle:['準備好，','准备好，','Get ready '],setupTitleEm:['開始連線。','开始连接。','to connect.'],
reqAndroid:['Android 手機；強制橫向需要 Android 14+。','Android 手机；强制横屏需要 Android 14+。','Android phone; force landscape requires Android 14+.'],
reqShizuku:["無須 Root，兩種方式擇一。安裝、啟動並授權 Shizuku（已使用 Sui 的 Root 裝置亦支援）；或使用無線偵錯，由 DroidCar 直接與手機配對，不需要其他 App。","无需 Root，两种方式任选其一。安装、启动并授权 Shizuku（已使用 Sui 的 Root 设备也支持）；或使用无线调试，由 DroidCar 直接与手机配对，不需要其他 App。","No root needed; use either one. Install, start and authorize Shizuku (rooted devices already using Sui are also supported), or use wireless debugging, where DroidCar pairs with the phone itself and needs no other app."],
shizukuLink:['Shizuku 官方網站','Shizuku 官方网站','Shizuku website'],
reqCar:["支援無線 CarPlay 並已與手機完成藍牙配對，或支援 CarLife、CarLink、Android Auto 的車機（實驗性）。","支持无线 CarPlay 并已与手机完成蓝牙配对，或支持 CarLife、CarLink、Android Auto 的车机（实验性）。","A head unit supporting wireless CarPlay and paired over Bluetooth, or one supporting CarLife, CarLink or Android Auto (experimental)."],
step1:['安裝 DroidCar，首次啟動時閱讀並同意免責聲明。','安装 DroidCar，首次启动时阅读并同意免责声明。','Install DroidCar and read and accept the disclaimer on first launch.'],
step2:["點選連線前置條件的第一項，設定 Shizuku 或無線偵錯。","点按连接前置条件的第一项，设置 Shizuku 或无线调试。","Tap the first item under the connection prerequisites and set up Shizuku or wireless debugging."],
step3:["依 App 內的設定指南選擇車機協定，開啟車機的對應連線模式，再從手機啟動連線。CarPlay 需完成藍牙配對。","按照 App 内的设置指南选择车机协议，开启车机的对应连接模式，再从手机启动连接。CarPlay 需要完成蓝牙配对。","Choose a protocol in the in-app setup guide, enable the corresponding mode on the head unit and start the connection from the phone. CarPlay requires Bluetooth pairing."],
touchRecovery:["若 Shizuku 或無線偵錯已就緒但車機觸控無反應，可點選連線前置條件的第一項，重新連接觸控輸入服務。","如果 Shizuku 或无线调试已就绪但车机触控无响应，可点按连接前置条件的第一项，重新连接触控输入服务。","If the head unit does not respond to touch although Shizuku or wireless debugging is ready, tap the first item in the connection prerequisites to reconnect the touch input service."],
step4:["連線後可在手機的「車機 → 儀表板 → 地圖與媒體比例」選擇自動或 60:40 至 80:20。第一個數字代表地圖，設定會立即套用並按車機儲存。","连接后可在手机的「车机 → 仪表板 → 地图与媒体比例」选择自动或 60:40 至 80:20。第一个数字代表地图，设置会立即应用并按车机保存。","Once connected, use Car → Dashboard → Map and media split on your phone. Choose Auto or a fixed ratio from 60:40 to 80:20. The first number is the map share. Changes apply immediately and are saved per car."],
safetyTitle:['使用前請注意','使用前请注意','Before you use it'],
safety:['請在停車時連線與調整設定。行駛途中可能斷線，請保留原廠導航作為備援。','请在停车时连接与调整设置。行驶途中可能断线，请保留原厂导航作为备用。','Connect and change settings while parked. The connection may drop while driving; keep factory navigation as a backup.'],
unofficial:['本專案與 Apple 或車廠無隸屬關係，未獲授權或認證，並非 MFi 產品。CarPlay 為 Apple 商標，僅用於說明相容性。','本项目与 Apple 或车厂无隶属关系，未获授权或认证，并非 MFi 产品。CarPlay 为 Apple 商标，仅用于说明兼容性。','This independent project is not affiliated with Apple or any car manufacturer, is not authorized or certified, and is not an MFi product. CarPlay is an Apple trademark used to describe compatibility.'],
disclaimer:['完整免責聲明','完整免责声明','Full disclaimer'],downloadTitle:['下載 ','下载 ','Download '],downloadTitleEm:['DroidCar。','DroidCar。','DroidCar.'],
signed:['正式簽名 APK','正式签名 APK','Signed release APK'],details:['版本資訊','版本信息','Release information'],releases:['所有版本','所有版本','All releases'],issues:['問題回報','问题反馈','Report an issue'],credits:["源自 CarDeck，經大幅改寫 · GPL-3.0 授權","源自 CarDeck，经过大幅改写 · GPL-3.0 授权","Originally forked from CarDeck, substantially rewritten · GPL-3.0 license"]
};
const get=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let releaseDate=null;
function renderLanguage(){
  let lang=get('ezn24-language','system');
  if(!['zh-Hant','zh-Hans','en'].includes(lang)){
    const preferred=navigator.languages?.find(v=>/^(zh|en)/i.test(v))||'en';
    lang=/^zh/i.test(preferred)?(/Hans|CN|SG/i.test(preferred)?'zh-Hans':'zh-Hant'):'en';
  }
  document.documentElement.lang=lang;
  const index=['zh-Hant','zh-Hans','en'].indexOf(lang);
  document.querySelectorAll('[data-i]').forEach(el=>{if(words[el.dataset.i])el.textContent=words[el.dataset.i][index]});
  document.querySelectorAll('[data-i-label]').forEach(el=>el.setAttribute('aria-label',words[el.dataset.iLabel][index]));
  document.dispatchEvent(new Event('ui-language-change'));
  if(releaseDate)document.getElementById('release-date').textContent=new Date(releaseDate).toLocaleDateString(lang,{year:'numeric',month:'long',day:'numeric'});
}
function theme(){const value=get('ezn24-theme','system');document.documentElement.dataset.theme=['dark','light','system'].includes(value)?value:'system'}
document.getElementById('theme').value=get('ezn24-theme','system');
document.getElementById('language').value=get('ezn24-language','system');
for(const key of ['theme','language'])document.getElementById(key).addEventListener('change',e=>{save('ezn24-'+key,e.target.value);theme();renderLanguage();});
const preferenceMenus=[];
function closePreferenceMenus(restore=false){preferenceMenus.forEach(({trigger,menu})=>{const wasOpen=!menu.hidden;menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(restore&&wasOpen)trigger.focus();});}
function buildPreferenceMenu(type,choices){
  const select=document.getElementById(type),trigger=document.getElementById(type+'-trigger'),menu=document.getElementById(type+'-menu');
  const preference={trigger,menu,render(){
    menu.replaceChildren(...choices.map(([value,label])=>{
      const button=document.createElement('button');button.type='button';button.role='menuitemradio';button.setAttribute('aria-checked',String(value===select.value));
      const indicator=document.createElement('span');indicator.className='choice-indicator';indicator.setAttribute('aria-hidden','true');button.append(indicator,document.createTextNode(label));
      button.addEventListener('click',()=>{select.value=value;select.dispatchEvent(new Event('change'));closePreferenceMenus();trigger.focus();preferenceMenus.forEach(item=>item.render());});return button;
    }));menu.querySelectorAll('button').forEach((button,i)=>{const value=choices[i][0];const labels=type==='language'&&value==='system'?['自動語言','自动语言','Automatic']:words[value];if(labels)button.lastChild.textContent=labels[['zh-Hant','zh-Hans','en'].indexOf(document.documentElement.lang)]||choices[i][1];});
  }};
  preferenceMenus.push(preference);preference.render();
  trigger.addEventListener('click',()=>{const open=menu.hidden;closePreferenceMenus();if(open){preference.render();menu.hidden=false;trigger.setAttribute('aria-expanded','true');menu.querySelector('[aria-checked=true]')?.focus();}});
  trigger.addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();if(menu.hidden)trigger.click();const items=menu.querySelectorAll('button');items[event.key==='ArrowUp'?items.length-1:0]?.focus();}});
  menu.addEventListener('keydown',event=>{const items=[...menu.querySelectorAll('button')];let index=items.indexOf(document.activeElement);if(event.key==='Escape'){event.preventDefault();closePreferenceMenus(true);}else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();index=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;items[index].focus();}});
}
buildPreferenceMenu('theme',[['system','跟隨系統'],['light','淺色'],['dark','深色']]);
buildPreferenceMenu('language',[['system','自動語言'],['zh-Hant','繁體中文'],['zh-Hans','简体中文'],['en','English']]);
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.control-dropdown'))closePreferenceMenus();});
document.addEventListener('focusin',event=>{if(!event.target.closest('.control-dropdown'))closePreferenceMenus();});
document.addEventListener('ui-language-change',()=>preferenceMenus.forEach(item=>item.render()));
window.addEventListener('storage',()=>preferenceMenus.forEach(item=>item.render()));
window.addEventListener('languagechange',renderLanguage);
window.addEventListener('storage',()=>{for(const key of ['theme','language'])document.getElementById(key).value=get('ezn24-'+key,'system');theme();renderLanguage();});
const frame=document.getElementById('resolution-frame');
const caption=document.getElementById('resolution-caption');
let shotRequest=0;
const resolutionButtons=[...document.querySelectorAll('[data-shot]')];
const dockButtons=[...document.querySelectorAll('[data-dock]')];
let selectedResolution=resolutionButtons[0];
let selectedDock=dockButtons[0];
resolutionButtons.forEach(button=>{
  if(!button.hasAttribute('aria-pressed'))button.setAttribute('aria-pressed','false');
  button.addEventListener('click',()=>showScreenshot(button,selectedDock));
});
dockButtons.forEach(button=>{
  button.addEventListener('click',()=>showScreenshot(selectedResolution,button));
});

async function showScreenshot(resolution,dock){
    selectedResolution=resolution;
    selectedDock=dock;
    const request=++shotRequest;
    const next=new Image();
    next.alt='Head unit resolution preview';
    const suffix=dock.dataset.dock==='floating'?'-floating.png':'.png';
    next.src=imageBase+resolution.dataset.shot.replace(/\.png$/,suffix);
    try{await next.decode()}catch{
      if(request===shotRequest){
        selectedResolution=resolutionButtons.find(button=>button.getAttribute('aria-pressed')==='true');
        selectedDock=dockButtons.find(button=>button.getAttribute('aria-pressed')==='true');
      }
      return;
    }
    if(request!==shotRequest)return;
    const current=document.getElementById('resolution-image');
    if(current.src===next.src)return;
    resolutionButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===resolution)));
    dockButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===dock)));
    frame.querySelectorAll('.outgoing').forEach(el=>el.remove());
    current.removeAttribute('id');
    current.classList.add('outgoing');
    current.alt='';
    current.setAttribute('aria-hidden','true');
    next.id='resolution-image';
    next.width=next.naturalWidth;next.height=next.naturalHeight;
    frame.append(next);
    const [w,h]=resolution.dataset.shot.match(/(\d+)x(\d+)/).slice(1);
    frame.style.aspectRatio=w+'/'+h;
    caption.textContent=resolution.textContent.replace('×',' × ');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!next.animate){current.remove();return}
    next.animate([{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
    const fade=current.animate([{opacity:1},{opacity:0}],{duration:400,easing:'ease'});
    fade.finished.then(()=>current.remove(),()=>current.remove());
}

// Map screenshots are read directly from the current DroidCar branch.
const mapFrame=document.getElementById('map-frame');
let mapRequest=0;
document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',async()=>{
  const request=++mapRequest; const next=new Image(); next.src=imageBase+button.dataset.map;
  next.alt=button.textContent;
  try{await next.decode()}catch{return}
  if(request!==mapRequest)return;
  const current=mapFrame.querySelector('#map-image');if(current.src===next.src)return;
  document.querySelectorAll('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  mapFrame.querySelectorAll('.outgoing').forEach(el=>el.remove());
  current.removeAttribute('id');current.classList.add('outgoing');current.setAttribute('aria-hidden','true');
  next.id='map-image';mapFrame.append(next);
  mapFrame.style.aspectRatio=next.naturalWidth+'/'+next.naturalHeight;
  const cap=document.getElementById('map-caption');cap.dataset.i=button.dataset.caption;renderLanguage();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!next.animate){current.remove();return}
  next.animate([{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  const fade=current.animate([{opacity:1},{opacity:0}],{duration:400,easing:'ease'});fade.finished.then(()=>current.remove(),()=>current.remove());
}));

function validDownload(value){
  try{const url=new URL(value);return url.origin==='https://github.com'&&url.pathname.toLowerCase().startsWith('/ezn24/droidcar/releases/download/')&&url.pathname.endsWith('.apk')}catch{return false}
}
// Parse Markdown locally, then rebuild only safe, semantic markup. Never attach raw HTML.
function renderReleaseMarkdown(markdown,base){
  const target=document.getElementById('release-notes');
  if(!window.marked){target.textContent=markdown;return}
  try{
    const template=document.createElement('template');
    const parser=new marked.Marked({gfm:true});
    parser.use({renderer:{html(token){return String(token.text||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}}});
    template.innerHTML=parser.parse(markdown);
    const allowed=new Set(['H1','H2','H3','H4','H5','H6','P','UL','OL','LI','STRONG','B','EM','I','DEL','S','CODE','PRE','BLOCKQUOTE','HR','BR','A','TABLE','THEAD','TBODY','TR','TH','TD']);
    const fragment=document.createDocumentFragment();
    function copy(node,parent){
      if(node.nodeType===Node.TEXT_NODE){parent.append(document.createTextNode(node.textContent));return}
      if(node.nodeType!==Node.ELEMENT_NODE)return;
      if(!allowed.has(node.tagName)){
        if(node.tagName==='IMG'){parent.append(document.createTextNode(node.getAttribute('alt')||''));return}
        for(const child of node.childNodes)copy(child,parent);
        return;
      }
      const el=document.createElement(node.tagName.toLowerCase());
      if(node.tagName==='A'){
        try{const url=new URL(node.getAttribute('href')||'',base||repo);if(['https:','http:'].includes(url.protocol)){el.href=url.href;el.rel='noopener noreferrer';}}catch{}
      }
      if(node.tagName==='OL'&&/^\d+$/.test(node.getAttribute('start')||''))el.start=Number(node.getAttribute('start'));
      for(const child of node.childNodes)copy(child,el);
      parent.append(el);
    }
    for(const child of template.content.childNodes)copy(child,fragment);
    target.replaceChildren(fragment);
  }catch{target.textContent=markdown}
}

async function updateRelease(){
  try{
    const response=await fetch('https://api.github.com/repos/ezn24/DroidCar/releases/latest',{signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('Release unavailable');
    const release=await response.json();
    if(typeof release.tag_name!=='string'||!Array.isArray(release.assets))throw Error('Invalid release');
    const apk=release.assets.find(a=>a.name.toLowerCase().endsWith('.apk')&&validDownload(a.browser_download_url));
    document.querySelectorAll('.version').forEach(el=>el.textContent=release.tag_name);
    document.querySelectorAll('.download-link').forEach(el=>el.href=apk?.browser_download_url||repo+'/releases/latest');
    renderReleaseMarkdown(release.body||release.tag_name,release.html_url);
    releaseDate=release.published_at;
    renderLanguage();
  }catch{
    document.querySelectorAll('.download-link').forEach(el=>el.href=repo+'/releases/latest');
    const notes=document.getElementById('release-notes');
    notes.replaceChildren();const link=document.createElement('a');link.href=repo+'/releases/latest';link.dataset.i='releaseUnavailable';notes.append(link);renderLanguage();
  }
}
theme();renderLanguage();updateRelease();

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reducedMotion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal-target').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});}
if('IntersectionObserver' in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{const link=document.querySelector('.nav nav a[href="#'+entry.target.id+'"]');if(entry.isIntersecting)link?.setAttribute('aria-current','location');else link?.removeAttribute('aria-current');}),{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('#experience,#setup,#download').forEach(section=>navObserver.observe(section));}
