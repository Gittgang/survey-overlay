'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Response = {
  id: string
  token: string | null
  question: string
  answer: string
  question_order: number
}

export default function Admin() {
  const [rows, setRows] = useState<Response[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase
      .from('survey_responses')
      .select('*')
      .order('question_order')

    setRows(data || [])
    setLoading(false)
  }

  const applicants = useMemo(() => {
    const grouped: Record<string, Response[]> = {}

    rows.forEach((r) => {
      const key = r.token || 'Unknown'

      if (!grouped[key]) {
        grouped[key] = []
      }

      grouped[key].push(r)
    })

    return Object.entries(grouped)
      .map(([token, responses]) => ({
        token,
        responses,

        state:
          responses.find(
            (x) =>
              x.question_order === 1
          )?.answer || '-',

        suburb:
          responses.find(
            (x) =>
              x.question_order === 2
          )?.answer || '-',

        income:
          responses.find(
            (x) =>
              x.question_order === 4
          )?.answer || '-',

        completed:
          responses.length >= 7,
      }))
      .filter((a) =>
        JSON.stringify(a)
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      )
  }, [rows, search])

  const total =
    applicants.length

  const completed =
    applicants.filter(
      (x) =>
        x.completed
    ).length

  const rate =
    total
      ? Math.round(
          (completed /
            total) *
            100
        )
      : 0

  function exportCSV() {
    const csv = [
      [
        'Token',
        'Question',
        'Answer',
      ],
    ]

    applicants.forEach((a) => {
      a.responses.forEach((r) => {
        csv.push([
          a.token || '',
          r.question,
          r.answer,
        ])
      })
    })

    const content = csv
      .map((x) =>
        x.join(',')
      )
      .join('\n')

    const blob =
      new Blob([content])

    const url =
      URL.createObjectURL(
        blob
      )

    const link =
      document.createElement(
        'a'
      )

    link.href = url

    link.download =
      'survey.csv'

    link.click()
  }

  if (loading) {
    return (
      <div className="p-20">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">

      <div className="max-w-[1600px] mx-auto p-10">

        {/* LOGO */}

        <div className="flex justify-center mb-20">

          <img
            src="/Images/logo.png"
            alt="logo"
            className="
            h-[64px]
            object-contain
            "
          />

        </div>

        {/* HEADER */}

        <div className="flex justify-between items-center mb-10">

          <h1
            className="
            text-[#14236E]
            text-[56px]
            font-bold
            "
          >

            Survey Dashboard

          </h1>

          <div className="flex gap-4">

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }

              placeholder="Search"

              className="
              w-[320px]
              h-[58px]
              rounded-[18px]
              bg-[#F5F5F5]
              px-6
              outline-none
              "
            />

            <button
              onClick={
                exportCSV
              }

              className="
              px-8
              rounded-[18px]
              bg-[#14236E]
              text-white
              "
            >

              Export CSV

            </button>

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-3 gap-8 mb-10">

          {[
            [
              'Applications',
              total,
            ],

            [
              'Completed',
              completed,
            ],

            [
              'Completion %',
              `${rate}%`,
            ],
          ].map(
            (
              stat
            ) => (

              <div
                key={
                  stat[0]
                }

                className="
                bg-[#F7F7F7]
                rounded-[30px]
                p-8
                "
              >

                <div className="text-gray-500">

                  {stat[0]}

                </div>

                <div className="text-6xl font-bold">

                  {stat[1]}

                </div>

              </div>

            )
          )}

        </div>

        {/* APPLICANTS */}

        <div className="space-y-8">

          {applicants.map(
            (
              a
            ) => (

              <div
                key={
                  a.token
                }

                className="
                bg-[#F7F7F7]
                rounded-[30px]
                p-10
                "
              >

                <button
                  className="
                  w-full
                  text-left
                  "

                  onClick={() =>
                    setOpen(
                      open ===
                        a.token
                        ? null
                        : a.token
                    )
                  }
                >

                  <h2
                    className="
                    text-[#14236E]
                    text-4xl
                    font-bold
                    mb-6
                    "
                  >

                    Applicant {a.token}

                  </h2>

                  <div className="space-y-3">

                    <div>
                      📍 {a.state}
                    </div>

                    <div>
                      📍 {a.suburb}
                    </div>

                    <div>
                      💰 {a.income}
                    </div>

                    <div>

                      {a.completed
                        ? '🟢 Completed'
                        : '🟠 In Progress'}

                    </div>

                  </div>

                </button>

                {open ===
                  a.token && (

                  <div className="mt-10">

                    {a.responses.map(
                      (
                        r
                      ) => (

                        <div
                          key={
                            r.id
                          }

                          className="
                          border-b
                          py-5
                          "
                        >

                          <div className="font-bold">

                            Question{' '}
                            {
                              r.question_order
                            }

                          </div>

                          <div>

                            {
                              r.question
                            }

                          </div>

                          <div className="text-[#14236E] font-bold">

                            {
                              r.answer
                            }

                          </div>

                        </div>

                      )
                    )}

                  </div>

                )}

              </div>

            )
          )}

        </div>

      </div>

    </div>
  )
}