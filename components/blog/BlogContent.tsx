import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Renders the small Markdown subset the journal is written in: ### and ####
 * headings, paragraphs, "- " and "1. " lists, > notes, --- rules, | tables,
 * and inline **bold**, *italic* and [links](/path). Internal links use
 * next/link so readers (and Google) move between articles and products.
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g

function inline(text: string, keyBase: string): ReactNode[] {
  return text.split(INLINE).filter(Boolean).map((part, i) => {
    const key = `${keyBase}-${i}`
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key} className="font-semibold text-ink">{part.slice(2, -2)}</strong>
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const [, label, href] = link
      if (href.startsWith('/')) {
        return <Link key={key} href={href} className="text-green underline underline-offset-2 hover:text-green-2">{label}</Link>
      }
      return <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-green underline underline-offset-2">{label}</a>
    }
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

const isList = (lines: string[], re: RegExp) => lines.length > 0 && lines.every(l => re.test(l))

export function BlogContent({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\s*\n/).map(b => b.trim()).filter(Boolean)

  return (
    <div className="max-w-none text-ink-2 leading-[1.88] space-y-5">
      {blocks.map((block, index) => {
        const key = `b${index}`
        const lines = block.split('\n').map(l => l.trim()).filter(Boolean)

        if (block.startsWith('#### ')) {
          return <h4 key={key} className="font-serif text-xl text-green font-normal mt-6 mb-2">{inline(block.slice(5), key)}</h4>
        }
        if (block.startsWith('### ')) {
          return <h2 key={key} className="font-serif text-2xl text-ink font-normal mt-9 mb-3 border-b border-ivory-3 pb-2">{inline(block.slice(4), key)}</h2>
        }
        if (/^-{3,}$/.test(block)) {
          return <hr key={key} className="border-ivory-3 my-8" />
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote key={key} className="border-l-4 border-green-4 bg-green-6 p-4 rounded-r-lg text-green-2 text-[.95rem] my-4">
              {inline(lines.map(l => l.replace(/^>\s?/, '')).join(' '), key)}
            </blockquote>
          )
        }
        if (lines[0].startsWith('|') && lines.length >= 2) {
          // Drop the |---|---| separator row; every other row is cells.
          const rows = lines
            .filter(l => !/^\|?[\s:|-]+\|?$/.test(l))
            .map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
          const [head, ...body] = rows
          return (
            <div key={key} className="overflow-x-auto my-4">
              <table className="w-full text-[.9rem] border-collapse">
                <thead>
                  <tr>{head.map((c, i) => <th key={i} className="text-left font-medium text-ink bg-ivory-2 border border-ivory-3 px-3 py-2">{inline(c, `${key}h${i}`)}</th>)}</tr>
                </thead>
                <tbody>
                  {body.map((r, ri) => (
                    <tr key={ri}>{r.map((c, ci) => <td key={ci} className="border border-ivory-3 px-3 py-2 align-top">{inline(c, `${key}r${ri}c${ci}`)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        if (isList(lines, /^[-*] /)) {
          return (
            <ul key={key} className="list-disc pl-6 space-y-2 text-[.96rem]">
              {lines.map((l, i) => <li key={i}>{inline(l.slice(2), `${key}-${i}`)}</li>)}
            </ul>
          )
        }
        if (isList(lines, /^\d+\. /)) {
          return (
            <ol key={key} className="list-decimal pl-6 space-y-2 text-[.96rem]">
              {lines.map((l, i) => <li key={i}>{inline(l.replace(/^\d+\.\s/, ''), `${key}-${i}`)}</li>)}
            </ol>
          )
        }
        // A heading line followed by a list in the same block, e.g. "**Tip:**\n- a\n- b"
        const firstList = lines.findIndex(l => /^([-*]|\d+\.) /.test(l))
        if (firstList > 0 && lines.slice(firstList).every(l => /^([-*]|\d+\.) /.test(l))) {
          const ordered = /^\d+\. /.test(lines[firstList])
          const items = lines.slice(firstList).map((l, i) => <li key={i}>{inline(l.replace(/^([-*]|\d+\.)\s/, ''), `${key}-${i}`)}</li>)
          return (
            <div key={key}>
              <p className="text-[.96rem] text-ink-2 mb-2">{inline(lines.slice(0, firstList).join(' '), key)}</p>
              {ordered
                ? <ol className="list-decimal pl-6 space-y-2 text-[.96rem]">{items}</ol>
                : <ul className="list-disc pl-6 space-y-2 text-[.96rem]">{items}</ul>}
            </div>
          )
        }
        return <p key={key} className="text-[.96rem] text-ink-2">{inline(lines.join(' '), key)}</p>
      })}
    </div>
  )
}
