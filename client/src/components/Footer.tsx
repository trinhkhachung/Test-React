import React from 'react'
import "./index.scss"
import iconFB from "#/assets/images/homePage/Facebook.svg"
import zalo from "#/assets/images/homePage/Zalo.svg"
import yt from "#/assets/images/homePage/Youtube.svg"
import GG from "#/assets/images/homePage/GG Play.svg"
import AppST from "#/assets/images/homePage/App store.svg"
import CPR from "#/assets/images/homePage/Copyright.svg"

function Footer() {
    return (
        <div className='flex flex-col items-center justify-between py-[32px] footer-container'>
            <div className='flex gap-[40px] items-center'>
                <p>Chính sách</p>
                <p>Chính sách</p>
                <p>Chính sách</p>
                <p>Chính sách</p>
                <p>Chính sách</p>
            </div>

            <div className='mt-[40px] mb-[28px] flex gap-[40px]'>
                <div className='flex gap-[20px] items-center'>

                    <img src={iconFB} />
                    <img src={zalo} />
                    <img src={yt} />
                </div>
                <div className='flex gap-[20px] items-center'>
                    <img src={GG} />
                    <img src={AppST} />
                    <img src={CPR} />
                </div>
            </div>

            <div className='flex flex-col gap-[8px] items-center'>
                <p>Cơ quan chủ quản: BỘ VĂN HÓA, THỂ THAO VÀ DU LỊCH</p>
                <p>Bản quyền thuộc Trung tâm Chiếu phim Quốc gia.</p>
                <p>Giấy phép số: 224/GP- TTĐT ngày 31/8/2010 - Chịu trách nhiệm: Vũ Đức Tùng – Giám đốc.</p>
                <p>Địa chỉ: 87 Láng Hạ, Quận Ba Đình, Tp. Hà Nội - Điện thoại: 024.35141791</p>
                <p className='flex items-center gap-[4px]'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                        <path d="M7.16667 14.3333C3.21333 14.3333 0 11.12 0 7.16667C0 3.21333 3.21333 0 7.16667 0C11.12 0 14.3333 3.21333 14.3333 7.16667C14.3333 11.12 11.12 14.3333 7.16667 14.3333ZM7.16667 1C3.76667 1 1 3.76667 1 7.16667C1 10.5667 3.76667 13.3333 7.16667 13.3333C10.5667 13.3333 13.3333 10.5667 13.3333 7.16667C13.3333 3.76667 10.5667 1 7.16667 1Z" fill="white" />
                    </svg>
                    2023 By NCC - All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer