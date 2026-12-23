// Hướng dẫn cài theo file hướng dẫn trong gói phát hành của từng game (đối chiếu ngày 23/12/2026).
// need: bản game cần có; sw / ryu / pc: các bước, chữ trong `…` là đường dẫn hoặc tên file; swNote / ryuNote: lưu ý.
window.GUIDES = (() => {
  const SD = 'thư mục gốc của thẻ nhớ', UNTRIED = 'Chưa thử trên máy Switch thật.', QUIT = 'Tắt hẳn game rồi mở lại.';
  const merge = 'Giải nén, chép thư mục `atmosphere` vào ' + SD + ', chọn gộp và ghi đè.';
  const mods = 'Trong Ryujinx, bấm chuột phải vào game, chọn Open Mods Directory.';
  return {
    hana: { need: 'Bản game v0 (1.0.0).',
      sw: [merge, 'Mở game. Lần đầu, chọn Tiếng Việt ở màn Language Select.', 'Đã có save thì vào CONFIG > TEXT > Language, chọn Tiếng Việt.'], swNote: UNTRIED,
      ryu: [mods, 'Tạo thư mục `Vietnamese` trong đó.', 'Giải nén, mở `atmosphere/contents/0100380019CD0000`, chép hai thư mục `exefs` và `romfs` vào `Vietnamese`.', 'Mở game, chọn Tiếng Việt ở màn Language Select hoặc trong CONFIG > TEXT > Language.'] },
    reine: { need: 'Bản Nhật v0. Nếu game đã cài bản cập nhật thì gỡ bản cập nhật.',
      sw: [merge, 'Khởi động vào Atmosphère rồi mở game.'], swNote: UNTRIED,
      ryu: [mods, 'Tạo thư mục `vn-translation` trong đó.', 'Giải nén, mở `atmosphere/contents/0100B5800C0E4000`, chép hai thư mục `exefs` và `romfs` vào `vn-translation`.', 'Tắt hoặc xoá bản dịch cũ nếu có, rồi mở game.'] },
    matsu: { need: 'Bản Nhật v0 (1.0.0).',
      sw: ['Giải nén, mở thư mục `Matsurika-VI`.', 'Chép hai thư mục `exefs` và `romfs` thẳng vào `sd:/atmosphere/contents/0100EA001A626000/`. Không chép cả thư mục `Matsurika-VI`.', QUIT], swNote: UNTRIED,
      ryu: [mods, 'Giải nén, chép cả thư mục `Matsurika-VI` vào đó. Phải có đủ `exefs` lẫn `romfs`.', 'Nếu còn thư mục `sdcard/atmosphere/contents/0100ea001a626000` của bản cũ thì xoá đi.', QUIT] },
    kami: { need: 'Bản Nhật.',
      sw: ['Giải nén, mở `KamiEN/romfs`.', 'Chép thư mục `Data` trong đó vào `sd:/atmosphere/contents/0100B38021590000/romfs/`.', QUIT], swNote: UNTRIED + ' Save của bản tiếng Nhật sẽ mở lệch dòng, cách chuyển nằm trong README.',
      ryu: [mods, 'Giải nén, chép cả thư mục `KamiEN` vào đó.', 'Mở game. Nếu mod có trong Manage Mods thì kiểm tra đã được tick.'], ryuNote: 'Save của bản tiếng Nhật sẽ mở lệch dòng, cách chuyển nằm trong README.' },
    mono: { need: 'Bản PC ver.1.3.',
      pc: ['Giải nén, chép hai thư mục `ゲームデータ` và `記念コンテンツ` vào thư mục game.', 'Khi Windows hỏi, chọn Replace the files in the destination.', 'Chạy `ゲームデータ\\MonochromeWizard.exe`. Không cần cài font.'], pcNote: 'Đây là game PC nên không có bản cho Switch và Ryujinx. Windows có thể cảnh báo file .exe vì file này đã được chỉnh sửa.' },
    virche: { need: 'Bản USA v0. Nếu game đã cài bản cập nhật thì gỡ bản cập nhật.',
      sw: [merge, 'Khởi động vào Atmosphère rồi mở game.'], swNote: UNTRIED,
      ryu: ['Trong Ryujinx, vào File > Open Ryujinx Folder, mở thư mục `sdcard`.', 'Giải nén, chép thư mục `atmosphere` vào `sdcard`, chọn gộp và ghi đè.', 'Nếu trước đây đã cài thư mục `vn-translation` qua Open Mods Directory thì xoá thư mục đó.', 'Mở game.'] },
    side: { need: 'Bản Nhật, đã cập nhật 1.0.3.',
      sw: ['Giải nén, mở thư mục `SideKicksEN`.', 'Chép thư mục `romfs` vào `sd:/atmosphere/contents/010087201EEA6000/`.', 'Chép file `.ips` trong `exefs` vào `sd:/atmosphere/exefs_patches/SideKicksEN/`. Giữ nguyên tên file.', QUIT], swNote: UNTRIED,
      ryu: [mods, 'Giải nén, chép cả thư mục `SideKicksEN` vào đó.', 'Mở game.'], ryuNote: 'Save cũ còn tên イノリ: mở NAME CHANGE, chọn RESET rồi Yes.' },
    alice: { need: 'Bản Switch gồm cả game gốc và Twilight line.',
      sw: [merge, 'Mở game. Ở màn chọn, bên trái là game gốc, bên phải là Twilight line.'], swNote: UNTRIED,
      ryu: ['Trong Ryujinx, vào File > Open Ryujinx Folder, mở thư mục `sdcard`.', 'Giải nén, chép thư mục `atmosphere` vào `sdcard`, chọn gộp.', 'Mở game. Ở màn chọn, bên trái là game gốc, bên phải là Twilight line.'] },
    cxm: { need: 'Bản Nhật. Gói này thay cho bản Việt hoá 2021, không bật cùng lúc.',
      sw: ['Tải đủ 7 phần vào cùng một thư mục, mở file `.001` bằng 7-Zip để giải nén.', 'Chép `CxM-VI/exefs/main` vào `sd:/atmosphere/contents/01002B400E9DA000/exefs/`.', 'Chép thư mục `CxM-VI/romfs` vào `sd:/atmosphere/contents/01002B400E9DA000/`.', 'Chép thư mục `exefs_patches/CxM-VI` vào `sd:/atmosphere/exefs_patches/`.', QUIT], swNote: UNTRIED + ' Gói nặng khoảng 9 GB.',
      ryu: ['Tải đủ 7 phần vào cùng một thư mục, mở file `.001` bằng 7-Zip để giải nén.', mods, 'Chép thư mục `CxM-VI` vào đó, tắt mod PatchVietHoa 2021.', 'Nếu còn thư mục `sdcard/atmosphere/contents/01002b400e9da000` của bản cũ thì xoá đi.', 'Mở game.'], ryuNote: 'Gói nặng khoảng 9 GB.' },
    ul: { need: 'Game đã cập nhật v1.0.2 (v131072). Bản thấp hơn sẽ văng khi mở. Xoá bản Việt hoá cũ trước.',
      sw: ['Giải nén, chép `vn-translation/romfs` vào `sd:/atmosphere/contents/010068501FF9A000/`.', 'Chép file `.ips` trong `vn-translation/exefs` vào `sd:/atmosphere/exefs_patches/unlogical/`. Giữ nguyên tên file.', 'Có DLC 1: chép `vn-translation-dlc1/romfs` vào `sd:/atmosphere/contents/010068501FF9B001/`.', 'Có DLC 2: chép `vn-translation-dlc2/romfs` vào `sd:/atmosphere/contents/010068501FF9B002/`.', QUIT],
      ryu: [mods, 'Giải nén, chép cả thư mục `vn-translation` vào đó. Phải có đủ `romfs` lẫn `exefs`.', 'Có DLC 1: chép `vn-translation-dlc1/romfs` vào `mods/contents/010068501ff9b001/vn-translation/`.', 'Có DLC 2: chép `vn-translation-dlc2/romfs` vào `mods/contents/010068501ff9b002/vn-translation/`.', 'Mở game.'] }
  };
})();
