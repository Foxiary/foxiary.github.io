// Hướng dẫn cài theo file hướng dẫn trong gói phát hành của từng game (đối chiếu ngày 23/12/2026).
// need: bản game cần có; sw / ryu / pc: các bước, chữ trong `…` là đường dẫn hoặc tên file; swNote / ryuNote: lưu ý.
// mod: tên và lời tả mod kèm trong gói, hiện dưới phần cốt truyện. modPic: ảnh chụp mod trong game (1600x902) và lời tả ảnh.
// parts: gói chia nhiều phần thì ghi tổng dung lượng, nút Tải về sẽ cho chọn tải cả gói hoặc từng phần.
// chk: file phải có trong thẻ nhớ sau khi cài, tính từ sd:/atmosphere/ (đối chiếu với danh sách file trong gói); phần sau dấu | là chú thích.
window.GUIDES = (() => {
  const SD = 'thư mục gốc của thẻ nhớ', QUIT = 'Tắt hẳn game rồi mở lại.';
  const merge = 'Giải nén, chép thư mục `atmosphere` vào ' + SD + ', chọn gộp và ghi đè.';
  const mods = 'Trong Ryujinx, bấm chuột phải vào game, chọn Open Mods Directory.';
  return {
    hana: { need: 'Bản game v0 (1.0.0). Mỗi vol là một game riêng, tải file zip đúng vol của bạn.',
      vols: [['Vol. 1 Mizuchi', 'Đã có'], ['Vol. 2 Himeutsugi', 'Đã có'], ['Vol. 3 Karakurenai và Utsutsu', 'Đã có'], ['Vol. 4 Iroha', 'Đã có']],
      mod: ['Hack skip đánh bài', 'Auto-\u2060win Battles, trận đánh bài được tính thắng ngay. Muốn tự đánh thì tắt ở Config > OPTION.'],
      modPic: ['covers/hana-mod.jpg', 'Màn Config > OPTION trong game, dòng Auto-win Battles ở cuối đang để OFF'],
      sw: [merge, 'Mở game. Lần đầu, chọn Tiếng Việt ở màn Language Select.', 'Đã có save thì vào CONFIG > TEXT > Language, chọn Tiếng Việt.'], swNote: 'Trận đánh bài được tính thắng ngay. Muốn tự đánh thì vào Config > OPTION, chuyển Auto-win Battles sang OFF.',
      chk: [...['exefs/main', 'romfs/script_text.mrg', 'romfs/vi_pac.hed', 'romfs/vi_pac.mrg', 'romfs/vn_font.ttf'].map(f => 'contents/0100378019CCC000/' + f), 'contents/0100378019CCC000/|Vol. 1',
        'contents/01008D8019CCE000/|Vol. 2', 'contents/0100380019CD0000/|Vol. 3', 'contents/010031A019CD2000/|Vol. 4', 'exefs_patches/SkipBattle/D41C6CD3….ips|Vol. 1', 'exefs_patches/SkipBattle/5DA368CC….ips|Vol. 2', 'exefs_patches/SkipBattle/BC3D9918….ips|Vol. 3', 'exefs_patches/SkipBattle/B18807D5….ips|Vol. 4'],
      chkNote: 'Bạn cài vol nào thì chỉ có thư mục của vol đó, bên trong vol nào cũng giống Vol. 1. Cài nhiều vol thì các file .ips nằm chung trong `SkipBattle`, giữ nguyên tên file và đừng chuyển vào `contents`.',
      ryu: [mods, 'Tạo thư mục `Vietnamese` trong đó.', 'Giải nén, mở thư mục nằm trong `atmosphere/contents`, chép hai thư mục `exefs` và `romfs` vào `Vietnamese`.', 'Muốn tự thắng trận bài thì tạo thêm thư mục `SkipBattle/exefs` cạnh `Vietnamese`, chép file .ips trong `atmosphere/exefs_patches/SkipBattle` vào đó, giữ nguyên tên file.', 'Cài nhiều vol thì làm lại các bước trên cho từng vol. File .ips của vol nào đặt trong thư mục mod của vol đó.', 'Mở game, chọn Tiếng Việt ở màn Language Select hoặc trong CONFIG > TEXT > Language.'], ryuNote: 'Có thư mục SkipBattle thì trận đánh bài được tính thắng ngay. Muốn tự đánh thì vào Config > OPTION, chuyển Auto-win Battles sang OFF.' },
    reine: { need: 'Bản Nhật v0. Nếu game đã cài bản cập nhật thì gỡ bản cập nhật.',
      sw: [merge, 'Khởi động vào Atmosphère rồi mở game.'],
      chk: ['contents/0100B5800C0E4000/exefs/main', 'contents/0100B5800C0E4000/romfs/CONTENTS/STORY.cpk', 'contents/0100B5800C0E4000/romfs/CONTENTS/SYSTEM.cpk', 'exefs_patches/RDF_VN/61C457E16F9C0CCE8AE244B97946637D00000000.ips'],
      ryu: [mods, 'Tạo thư mục `vn-translation` trong đó.', 'Giải nén, mở `atmosphere/contents/0100B5800C0E4000`, chép hai thư mục `exefs` và `romfs` vào `vn-translation`.', 'Tắt hoặc xoá bản dịch cũ nếu có, rồi mở game.'] },
    matsu: { need: 'Bản Nhật v0 (1.0.0).',
      sw: ['Giải nén, mở thư mục `Matsurika-VI`.', 'Chép hai thư mục `exefs` và `romfs` thẳng vào `sd:/atmosphere/contents/0100EA001A626000/`. Không chép cả thư mục `Matsurika-VI`.', QUIT],
      chk: ['contents/0100EA001A626000/exefs/main', 'contents/0100EA001A626000/romfs/common/script.memfs', 'contents/0100EA001A626000/romfs/common/script.membody', 'contents/0100EA001A626000/romfs/spec_win/|font, image, ssdata'],
      chkNote: 'Nếu thấy `0100EA001A626000/Matsurika-VI` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: [mods, 'Giải nén, chép cả thư mục `Matsurika-VI` vào đó. Phải có đủ `exefs` lẫn `romfs`.', 'Nếu còn thư mục `sdcard/atmosphere/contents/0100ea001a626000` của bản cũ thì xoá đi.', QUIT] },
    kami: { need: 'Bản Nhật.',
      sw: ['Giải nén, mở `KamiEN/romfs`.', 'Chép thư mục `Data` trong đó vào `sd:/atmosphere/contents/0100B38021590000/romfs/`.', QUIT], swNote: 'Save của bản tiếng Nhật sẽ mở lệch dòng, cách chuyển nằm trong README.',
      chk: ['contents/0100B38021590000/romfs/Data/resources.assets', 'contents/0100B38021590000/romfs/Data/level0', 'contents/0100B38021590000/romfs/Data/Managed/Metadata/global-metadata.dat'],
      chkNote: 'Nếu thấy `0100B38021590000/KamiEN` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: [mods, 'Giải nén, chép cả thư mục `KamiEN` vào đó.', 'Mở game. Nếu mod có trong Manage Mods thì kiểm tra đã được tick.'], ryuNote: 'Save của bản tiếng Nhật sẽ mở lệch dòng, cách chuyển nằm trong README.' },
    mono: { need: 'Bản PC ver.1.3.',
      swLink: 'https://drive.google.com/drive/folders/1hkwy_EJOSJwTnB6VVXb2C_-oiYqePWct?usp=sharing', 
      pc: ['Giải nén, chép hai thư mục `ゲームデータ` và `記念コンテンツ` vào thư mục game.', 'Khi Windows hỏi, chọn Replace the files in the destination.', 'Chạy `ゲームデータ\\MonochromeWizard.exe`. Không cần cài font.'], pcNote: 'Windows có thể cảnh báo file .exe vì file này đã được chỉnh sửa.' },
    virche: { need: 'Virche Evermore -ErroR Salvation- bản USA v0. Nếu game đã cài bản cập nhật thì gỡ bản cập nhật.',
      vols: [['-\u2060ErroR Salvation-', 'Đã có'], ['-\u2060EpiC:Lycoris-', 'Đang dịch']],
      sw: [merge, 'Khởi động vào Atmosphère rồi mở game.'],
      chk: ['contents/01009CF01BAC4000/exefs/main', 'contents/01009CF01BAC4000/romfs/STORY.cpk', 'contents/01009CF01BAC4000/romfs/SYSTEM.cpk'],
      ryu: ['Trong Ryujinx, vào File > Open Ryujinx Folder, mở thư mục `sdcard`.', 'Giải nén, chép thư mục `atmosphere` vào `sdcard`, chọn gộp và ghi đè.', 'Nếu trước đây đã cài thư mục `vn-translation` qua Open Mods Directory thì xoá thư mục đó.', 'Mở game.'] },
    side: { need: 'Bản Nhật, đã cập nhật 1.0.3.',
      sw: ['Giải nén, mở thư mục `SideKicksEN`.', 'Chép thư mục `romfs` vào `sd:/atmosphere/contents/010087201EEA6000/`.', 'Chép file `.ips` trong `exefs` vào `sd:/atmosphere/exefs_patches/SideKicksEN/`. Giữ nguyên tên file.', QUIT],
      chk: ['contents/010087201EEA6000/romfs/Data/level0', 'contents/010087201EEA6000/romfs/Data/sharedassets0.assets', 'contents/010087201EEA6000/romfs/Data/Managed/Metadata/global-metadata.dat', 'contents/010087201EEA6000/romfs/Data/StreamingAssets/script/', 'exefs_patches/SideKicksEN/90059F8EDA0CD42768B2E1C83CC6FF43.ips'],
      chkNote: 'Nếu thấy `010087201EEA6000/SideKicksEN` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: [mods, 'Giải nén, chép cả thư mục `SideKicksEN` vào đó.', 'Mở game.'], ryuNote: 'Save cũ còn tên イノリ: mở NAME CHANGE, chọn RESET rồi Yes.' },
    magia: { need: 'Bản Nhật v0 (1.0.0).',
      sw: ['Giải nén, mở thư mục `TroubleMagiaEN`.', 'Chép hai thư mục `exefs` và `romfs` thẳng vào `sd:/atmosphere/contents/01000BB01CB8A000/`. Không chép cả thư mục `TroubleMagiaEN`.', QUIT], swNote: 'Dùng save của bản tiếng Nhật thì dấu NEW trong từ điển có thể nằm lệch mục.',
      chk: ['contents/01000BB01CB8A000/exefs/main', 'contents/01000BB01CB8A000/romfs/common/script.memfs', 'contents/01000BB01CB8A000/romfs/common/script.membody', 'contents/01000BB01CB8A000/romfs/spec_win/|font, image, ssdata'],
      chkNote: 'Nếu thấy `01000BB01CB8A000/TroubleMagiaEN` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: [mods, 'Giải nén, chép cả thư mục `TroubleMagiaEN` vào đó.', 'Mở game. Nếu mod có trong Manage Mods thì kiểm tra đã được tick.'], ryuNote: 'Dùng save của bản tiếng Nhật thì dấu NEW trong từ điển có thể nằm lệch mục.' },
    alice: { need: 'Bản Switch gồm cả game gốc và Twilight line.',
      sw: [merge, 'Mở game. Ở màn chọn, bên trái là game gốc, bên phải là Twilight line.'],
      chk: ['contents/0100a460141b8000/romfs/|màn chọn game, không có exefs', 'contents/0100a460141b8001/exefs/main', 'contents/0100a460141b8001/romfs/font.fnt', 'contents/0100a460141b8001/romfs/script/|game gốc', 'contents/0100a460141b8002/exefs/main', 'contents/0100a460141b8002/romfs/font.fnt', 'contents/0100a460141b8002/romfs/script/|Twilight line'],
      chkNote: '`exefs/main` nằm nhầm thư mục sẽ làm game đen màn hình.',
      ryu: ['Trong Ryujinx, vào File > Open Ryujinx Folder, mở thư mục `sdcard`.', 'Giải nén, chép thư mục `atmosphere` vào `sdcard`, chọn gộp.', 'Mở game. Ở màn chọn, bên trái là game gốc, bên phải là Twilight line.'] },
    cxm: { need: 'Bản Nhật. Gói này thay cho bản Việt hoá 2021, không bật cùng lúc.',
      parts: '9 GB',
      sw: ['Tải đủ 7 phần vào cùng một thư mục, mở file `.001` bằng 7-Zip để giải nén.', 'Chép `CxM-VI/exefs/main` vào `sd:/atmosphere/contents/01002B400E9DA000/exefs/`.', 'Chép thư mục `CxM-VI/romfs` vào `sd:/atmosphere/contents/01002B400E9DA000/`.', 'Chép thư mục `exefs_patches/CxM-VI` vào `sd:/atmosphere/exefs_patches/`.', QUIT], swNote: 'Gói nặng khoảng 9 GB.',
      chk: ['contents/01002B400E9DA000/exefs/main', 'contents/01002B400E9DA000/romfs/CONTENTS/|7 file .cpk', 'contents/01002B400E9DA000/romfs/SaveUtil/', 'exefs_patches/CxM-VI/35A63D7324938B769B50BCA46B1966F3A4EC5ACD.ips'],
      chkNote: 'Nếu thấy `01002B400E9DA000/CxM-VI` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: ['Tải đủ 7 phần vào cùng một thư mục, mở file `.001` bằng 7-Zip để giải nén.', mods, 'Chép thư mục `CxM-VI` vào đó, tắt mod PatchVietHoa 2021.', 'Nếu còn thư mục `sdcard/atmosphere/contents/01002b400e9da000` của bản cũ thì xoá đi.', 'Mở game.'], ryuNote: 'Gói nặng khoảng 9 GB.' },
    ul: { need: 'Game đã cập nhật v1.0.2 (v131072). Bản thấp hơn sẽ văng khi mở. Xoá bản Việt hoá cũ trước.',
      sw: ['Giải nén, chép `vn-translation/romfs` vào `sd:/atmosphere/contents/010068501FF9A000/`.', 'Chép file `.ips` trong `vn-translation/exefs` vào `sd:/atmosphere/exefs_patches/unlogical/`. Giữ nguyên tên file.', 'Có DLC 1: chép `vn-translation-dlc1/romfs` vào `sd:/atmosphere/contents/010068501FF9B001/`.', 'Có DLC 2: chép `vn-translation-dlc2/romfs` vào `sd:/atmosphere/contents/010068501FF9B002/`.', QUIT],
      chk: ['contents/010068501FF9A000/romfs/Data/Managed/Metadata/global-metadata.dat', 'contents/010068501FF9A000/romfs/Data/StreamingAssets/font/font_jp', 'contents/010068501FF9B001/romfs/scenario/scenario_aoc01|nếu có DLC 1', 'contents/010068501FF9B002/romfs/scenario/scenario_aoc02|nếu có DLC 2', 'exefs_patches/unlogical/669EA2FE0282C2C0EFEA4DA183419FB7.ips'],
      chkNote: 'Nếu thấy `010068501FF9A000/vn-translation` thì bạn đã chép thừa một tầng, hãy chép lại theo sơ đồ trên.',
      ryu: [mods, 'Giải nén, chép cả thư mục `vn-translation` vào đó. Phải có đủ `romfs` lẫn `exefs`.', 'Có DLC 1: chép `vn-translation-dlc1/romfs` vào `mods/contents/010068501ff9b001/vn-translation/`.', 'Có DLC 2: chép `vn-translation-dlc2/romfs` vào `mods/contents/010068501ff9b002/vn-translation/`.', 'Mở game.'] }
  };
})();
