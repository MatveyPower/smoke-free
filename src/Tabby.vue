<template>
  <svg class="cat" viewBox="0 0 180 170" aria-hidden="true">
    <ellipse cx="92" cy="155" rx="77" ry="10" fill="#163a3a" opacity=".23" />
    <g class="tail" fill="none" stroke-width="18">
      <path stroke="#b65c30" d="M114 144Q173 155 160 108" />
      <path stroke="#f59848" stroke-width="14" d="M114 143Q171 154 160 108" />
      <path stroke="#ffeed2" stroke-width="15" d="M162 118L160 108" />
    </g>
    <g stroke="#87452e" stroke-width="3">
      <path fill="#efa04f" d="M54 84Q6 159 56 154H120Q159 150 117 84Z" />
      <ellipse cx="87" cy="125" rx="31" ry="32" fill="#fff2d6" stroke="none" />
      <path
        fill="#fff3dc"
        d="M54 138Q39 159 65 157Q83 158 77 142M96 142Q89 158 110 157Q134 158 118 138"
      />
      <g class="head">
        <g class="ears" fill="#ffa652">
          <path
            d="M29 63Q18 7 28 7Q36 4 68 33M104 33Q140 1 146 8Q153 17 143 65"
          />
          <path
            fill="#ffb5a2"
            stroke="none"
            d="M36 50L32 18 58 38M113 38L140 18 137 52"
          />
        </g>
        <path
          fill="#ffad5c"
          d="M28 52Q41 26 86 26T144 52Q168 112 86 113T28 52Z"
        />
        <path
          fill="#fff3dc"
          stroke="none"
          d="M31 87Q42 75 62 77C81 79 76 60 86 60S92 79 110 77Q131 75 142 87Q130 112 86 111T31 87"
        />
        <path
          stroke="none"
          fill="#db7534"
          d="M63 31q9 31 10-2M80 28q6 38 12 0M99 29q2 33 10 2M29 57l17 6-20 1M145 57l-18 6 20 1"
        />
        <g fill="#40281f" stroke="none" class="eyes">
          <ellipse cx="58" cy="68" rx="7" ry="9" />
          <ellipse cx="114" cy="68" rx="7" ry="9" />
          <g fill="white">
            <circle cx="56" cy="65" r="2.6" />
            <circle cx="112" cy="65" r="2.6" />
          </g>
        </g>
        <path class="happy" d="M74 84q6 9 12 0 6 9 12 0" />
        <path class="sad" d="M77 92q9-8 18 0M48 56q11 0 16-8M108 48q5 8 16 8" />
        <path fill="#a54d40" stroke="none" d="M80 78q6-4 12 0l-6 7Z" />
        <path
          stroke-width="2"
          d="M39 81L12 78M39 87L15 91M133 81L160 78M133 87L157 91"
        />
        <g fill="#f49682" stroke="none">
          <ellipse cx="47" cy="80" rx="8" ry="4" />
          <ellipse cx="125" cy="80" rx="8" ry="4" />
        </g>
        <path
          class="sad tear"
          d="M114 75q-13 18 0 18t0-18"
          fill="#81dafa"
          stroke="#418bb7"
          stroke-width="1.5"
        />
      </g>
    </g>
    <path
      class="love"
      fill="#ed6455"
      stroke="white"
      stroke-width="2"
      d="M151 44C106 17 143 1 151 20C162 1 195 17 151 44"
    />
  </svg>
</template>
