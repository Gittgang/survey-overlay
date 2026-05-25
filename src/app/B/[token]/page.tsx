"use client";

import { use } from "react";
import { useMemo, useState } from "react";

const bookings = {
  "4F2A91": {
    customer: "Sarah",
  },

  "8T4P22": {
    customer: "James",
  },
};

export default function BookingPage({
  params,
}: {
  params: Promise<{
    token: string;
  }>;
}) {

  const { token } = use(params);

  const booking =
    bookings[token as keyof typeof bookings];

  if (!booking) {
    return (
      <main className="min-h-screen bg-[#0d1d5c] flex items-center justify-center text-white">
        Invalid booking link
      </main>
    );
  }

  const today = new Date();

  const dates = useMemo(() => {
    return Array.from(
      { length: 14 },

      (_, i) => {

        const d =
          new Date();

        d.setDate(
          today.getDate() + i
        );

        return {

          id:
            d.toISOString(),

          day:
            d.toLocaleDateString(
              "en-AU",

              {
                weekday:
                  "short",
              }
            ),

          date:
            d.getDate(),

        };

      }

    );

  }, []);

  const [
    selectedDay,

    setSelectedDay,

  ] =
  useState(
    dates[0].id
  );

  const [
    selectedTime,

    setSelectedTime,

  ] =
  useState(
    "10:00 AM"
  );

  const times = [

    "9:00 AM",

    "10:00 AM",

    "11:00 AM",

    "12:00 PM",

    "1:00 PM",

    "2:00 PM",

    "3:00 PM",

    "4:00 PM",

  ];

  return (

<main className="min-h-screen bg-[#0d1d5c] flex items-center justify-center p-6">

<div className="w-full max-w-md bg-white rounded-[36px] overflow-hidden shadow-2xl">

<div className="bg-white px-8 py-8 flex justify-center items-center">

<img
src="/images/logo.png"
className="h-12 w-auto object-contain"
/>

</div>

<div className="px-6 pb-6">

<div className="text-center mb-8">

<h1 className="text-4xl font-bold text-[#0d1d5c] mb-4 leading-tight">

Hello {booking.customer}

</h1>

<p className="text-gray-500 max-w-[280px] mx-auto">

Choose a preferred date and available appointment time.

</p>

</div>

<div className="mb-8">

<div className="flex gap-3 overflow-x-auto pb-3">

{

dates.map(

(item)=>(

<button

key={
item.id
}

onClick={()=>

setSelectedDay(
item.id
)

}

className={`

min-w-[72px]

h-24

rounded-2xl

border

transition

flex

flex-col

justify-center

items-center

${

selectedDay
===

item.id

?

"bg-[#0d1d5c] text-white"

:

"bg-white"

}

`}

>

<span
className="
text-xs
mb-2
"
>

{item.day}

</span>

<span
className="
text-2xl
font-bold
"
>

{item.date}

</span>

</button>

)

)

}

</div>

</div>

<div className="mb-8">

<h2
className="
text-center
text-[#0d1d5c]
text-xl
font-semibold
mb-5
"
>

Available Times

</h2>

<div
className="
grid
grid-cols-2
gap-4
"
>

{

times.map(

(time)=>(

<button

key={
time
}

onClick={()=>

setSelectedTime(
time
)

}

className={`

rounded-2xl

py-5

text-sm

font-semibold

transition

border

${

selectedTime
===

time

?

"bg-[#0d1d5c] text-white"

:

"bg-white"

}

`}

>

{time}

</button>

)

)

}

</div>

</div>

<button

className="
w-full
bg-[#0d1d5c]
text-white
py-5
rounded-2xl
text-lg
font-semibold
"

>

Confirm Appointment

</button>

</div>

</div>

</main>

);

}