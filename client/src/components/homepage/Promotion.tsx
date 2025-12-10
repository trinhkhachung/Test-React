import promotion from "#/assets/images/homePage/promotion.png"

function Promotion() {

    return (
        <div>
            <div className='movie-container mb-[32px]'>
                <div className='mb-[16px] flex justify-between items-center'>
                    <div className='gap-[8px] flex items-center'>
                        <p className='title-movie-col-right'>Khuyến mãi</p>
                    </div>
                    <p className='view-all-movieshowing'>Xem tất cả</p>
                </div>

                <div className='flex flex-col gap-[30px]'>
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                </div>
            </div>

            <div className='movie-container'>
                <div className='mb-[24px] flex justify-between items-center'>
                    <div className='gap-[8px] flex items-center'>
                        <p className='title-movie-col-right'>Sự kiện</p>
                    </div>
                    <p className='view-all-movieshowing'>Xem tất cả</p>
                </div>

                <div className='flex flex-col gap-[30px]'>
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                    <img src={promotion} alt="promotion" className="w-full rounded-lg mb-3" />
                </div>
            </div>
        </div>

    )
}

export default Promotion