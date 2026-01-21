import { newsItems } from '@/lib/content'

export function NewsCard() {
  return (
    <>
      {newsItems.map(item => (
        <div key={item.id} className="card">
          <div className="text-gray-400 text-xs mb-2">{item.date}</div>
          <h3 className="text-lg font-bold mb-2">{item.title}</h3>
          <p className="text-gray-300 text-sm mb-4">{item.body}</p>
          <div className="flex gap-2">
            <button className="button ghost text-xs">Share</button>
            <a href={item.link} className="pill text-xs">Read</a>
          </div>
        </div>
      ))}
    </>
  )
}
