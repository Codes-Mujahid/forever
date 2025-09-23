const Title = ({text1, text2}) => {
  return (
    <div className="text-2xl sm:text-3xl flex items-center gap-3 mb-2">
        <p className="text-gray-500 font-medium">{text1} <span className="text-gray-700">{text2}</span></p>
        <div className="hidden sm:block w-12 bg-gray-700 h-[2px]"></div>
    </div>
  )
}

export default Title