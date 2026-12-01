"""Add the four Christmas 2026 products to the storefront catalog."""

from alembic import op
import sqlalchemy as sa

revision = "0018_christmas_catalog"
down_revision = "0017_checkout_sepay"
branch_labels = None
depends_on = None


PRODUCTS = [
    {
        'sku': 'XMAS01',
        'ten': 'Bánh Kem Chocolate Dâu Rừng Đêm Đông',
        'danh_muc': 'Bánh kem',
        'gia_co_ban': 390000,
        'mo_ta': 'Cốt chocolate ẩm mềm xen lớp mứt dâu rừng chua dịu, phủ ganache chocolate, rắc đường tuyết cùng quả mọng đỏ và nhánh hương thảo.',
        'hinh_anh_url': 'product/24_Banh_kem_chocolate_dau_rung_dem_dong.jpg',
    },
    {
        'sku': 'XMAS02',
        'ten': 'Mousse Matcha Tuyết Trắng',
        'danh_muc': 'Mousse',
        'gia_co_ban': 240000,
        'mo_ta': 'Mousse matcha xanh thông kết hợp kem phô mai trắng béo nhẹ và điểm dâu tươi, tạo hiệu ứng cây thông phủ tuyết.',
        'hinh_anh_url': 'product/25_Mousse_matcha_tuyet_trang.jpg',
    },
    {
        'sku': 'XMAS03',
        'ten': 'Tiramisu Cacao Hương Quế',
        'danh_muc': 'Tiramisu',
        'gia_co_ban': 330000,
        'mo_ta': 'Dựa trên nền Tiramisu mascarpone quen thuộc của tiệm, thêm chút hương quế ấm và cacao đậm vị cho tối mùa đông.',
        'hinh_anh_url': 'product/26_Tiramisu_cacao_huong_que.jpg',
    },
    {
        'sku': 'XMAS04',
        'ten': 'Bánh Kem Red Velvet Vòng Nguyệt Quế',
        'danh_muc': 'Bánh kem',
        'gia_co_ban': 400000,
        'mo_ta': 'Cốt red velvet đỏ nhung với kem cheese phết tay, trang trí vòng nguyệt quế đơn giản bằng hương thảo và quả mọng đỏ.',
        'hinh_anh_url': 'product/27_Banh_kem_red_velvet_vong_nguyet_que.jpg',
    },
]


def upgrade():
    op.get_bind().execute(
        sa.text(
            """
            INSERT INTO sanpham (
                sku, ten, danh_muc, gia_co_ban, mo_ta, hinh_anh_url,
                phu_hop_dip, dang_hoat_dong
            )
            VALUES (
                :sku, :ten, :danh_muc, :gia_co_ban, :mo_ta, :hinh_anh_url,
                ARRAY['holiday'], true
            )
            ON CONFLICT (sku) DO NOTHING
            """
        ),
        PRODUCTS,
    )


def downgrade():
    # Catalog records may have acquired inventory or order references.
    pass
