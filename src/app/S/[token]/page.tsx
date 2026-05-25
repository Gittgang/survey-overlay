'use client'

import { use, useEffect, useState } from 'react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'

const QUESTIONS = [

{
question:'What state are you located in?',
answers:[
'Victoria',
'New South Wales',
'Queensland',
'Western Australia',
'South Australia',
'Tasmania',
'Northern Territory',
'ACT'
]
},

{
question:'What suburb are you based in?',
text:true
},

{
question:'How many days per week can you work?',
answers:[
'4–7 days',
'2–3 days',
'1 day or less'
]
},

{
question:'What are you aiming to earn per week?',
answers:[
'$1,200+',
'$600–$1,200',
'Less than $600'
]
},

{
question:'How soon can you start?',
answers:[
'Immediately',
'Within 1–2 weeks',
'Just exploring'
]
},

{
question:'Are you comfortable following a structured checklist for each job?',
answers:[
'Yes',
'Somewhat',
'No'
]
},

{
question:'Would you be comfortable communicating with clients professionally?',
answers:[
'Yes',
'Sometimes',
'No'
]
}

]

type Props = {
params: Promise<{
token:string
}>
}

export default function SurveyPage({
params
}:Props){

const {
token
}=use(params)

const [
step,
setStep
]=useState(0)

const [
answers,
setAnswers
]=useState<Record<number,string>>({})

const [
complete,
setComplete
]=useState(false)

const [
locked,
setLocked
]=useState(false)

const [
loading,
setLoading
]=useState(false)

useEffect(()=>{

restore()

},[])

async function restore(){

const local =
localStorage.getItem(
`survey-${token}`
)

if(local){

const saved =
JSON.parse(
local
)

setStep(

Math.min(
saved.step ?? 0,
QUESTIONS.length-1
)

)

setAnswers(
saved.answers ?? {}
)

}

const {
data
}=await supabase

.from(
'survey_responses'
)

.select(
'submitted'
)

.eq(
'token',
token
)

.eq(
'submitted',
true
)

.limit(
1
)

if(
data?.length
){

setLocked(
true
)

}

}

async function saveAnswer(
answer:string
){

if(
loading
)return

setLoading(
true
)

const updated = {

...answers,

[step]:
answer

}

setAnswers(
updated
)

localStorage.setItem(

`survey-${token}`,

JSON.stringify({

step:
step+1,

answers:
updated

})

)

await new Promise(
r=>
setTimeout(
r,
250
)
)

const finished =
step===
QUESTIONS.length-1

if(
finished
){

for(
let i=0;
i<
QUESTIONS.length;
i++
){

await supabase

.from(
'survey_responses'
)

.insert([

{

token,

question_order:
i+1,

question:
QUESTIONS[i].question,

answer:
updated[i],

submitted:
true,

completed_at:
new Date()

}

])

}

localStorage.removeItem(
`survey-${token}`
)

setComplete(
true
)

setLoading(
false
)

return

}

setStep(
prev=>
prev+1
)

setLoading(
false
)

}

function goBack(){

if(
step===0
)return

setStep(
prev=>
prev-1
)

}

const safeStep =

Math.min(
step,
QUESTIONS.length-1
)

const current =

QUESTIONS[
safeStep
]

const progress =

(
(
safeStep+1
)

/

QUESTIONS.length

)

*100

if(
locked
){

return(

<div className="min-h-screen bg-[#14236E] flex items-center justify-center p-6">

<div className="bg-white rounded-[40px] p-10 max-w-md w-full text-center">

<Image
src="/Images/logo.png"
alt=""
width={420}
height={90}
className="mx-auto mb-8"
/>

<h1 className="text-[#14236E] text-[34px] font-bold">

This application has already been completed.

</h1>

</div>

</div>

)

}

if(
complete
){

return(

<div className="min-h-screen bg-[#14236E] flex items-center justify-center p-6">

<div className="bg-white rounded-[40px] p-10 max-w-md w-full text-center">

<Image
src="/Images/logo.png"
alt=""
width={420}
height={90}
className="mx-auto mb-8"
/>

<h1 className="text-[#14236E] text-[38px] font-bold">

Application Complete

</h1>

</div>

</div>

)

}

return(

<div className="min-h-screen bg-[#14236E] flex items-center justify-center p-6">

<div className="bg-white rounded-[40px] p-10 max-w-md w-full transition-all duration-500">

<Image
src="/Images/logo.png"
alt=""
width={420}
height={90}
className="mx-auto"
/>

<div className="mt-10">

<div className="flex items-center gap-4">

{

safeStep>0

&&

<button

onClick={
goBack
}

className="
w-10
h-10
rounded-full
border
border-[#14236E]
text-[#14236E]
"

>

←

</button>

}

<div className="flex-1">

<div className="text-center text-[#14236E]/60 mb-4">

Question {safeStep+1} of {QUESTIONS.length}

</div>

<div className="bg-gray-200 h-[8px] rounded-full overflow-hidden">

<div

className="
bg-[#14236E]
h-full
transition-all
duration-700
"

style={{
width:
`${progress}%`
}}

></div>

</div>

</div>

</div>

</div>

<h1

className="
text-center
text-[#14236E]
text-[42px]
font-bold
mt-12
mb-10
"

>

{
current.question
}

</h1>

{

loading

?

(

<div className="text-center">

Saving…

</div>

)

:

current.text

?

(

<input

defaultValue={
answers[
safeStep
] || ''
}

autoFocus

className="
w-full
rounded-[20px]
border
p-6
text-center
"

onKeyDown={(e)=>{

if(
e.key==='Enter'
){

saveAnswer(
e.currentTarget.value
)

}

}}

 />

)

:

(

<div className="space-y-4">

{

current.answers?.map(

answer=>(

<button

key={
answer
}

onClick={()=>
saveAnswer(
answer
)
}

className={

`w-full
rounded-[20px]
border
p-6
transition

${
answers[
safeStep
]===answer

?

'bg-[#14236E] text-white'

:

''
}`

}

>

{
answer
}

</button>

)

)

}

</div>

)

}

</div>

</div>

)

}