function docStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (err) {
        return null;
    }
}

function luuStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (err) {
        
    }
}

function xoaStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (err) {
       
    }
}


const topNav = document.getElementById("top_nav");
const hamburgerBtn = document.getElementById("hamburger_btn");
const menuNav = document.getElementById("menu_nav");
const navLinks = document.querySelectorAll(".nav_link");
const btnLenDau = document.getElementById("btn_len_dau");

window.addEventListener("scroll", function () {
    if (window.scrollY > 40) {
        topNav.classList.add("scrolled");
    } else {
        topNav.classList.remove("scrolled");
    }

    if (window.scrollY > 350) {
        btnLenDau.classList.add("show");
    } else {
        btnLenDau.classList.remove("show");
    }
});

function dongMenuMobile() {
    menuNav.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
}

hamburgerBtn.addEventListener("click", function () {
    const dangMo = menuNav.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", dangMo);
    hamburgerBtn.setAttribute("aria-expanded", dangMo ? "true" : "false");
});

for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", dongMenuMobile);
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuNav.classList.contains("open")) {
        dongMenuMobile();
    }
});

btnLenDau.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


const sliderPage2 = document.getElementById("slider_page2");
const sliderTrack = document.getElementById("slider_track_page2");
const slides = document.querySelectorAll(".slide_item_page2");
const dots = document.querySelectorAll(".dot_page2");
const btnPrev = document.getElementById("btn_prev_page2");
const btnNext = document.getElementById("btn_next_page2");
const counterPage2 = document.getElementById("counter_page2");

let currentIndex = 0;
let totalSlide = slides.length;
let autoTimer = null;

function capNhatSlide() {
    sliderTrack.style.transform = "translateX(-" + currentIndex * 100 + "%)";
    counterPage2.textContent = (currentIndex + 1) + " / " + totalSlide;

    for (let i = 0; i < dots.length; i++) {
        if (i === currentIndex) {
            dots[i].classList.add("active");
            dots[i].setAttribute("aria-current", "true");
        } else {
            dots[i].classList.remove("active");
            dots[i].removeAttribute("aria-current");
        }
    }
}

function chuyenSlide(viTriMoi) {
    if (viTriMoi >= totalSlide) {
        currentIndex = 0;
    } else if (viTriMoi < 0) {
        currentIndex = totalSlide - 1;
    } else {
        currentIndex = viTriMoi;
    }
    capNhatSlide();
}

function batAutoSlide() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function () {
        chuyenSlide(currentIndex + 1);
    }, 5000);
}

btnNext.addEventListener("click", function () {
    chuyenSlide(currentIndex + 1);
    batAutoSlide();
});

btnPrev.addEventListener("click", function () {
    chuyenSlide(currentIndex - 1);
    batAutoSlide();
});

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        currentIndex = Number(this.dataset.slide);
        capNhatSlide();
        batAutoSlide();
    });
}

sliderPage2.addEventListener("mouseenter", function () {
    clearInterval(autoTimer);
});

sliderPage2.addEventListener("mouseleave", function () {
    batAutoSlide();
});

capNhatSlide();
batAutoSlide();

const filterButtons = document.querySelectorAll(".filter_btn_page3");
const listCardPage3 = document.querySelector(".list_card_page3");
const petCards = document.querySelectorAll(".card_page3");
const cardButtons = document.querySelectorAll(".card_btn_page3");
const selectLoaiThuCung = document.getElementById("loai_thu_cung");
const DANH_SACH_LOAI_HOP_LE = ["all", "hamster", "rabbit", "cat", "dog"];

function locThuCung(loaiChon) {
    if (DANH_SACH_LOAI_HOP_LE.indexOf(loaiChon) === -1) {
        loaiChon = "all";
    }

    for (let i = 0; i < filterButtons.length; i++) {
        if (filterButtons[i].dataset.loai === loaiChon) {
            filterButtons[i].classList.add("active");
            filterButtons[i].setAttribute("aria-pressed", "true");
        } else {
            filterButtons[i].classList.remove("active");
            filterButtons[i].setAttribute("aria-pressed", "false");
        }
    }

    for (let i = 0; i < petCards.length; i++) {
        if (loaiChon === "all" || petCards[i].dataset.loai === loaiChon) {
            petCards[i].style.display = "flex";
        } else {
            petCards[i].style.display = "none";
        }
    }

    if (loaiChon === "all") {
        listCardPage3.classList.remove("single_item");
    } else {
        listCardPage3.classList.add("single_item");
    }

    luuStorage("pawcare_bo_loc", loaiChon);
}

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        locThuCung(this.dataset.loai);
    });
}

let boLocCu = docStorage("pawcare_bo_loc");
if (boLocCu && DANH_SACH_LOAI_HOP_LE.indexOf(boLocCu) !== -1) {
    locThuCung(boLocCu);
}

for (let i = 0; i < cardButtons.length; i++) {
    cardButtons[i].addEventListener("click", function () {
        selectLoaiThuCung.value = this.dataset.chon;
        kiemTraLoai();
        document.getElementById("page6").scrollIntoView({ behavior: "smooth" });
        document.getElementById("ho_ten").focus({ preventScroll: true });
    });
}

