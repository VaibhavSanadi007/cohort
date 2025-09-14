const Caption = () => {
  return (
    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col  ">
            <h2 className="text-[#0d141c] tracking-light text-[28px] font-bold leading-tight px-4 text-left pb-3 pt-5">Generate Captions</h2>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
             
              <div className="bg-red-100 h-100 w-100">
                
              </div>
            </div>
            <div className="flex px-4 py-3 justify-start">
              <label htmlFor="fileinput" className="bg-purple-500 text-neutral-50 xl:py-2 xl:px-4 rounded active:scale-95">
             <input type="file" name="" id="fileinput" className="hidden" />
                upload image
              </label>
            </div>
          </div>
          <div className="layout-content-container flex flex-col w-[360px]">
            <h2 className="text-[#0d141c] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Generated Captions</h2>
            <div className="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div className="flex flex-col justify-center">
                <p className="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">Caption 1: Innovative product design</p>
                <p className="text-[#49739c] text-sm font-normal leading-normal line-clamp-2">This caption is perfect for showcasing your product's features.</p>
              </div>
              <div className="shrink-0">
                <div className="text-[#0d141c] flex size-7 items-center justify-center" data-icon="Copy" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div className="flex flex-col justify-center">
                <p className="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">Caption 2: Exceptional customer service</p>
                <p className="text-[#49739c] text-sm font-normal leading-normal line-clamp-2">Use this caption to highlight the benefits of your service.</p>
              </div>
              <div className="shrink-0">
                <div className="text-[#0d141c] flex size-7 items-center justify-center" data-icon="Copy" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div className="flex flex-col justify-center">
                <p className="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">Caption 3: Captivating content creation</p>
                <p className="text-[#49739c] text-sm font-normal leading-normal line-clamp-2">A catchy caption to grab attention and increase engagement.</p>
              </div>
              <div className="shrink-0">
                <div className="text-[#0d141c] flex size-7 items-center justify-center" data-icon="Copy" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div className="flex flex-col justify-center">
                <p className="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">Caption 4: Exclusive deals and discounts</p>
                <p className="text-[#49739c] text-sm font-normal leading-normal line-clamp-2">Ideal for promoting a special offer or discount.</p>
              </div>
              <div className="shrink-0">
                <div className="text-[#0d141c] flex size-7 items-center justify-center" data-icon="Copy" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div className="flex flex-col justify-center">
                <p className="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">Caption 5: Real user success stories</p>
                <p className="text-[#49739c] text-sm font-normal leading-normal line-clamp-2">Perfect for sharing user testimonials and success stories.</p>
              </div>
              <div className="shrink-0">
                <div className="text-[#0d141c] flex size-7 items-center justify-center" data-icon="Copy" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>  
  )
}
export default Caption