import React from 'react'

const page = () => {
  return (
    <div><figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
  <img className="w-24 h-24 rounded-full mx-auto" src="/fgs.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Simple and Happy"
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Zeeshan King
      </div>
      <div>
        Automation expert
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page