const faqQuestions = document.querySelectorAll(".faq_question_page5");
const faqItems = document.querySelectorAll(".faq_item_page5");

for (let i = 0; i < faqQuestions.length; i++) {
    faqQuestions[i].addEventListener("click", function () {
        let itemHienTai = this.parentElement;
        let dangMo = itemHienTai.classList.contains("active");

        for (let j = 0; j < faqItems.length; j++) {
            faqItems[j].classList.remove("active");
            faqQuestions[j].setAttribute("aria-expanded", "false");
        }

        if (!dangMo) {
            itemHienTai.classList.add("active");
            this.setAttribute("aria-expanded", "true");
        }
    });
}

const formTuVan = document.getElementById("form_tu_van");
const inputHoTen = document.getElementById("ho_ten");
const inputEmail = document.getElementById("email");
const inputSDT = document.getElementById("so_dien_thoai");
const inputGhiChu = document.getElementById("ghi_chu");
const thongBao = document.getElementById("thong_bao_page6");
const btnDienLai = document.getElementById("btn_dien_lai");

const savedList = document.getElementById("saved_list_page6");
const savedCount = document.getElementById("saved_count_page6");
const btnXoaHet = document.getElementById("btn_xoa_het_page6");

const KEY_DANH_SACH = "pawcare_danh_sach";
const KEY_BAN_CUOI = "pawcare_ban_cuoi";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;

function hienLoi(input, idLoi, message) {
    const elLoi = document.getElementById(idLoi);
    elLoi.textContent = message;
    if (message !== "") {
        input.classList.add("input_loi");
        input.classList.remove("input_ok");
        return false;
    } else {
        input.classList.remove("input_loi");
        input.classList.add("input_ok");
        return true;
    }
}

function kiemTraHoTen() {
    let val = inputHoTen.value.trim();
    if (val === "") return hienLoi(inputHoTen,"loi_ho_ten","Vui lòng nhập họ tên");

    const nameRegex = /^[\p{L}\s]+$/u;
    if (!nameRegex.test(val)) {
        return hienLoi(inputHoTen, "loi_ho_ten", "Họ tên chỉ được chứa chữ cái và khoảng trắng");
    }

    return hienLoi(inputHoTen, "loi_ho_ten", "");
}

