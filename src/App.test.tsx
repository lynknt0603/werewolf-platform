import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { encodeQrCardToken } from './utils/qrCardCodec';
import { App } from './App';

describe('App Offline Pass-and-Play Flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    window.scrollTo = vi.fn();
  });

  it('hiển thị màn hình thiết lập với ảnh thật, tổng số bài và giới hạn số lượng từng nhân vật', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Thiết lập bộ bài' })).toBeInTheDocument();

    // Mặc định có 4 Dân Làng, 2 Ma Sói, 1 Tiên Tri, 1 Phù Thủy = 8 lá
    expect(
      screen.getByRole('button', { name: /Bắt đầu chia bài \(8\)/i }),
    ).toBeEnabled();

    // Tiên Tri đã = 1 -> nút tăng phải bị disable
    const incSeer = screen.getByRole('button', { name: 'Tăng Tiên Tri' });
    expect(incSeer).toBeDisabled();

    // Sói Con đang = 0 -> nút giảm bị disable, tăng lên 1 thì nút tăng bị disable
    const decWolfCub = screen.getByRole('button', { name: 'Giảm Sói Con' });
    const incWolfCub = screen.getByRole('button', { name: 'Tăng Sói Con' });
    expect(decWolfCub).toBeDisabled();
    fireEvent.click(incWolfCub);
    expect(incWolfCub).toBeDisabled();

    // Dân Làng tăng không giới hạn
    const incVillager = screen.getByRole('button', { name: 'Tăng Dân Làng' });
    fireEvent.click(incVillager);
    fireEvent.click(incVillager);
    expect(incVillager).toBeEnabled();
    // Sinh Đôi tăng từ 0 -> 2 (nút tăng bị disable ở 2), giảm từ 2 -> 0 (không xuống 1)
    const incMason = screen.getByRole('button', { name: 'Tăng Sinh Đôi' });
    const decMason = screen.getByRole('button', { name: 'Giảm Sinh Đôi' });
    expect(decMason).toBeDisabled();
    fireEvent.click(incMason);
    expect(incMason).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /Bắt đầu chia bài \(13\)/i }),
    ).toBeInTheDocument();
    fireEvent.click(decMason);
    expect(decMason).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /Bắt đầu chia bài \(11\)/i }),
    ).toBeInTheDocument();
  });

  it('chạy đủ vòng đời chia bài 2 người: úp -> xem -> ẩn -> xem lại -> chuyển người -> hoàn thành', () => {
    render(<App />);

    // Xóa lựa chọn rồi chọn đúng 2 Dân Làng để kiểm soát nội dung DOM chắc chắn
    fireEvent.click(screen.getByRole('button', { name: /Xóa lựa chọn/i }));
    const startBtn = screen.getByRole('button', { name: /Bắt đầu chia bài \(0\)/i });
    expect(startBtn).toBeDisabled();

    const incVillager = screen.getByRole('button', { name: 'Tăng Dân Làng' });
    fireEvent.click(incVillager);
    fireEvent.click(incVillager);

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu chia bài \(2\)/i }));

    // Ẩn toàn bộ cấu hình và header (không thể mở thư viện khi đang chia bài)
    expect(screen.queryByRole('heading', { name: 'Thiết lập bộ bài' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Bộ thẻ bài' })).not.toBeInTheDocument();

    // Trạng thái 1: Người chơi 01 úp bài, không có tên vai trò trong DOM; 2 mũi tên đều bị khóa
    expect(screen.getByRole('heading', { name: 'Người chơi 01' })).toBeInTheDocument();
    expect(screen.getByText('1/2')).toBeInTheDocument();
    expect(screen.queryByText('Dân Làng')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Quay lại người chơi trước/i }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }),
    ).toBeDisabled();

    // Trạng thái 2: Xem bài -> hiện tên vai trò; mục tips mặc định ẩn và nằm dưới nút Ẩn thẻ bài
    fireEvent.click(screen.getByRole('button', { name: /Xem thẻ bài/i }));
    expect(screen.getByRole('heading', { name: 'Dân Làng' })).toBeInTheDocument();
    expect(screen.queryByText(/Thành viên cơ bản của làng/i)).not.toBeInTheDocument();
    expect(screen.queryByText('Năng lực')).not.toBeInTheDocument();

    const hideBtn = screen.getByRole('button', { name: /Ẩn thẻ bài/i });
    const tipsToggle = screen.getByRole('button', { name: /Xem tips & chức năng/i });
    expect(tipsToggle).toHaveAttribute('aria-expanded', 'false');
    expect(
      hideBtn.compareDocumentPosition(tipsToggle) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Bấm nút tips -> hiện mô tả ngay bên dưới nút Ẩn thẻ bài (Dân Làng không có mục Năng lực)
    fireEvent.click(tipsToggle);
    expect(
      screen.getByRole('button', { name: /Ẩn tips & chức năng/i }),
    ).toHaveAttribute('aria-expanded', 'true');
    const tipsRegion = screen.getByRole('region', { name: /Tips và chức năng của Dân Làng/i });
    expect(tipsRegion).toBeInTheDocument();
    expect(screen.getByText(/Thành viên cơ bản của làng/i)).toBeInTheDocument();
    expect(screen.queryByText('Năng lực')).not.toBeInTheDocument();
    expect(
      hideBtn.compareDocumentPosition(tipsRegion) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Đang mở bài -> cả 2 mũi tên trái/phải đều khóa
    expect(
      screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }),
    ).toBeDisabled();

    // Trạng thái 3: Ẩn bài -> xóa nội dung bí mật & tips khỏi DOM, mở khóa mũi tên phải
    fireEvent.click(hideBtn);
    expect(screen.queryByRole('heading', { name: 'Dân Làng' })).not.toBeInTheDocument();
    expect(screen.queryByText(/Thành viên cơ bản của làng/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Xem lại thẻ bài/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }),
    ).toBeEnabled();

    // Xem lại vẫn thấy đúng Dân Làng và mục tips tự động quay về trạng thái ẩn mặc định
    fireEvent.click(screen.getByRole('button', { name: /Xem lại thẻ bài/i }));
    expect(screen.getByRole('heading', { name: 'Dân Làng' })).toBeInTheDocument();
    expect(screen.queryByText(/Thành viên cơ bản của làng/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Ẩn thẻ bài/i }));

    // Bấm mũi tên phải sang Người chơi 02 -> luôn bắt đầu ở trạng thái úp, mở khóa mũi tên trái
    fireEvent.click(screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }));
    expect(screen.getByRole('heading', { name: 'Người chơi 02' })).toBeInTheDocument();
    expect(screen.getByText('2/2')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dân Làng' })).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Quay lại người chơi trước/i }),
    ).toBeEnabled();
    expect(
      screen.getByRole('button', { name: /Hoàn tất chia bài/i }),
    ).toBeDisabled();

    // Bấm mũi tên trái quay lại Người chơi 01 -> bài vẫn úp an toàn, mũi tên phải vẫn bật để quay lại
    fireEvent.click(screen.getByRole('button', { name: /Quay lại người chơi trước/i }));
    expect(screen.getByRole('heading', { name: 'Người chơi 01' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dân Làng' })).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }),
    ).toBeEnabled();

    // Quay lại Người chơi 02 rồi xem -> ẩn -> bấm mũi tên phải hoàn tất
    fireEvent.click(screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Xem thẻ bài/i }));
    fireEvent.click(screen.getByRole('button', { name: /Ẩn thẻ bài/i }));
    fireEvent.click(screen.getByRole('button', { name: /Hoàn tất chia bài/i }));

    // Trạng thái 4: Hoàn thành
    expect(screen.getByRole('heading', { name: 'Hoàn tất chia bài' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dân Làng' })).not.toBeInTheDocument();

    // Quay về thiết lập
    fireEvent.click(screen.getByRole('button', { name: /Quay về thiết lập/i }));
    expect(screen.getByRole('heading', { name: 'Thiết lập bộ bài' })).toBeInTheDocument();
  });

  it('hỗ trợ lọc nhiều điều kiện cùng lúc, bỏ từng filter và nút Bỏ lọc', () => {
    render(<App />);

    // Mặc định không tích filter nào -> hiện tất cả
    expect(screen.getByText('Cáo')).toBeInTheDocument();
    expect(screen.getByText('Tiết Lộ')).toBeInTheDocument();
    expect(screen.getByText('Thị Trưởng')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Bỏ lọc' })).not.toBeInTheDocument();

    // Tích Character: có Cáo và Dân Làng, không có Tiết Lộ hay Thị Trưởng
    fireEvent.click(screen.getByRole('button', { name: 'Character' }));
    expect(screen.getByText('Cáo')).toBeInTheDocument();
    expect(screen.getByText('Dân Làng')).toBeInTheDocument();
    expect(screen.queryByText('Tiết Lộ')).not.toBeInTheDocument();
    expect(screen.queryByText('Thị Trưởng')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bỏ lọc' })).toBeInTheDocument();

    // Tích thêm Ultimate (chọn đồng thời cả 2): hiện cả Cáo lẫn Tiết Lộ, vẫn ẩn Thị Trưởng
    fireEvent.click(screen.getByRole('button', { name: 'Ultimate' }));
    expect(screen.getByText('Cáo')).toBeInTheDocument();
    expect(screen.getByText('Tiết Lộ')).toBeInTheDocument();
    expect(screen.queryByText('Thị Trưởng')).not.toBeInTheDocument();

    // Nhấn lại Character để bỏ tích riêng Character -> chỉ còn Ultimate
    fireEvent.click(screen.getByRole('button', { name: 'Character' }));
    expect(screen.queryByText('Cáo')).not.toBeInTheDocument();
    expect(screen.getByText('Tiết Lộ')).toBeInTheDocument();

    // Tích thêm lọc phe: Phe Ma Sói + Phe Thứ 3 cùng lúc
    fireEvent.click(screen.getByRole('button', { name: 'Bỏ lọc' }));
    fireEvent.click(screen.getByRole('button', { name: 'Phe Ma Sói' }));
    fireEvent.click(screen.getByRole('button', { name: 'Phe Thứ 3' }));
    expect(screen.getByText('Ma Sói')).toBeInTheDocument();
    expect(screen.getByText('Kẻ Chán Đời')).toBeInTheDocument();
    expect(screen.queryByText('Dân Làng')).not.toBeInTheDocument();

    // Bấm Bỏ lọc -> quay lại hiển thị tất cả
    fireEvent.click(screen.getByRole('button', { name: 'Bỏ lọc' }));
    expect(screen.getByText('Dân Làng')).toBeInTheDocument();
    expect(screen.getByText('Thị Trưởng')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Bỏ lọc' })).not.toBeInTheDocument();
  });

  it('cho phép tích chọn Sinh QR offline, mở nút Xem QR khi chia bài và mở trang QR riêng để ẩn/hiện bài', () => {
    const { unmount } = render(<App />);

    // Tích chọn Sinh QR offline và chọn 2 Dân Làng
    fireEvent.click(screen.getByLabelText(/Sinh QR offline/i));
    fireEvent.click(screen.getByRole('button', { name: /Xóa lựa chọn/i }));
    const incVillager = screen.getByRole('button', { name: 'Tăng Dân Làng' });
    fireEvent.click(incVillager);
    fireEvent.click(incVillager);
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu chia bài \(2\)/i }));

    // Có nút Xem QR ngay màn hình chia bài
    fireEvent.click(screen.getByRole('button', { name: /Xem QR/i }));
    expect(screen.getByLabelText('Mã QR của Người chơi 01')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dân Làng' })).not.toBeInTheDocument();

    // Sau khi mở QR có thể chuyển sang người chơi tiếp theo ngay
    fireEvent.click(screen.getByRole('button', { name: /Chuyển người chơi tiếp theo/i }));
    expect(screen.getByRole('heading', { name: 'Người chơi 02' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Mã QR của Người chơi 01')).not.toBeInTheDocument();

    unmount();

    // Mô phỏng người chơi mở trang từ mã QR riêng của Tiên Tri (#qr=...)
    const seerToken = encodeQrCardToken(2, 'seer', 0x33);
    window.history.replaceState(null, '', `/#qr=${seerToken}`);

    render(<App />);

    // Mặc định ẩn bài khi mới mở trang QR
    expect(screen.getByRole('heading', { name: 'Người chơi 02' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Tiên Tri' })).not.toBeInTheDocument();

    // Xem thẻ bài -> hiện Tiên Tri, mục tips mặc định ẩn và mở được bên dưới nút Ẩn thẻ bài
    fireEvent.click(screen.getByRole('button', { name: /Xem thẻ bài/i }));
    expect(screen.getByRole('heading', { name: 'Tiên Tri' })).toBeInTheDocument();
    expect(screen.queryByText('Năng lực')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xem tips & chức năng/i }));
    expect(screen.getByText('Năng lực')).toBeInTheDocument();
    expect(screen.getByText('Lưu ý')).toBeInTheDocument();

    // Ẩn thẻ bài -> ẩn khỏi DOM, xem lại thì tips mặc định ẩn lại
    fireEvent.click(screen.getByRole('button', { name: /Ẩn thẻ bài/i }));
    expect(screen.queryByRole('heading', { name: 'Tiên Tri' })).not.toBeInTheDocument();
    expect(screen.queryByText('Năng lực')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xem lại thẻ bài/i }));
    expect(screen.getByRole('heading', { name: 'Tiên Tri' })).toBeInTheDocument();
    expect(screen.queryByText('Năng lực')).not.toBeInTheDocument();
  });
});
