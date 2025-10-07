

export function StatsCards({title, icon, childern,value}){
return(
    <div className="bg-white p-6 
                    rounded-2xl shadow-md 
                    flex flex-col gap-4 
                    h-auto w-full md:h-[8rem]
                    justify-items-center
                    py-1
                    "
                    >
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        <p className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center 
                      text-lg sm:text-xl rounded-full ">
          {icon}
        </p>
        <h4 className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-medium text-black">
          {title}
        </h4>
      </div>

      {/* Bottom: Value (centered) */}
      <div className="mt-1 flex justify-center">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-black">
          {value}
        </p>
      </div>
    </div>
   
)
}