function kiemTraEmail() {
    let val = inputEmail.value.trim();
    if (val==="") {
        return hienLoi(inputEmail, "loi_email", "Vui lòng nhập email.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
        return hienLoi(inputEmail, "loi_email", "Email chưa đúng định dạng.");
    }
    return hienLoi(inputEmail, "loi_email", "");
}

function kiemTraSDT() {
    let val = inputSDT.value.trim().replace(/\s+/g, "");
    if (!val) {
        return hienLoi(inputSDT, "loi_so_dien_thoai", "Vui lòng nhập số điện thoại.");
    }

    val = val.replace(/[\s.-]/g, "");

    const phoneRegex = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
    if (!phoneRegex.test(val)) {
        return hienLoi(inputSDT, "loi_so_dien_thoai", "Số điện thoại Việt Nam chưa hợp lệ (10 số).");
    }
    return hienLoi(inputSDT, "loi_so_dien_thoai", "");
}

function kiemTraLoai() {
    if (selectLoaiThuCung.value === "") {
        return hienLoi(selectLoaiThuCung, "loi_loai", "Vui lòng chọn loài thú cưng.");
    }
    return hienLoi(selectLoaiThuCung, "loi_loai", "");
}

function kiemTraGhiChu() {
    let val = inputGhiChu.value.trim();
    if (val === "") {
        return hienLoi(inputGhiChu, "loi_ghi_chu", "Vui lòng nhập nội dung cần tư vấn.");
    }
    if (val.length < 10) {
        return hienLoi(inputGhiChu, "loi_ghi_chu", "Nội dung cần ít nhất 10 ký tự.");
    }
    return hienLoi(inputGhiChu, "loi_ghi_chu", "");
}

function hienThongBao(loai, text) {
    thongBao.className = "thong_bao_page6 " + loai;
    thongBao.textContent = text;
}

inputHoTen.addEventListener("blur", kiemTraHoTen);
inputEmail.addEventListener("blur", kiemTraEmail);
inputSDT.addEventListener("blur", kiemTraSDT);
selectLoaiThuCung.addEventListener("change", kiemTraLoai);
inputGhiChu.addEventListener("blur", kiemTraGhiChu);

inputHoTen.addEventListener("input", function () {
    if (this.classList.contains("input_loi")) kiemTraHoTen();
});
inputEmail.addEventListener("input", function () {
    if (this.classList.contains("input_loi")) kiemTraEmail();
});
inputSDT.addEventListener("input", function () {
    if (this.classList.contains("input_loi")) kiemTraSDT();
});
inputGhiChu.addEventListener("input", function () {
    if (this.classList.contains("input_loi")) kiemTraGhiChu();
});

function layDanhSachLuu() {
    let duLieu = docStorage(KEY_DANH_SACH);
    if (!duLieu) {
        return [];
    }
    try {
        let parsed = JSON.parse(duLieu);
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        return [];
    }
}

function luuDanhSach(arr) {
    luuStorage(KEY_DANH_SACH, JSON.stringify(arr));
}

function veDanhSachLuu() {
    let ds = layDanhSachLuu();
    savedCount.textContent = ds.length;
    savedList.innerHTML = "";

    if (ds.length === 0) {
        btnXoaHet.style.display = "none";
        savedList.innerHTML = '<div class="saved_empty_page6">Chưa có yêu cầu nào được lưu.</div>';
        return;
    }

    btnXoaHet.style.display = "block";

    for (let i = 0; i < ds.length; i++) {
        let item = ds[i];
        let card = document.createElement("div");
        card.className = "saved_item_page6";

        let top = document.createElement("div");
        top.className = "saved_item_top_page6";

        let tag = document.createElement("span");
        tag.className = "saved_pet_tag_page6";
        tag.textContent = item.loai;

        let nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "btn_xoa_muc_page6";
        nutXoa.textContent = "Xóa";
        nutXoa.addEventListener("click", function () {
            xoaMotMuc(item.id);
        });

        top.appendChild(tag);
        top.appendChild(nutXoa);

        let ten = document.createElement("strong");
        ten.textContent = item.hoTen;

        let lienHe = document.createElement("div");
        lienHe.textContent = item.sdt + " · " + item.email;

        let noiDung = document.createElement("div");
        noiDung.textContent = item.ghiChu;

        let thoiGian = document.createElement("small");
        thoiGian.textContent = "Lưu lúc: " + item.thoiGian;

        card.appendChild(top);
        card.appendChild(ten);
        card.appendChild(lienHe);
        card.appendChild(noiDung);
        card.appendChild(thoiGian);

        savedList.appendChild(card);
    }
}

function xoaMotMuc(idCanXoa) {
    let ds = layDanhSachLuu();
    let dsMoi = ds.filter(function (item) {
        return item.id !== idCanXoa;
    });
    luuDanhSach(dsMoi);
    veDanhSachLuu();
}

formTuVan.addEventListener("submit", function (event) {
    event.preventDefault();

    let ok1 = kiemTraHoTen();
    let ok2 = kiemTraEmail();
    let ok3 = kiemTraSDT();
    let ok4 = kiemTraLoai();
    let ok5 = kiemTraGhiChu();

    if (!ok1 || !ok2 || !ok3 || !ok4 || !ok5) {
        hienThongBao("loi", "Vui lòng kiểm tra lại các ô đang báo lỗi.");
        return;
    }

    let yeuCauMoi = {
        id: Date.now(),
        hoTen: inputHoTen.value.trim(),
        email: inputEmail.value.trim(),
        sdt: inputSDT.value.trim().replace(/\s+/g, ""),
        loai: selectLoaiThuCung.value,
        ghiChu: inputGhiChu.value.trim(),
        thoiGian: new Date().toLocaleString("vi-VN")
    };

    let ds = layDanhSachLuu();
    ds.unshift(yeuCauMoi);
    luuDanhSach(ds);
    luuStorage(KEY_BAN_CUOI, JSON.stringify(yeuCauMoi));

    veDanhSachLuu();
    formTuVan.reset();
    inputHoTen.classList.remove("input_ok", "input_loi");
    inputEmail.classList.remove("input_ok", "input_loi");
    inputSDT.classList.remove("input_ok", "input_loi");
    selectLoaiThuCung.classList.remove("input_ok", "input_loi");
    inputGhiChu.classList.remove("input_ok", "input_loi");

    hienThongBao("ok", "Đã gửi và lưu yêu cầu tư vấn cho " + yeuCauMoi.loai + "!");
});

btnDienLai.addEventListener("click", function () {
    let banCuoi = docStorage(KEY_BAN_CUOI);
    if (!banCuoi) {
        hienThongBao("loi", "Chưa có dữ liệu lần gửi trước.");
        return;
    }
    try {
        let obj = JSON.parse(banCuoi);
        inputHoTen.value = obj.hoTen || "";
        inputEmail.value = obj.email || "";
        inputSDT.value = obj.sdt || "";
        selectLoaiThuCung.value = obj.loai || "";
        inputGhiChu.value = obj.ghiChu || "";
        kiemTraHoTen();
        kiemTraEmail();
        kiemTraSDT();
        kiemTraLoai();
        kiemTraGhiChu();
        hienThongBao("ok", "Đã điền lại thông tin từ lần gửi trước.");
    } catch (err) {
        hienThongBao("loi", "Không thể đọc dữ liệu lần gửi trước.");
    }
});

btnXoaHet.addEventListener("click", function () {
    xoaStorage(KEY_DANH_SACH);
    veDanhSachLuu();
    hienThongBao("ok", "Đã xóa tất cả lịch đã lưu.");
});

veDanhSachLuu();
