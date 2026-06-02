'use client'

import { useState } from 'react'
import Image from 'next/image'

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

export default function SurveyPage(){

const[
step,
setStep
]=useState(0)

const[
answers,
setAnswers
]=useState<Record<number,string>>({})

const[
complete,
setComplete
]=useState(false)

function saveAnswer(
answer:string
){

const updated={

...answers,

[step]:
answer

}

setAnswers(
updated
)

const finished=

step===QUESTIONS.length-1

if(
finished
){

console.log(
updated
)

setComplete(
true
)

return

}

setStep(
prev=>
prev+1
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

const current=
QUESTIONS[
step
]

const progress=

(
(step+1)
/QUESTIONS.length
)
*100

if(
complete
){

return(

<div className="min-h-screen bg-[#14236E] flex items-center justify-center p-6">

<div className="bg-white rounded-[40px] p-10 max-w-md text-center">

<Image
src="/Images/logo.png"
alt=""
width={420}
height={90}
className="mx-auto mb-8"
/>

<h1 className="text-[#14236E] text-[34px] font-bold">

Application Complete

</h1>

</div>

</div>

)

}

return(

<div className="min-h-screen bg-[#14236E] flex items-center justify-center p-6">

<div className="bg-white rounded-[40px] p-10 max-w-md w-full">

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

step>0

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
"

>

←

</button>

}

<div className="flex-1">

<div className="text-center mb-4">

Question {
step+1
}

of {
QUESTIONS.length
}

</div>

<div className="bg-gray-200 h-[8px] rounded-full">

<div

className="
bg-[#14236E]
h-full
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

<h1 className="text-center text-[42px] font-bold mt-10 mb-10">

{
current.question
}

</h1>

{

current.text

?

(

<input

onKeyDown={(e)=>{

if(
e.key==='Enter'
){

saveAnswer(
e.currentTarget.value
)

}

}}

className="
w-full
rounded-[20px]
border
p-6
text-center
"

/>

)

:

(

<div className="space-y-4">

{

current.answers?.map(

a=>(

<button

key={
a
}

onClick={()=>
saveAnswer(
a
)
}

className="
w-full
border
rounded-[20px]
p-6
"

>

{
a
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