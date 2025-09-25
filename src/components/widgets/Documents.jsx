import React from 'react'

const docs = [
  { title: 'Class A 1st semester result', date: '01 Aug, 09:20AM' },
  { title: 'Kelvin college application', date: '01 Aug, 04:20PM' },
  { title: 'Class E attendance sheet', date: '01 Oct, 08:20AM' },
]

export default function Documents() {
  return (
    <div className="widget">
      <div className="widget-header">
        <h3>Documents</h3>
        <a href="#" className="see-all">See all</a>
      </div>
      <ul className="doc-list">
        {docs.map((d) => (
          <li key={d.title} className="doc-item">
            <div className="file-icn">📄</div>
            <div className="detail">
              <div className="title">{d.title}</div>
              <div className="sub">{d.date}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
