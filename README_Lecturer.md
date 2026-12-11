# README_Lecturer

README_Lecturer에서는 Lecturer, Event, Material 등록·관리 방법을 안내합니다.  

## 주의 사항

등록·관리 과정에서 입력한 값들은 홈페이지 및 repository에 표시됩니다.  
입력된 값들은 홈페이지 및 repository 주소를 아는 모든 사용자들에 의해 열람/다운로드가 가능합니다.  
민감한 정보/자료 등록 및 업로드 시 주의해주시기 바랍니다.  
등록·관리에 앞서, 관리자에게 repository 편집 권한을 요청하시기 바랍니다.  

## Lecturer 등록·관리

Lecturer 정보는 docs/_data/lecturers.yml 파일을 수정하여 등록·관리할 수 있습니다.  
해당 파일에 등록한 정보는, 홈페이지의 Lecturers 페이지에 게시되게 됩니다.  

```yml
- name: "John Doe"
  affiliation: "your affiliation"
  email: "your_email@google.com"
  date: 2025-08-22
  intro: "your intro" # Optional: 간단한 자기 소개를 입력해주세요.
  photo: "/assets/img/lecturers/your_img.png" # Optional: 해당 란을 비워두면 (""), 기본 이미지가 사용됩니다.
```

date는 강의 날짜로 설정해주시기 바랍니다.  
photo 등록을 위해서는 docs/assets/img/lecturers 디렉토리에 사진을 업로드하고, photo: "" 값을 올바르게 수정해주시기 바랍니다.  
Lecturers 페이지에 게시되는 순서는, 각 년도 안에서 date 순서로 정렬되어 표시됩니다.  

## Event 등록·관리

Event는 docs/_events 디렉토리에 .md 파일을 생성·수정하여 등록·관리할 수 있습니다.  
.md 파일의 이름은 event 상세 페이지의 주소로 표시됩니다. (예: lecture 01.md 파일의 event 상세 페이지 주소는 https://.../events/lecture-01)  
관리의 용이성을 위해, 파일 이름은 통일된 규칙으로 작성하는 것을 권장합니다.  

```yml
---
layout: event # 이 항목은 수정하지 않습니다.
event_id: "25-12-TITLE" # Materials 페이지의 강연 카드와 Event를 연결하는 고유값
title: "YOUR_TITLE"
date: 2025-12-25 01:23 +0900
location: "EVENT LOCATION" # Schedule 페이지에서 표시되는 주소
speaker: "EVENT Speakers"
address: "Chungnam National University, 99 Daehak-ro, Yuseong-gu, Daejeon 34134, Korea" # 상세 페이지에서 표시되는 주소
series: "Student Lecture" # 해당 Series 문서의 series_id와 같은 값을 입력합니다.
overview: > # 상세 페이지에서 표시되는 Overview. Lecture/Special Talk에 대해 간단하게 기술해주세요.
  Brief overview for Lecture/Special talk: Your_TITLE 
timetable: # timetable은 아래와 같은 형태로 기술됩니다.
  - time: "09:00"
    title: "Opening Remarks"
    speaker: "Chair_1"
  - time: "09:30"
    title: "Lecture 1: Introduction"
    speaker: "Lecturer_1"
    material_id: "material_1" # Optional: Material 등록·관리에서 설명합니다.
  - time: "10:30"
    title: "Break"
    speaker: ""
  - time: "11:00"
    title: "Lecture 2: Something"
    speaker: "Lecturer_2"
    material_id: "material_2"
  - time: "12:00"
    title: "Lunch"
    speaker: ""
  - time: "16:00"
    title: "Lecture 3: Something Again"
    speaker: "Lecturer_3"
    material_id:
      - "material_3"
      - "supplements_1"
      - "supplements_2"
  - time: "17:00"
    title: "Discussion"
    speaker: ""
map_embed: > # 상세 페이지에 표시되는 지도. src="" 부분에 구글 지도에서 원하는 위치를 찍고, 공유-지도 퍼가기-src="" 부분의 링크를 복사하여 붙여넣습니다.
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1606.3149986890949!2d127.34389919160189!3d36.36974017722345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35654bee63320a8f%3A0x70e438ccb2656aa8!2z7Lap64Ko64yA7ZWZ6rWQIOuMgOuNley6oO2NvOyKpA!5e0!3m2!1sko!2skr!4v1758033402650!5m2!1sko!2skr"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
participants: # 참가자 명단을 생성합니다. 이름-소속의 표 형태로 표시되며, 소속 기준 정렬 후 이름 기준 정렬하여 순서대로 표시됩니다. 참가자 명단 표시를 원하지 않는다면, 아래의 각 항목을 완전하게 삭제하여 "Participants" section이 생성되지 않도록 합니다.
  - name: Panthera Pardus
    affiliation: Jeonbuk National University
  - name: Equus Ferus Caballus
    affiliation: Chungnam National University
  - name: Larus Canus
    affiliation: Pusan National University
photos: # 사진 위치를 아래와 같이 나열합니다. 만약 photo가 없다면, 아래의 각 항목을 완전하게 삭제하여 "Photo" section이 생성되지 않도록 합니다.
  - "assets/img/photos/photo1.jpg"
  - "assets/img/photos/photo2.jpg"
hero: # 상세 페이지 상단에 표시되는 이미지와 문구를 지정합니다.
  image: "/assets/img/heros/lecture/your_hero.png" # 이미지가 등록되어 있지 않으면, 아래의 텍스트 설정과 무관하게 페이지 상단에 이미지·문구가 출력되지 않습니다.
  credit: "ESO/S. Brunier" # Optional: hero image의 출처를 표기합니다.
  credit_url: "https://www.eso.org/public/images/eso0932a/" # Optional: hero image 출처의 url을 입력합니다.
  license: "CC BY 4.0" # Optional: hero image에 적용되는 라이선스를 표기합니다.
  license_url: "https://creativecommons.org/licenses/by/4.0/" # Optional: hero image에 적용되는 라이선스 url을 입력합니다.
  lines: # 각 문구는 입력 순서에 맞춰 상단->하단 순서로 표시됩니다.
    - text: "YOUR TITLE"
      style: title # 사용 가능한 style은 title, subtitle, text, note, overline 입니다.
    - text: "Speakers"
      style: subtitle
    - text: "2025.00.00 (Sat)"
      style: text
---
```

hero 설정을 위해서는 docs/assets/img/heros/lecture 디렉토리에 사진을 업로드하고, image: "" 값을 올바르게 수정해주시기 바랍니다.  
가급적 hero 항목을 완전히 설정해주시고, 적절한 image가 없는 경우 /assets/img/heros/lecture/lecture_default.jpg를 사용해주시기 바랍니다.  
사용한 hero image의 출처 및 라이선스는 credit, credit_url, license, license_url 항목들을 입력하여 표시할 수 있습니다.

Materials 페이지에 강연 카드를 등록하기 위해서는, event_id를 다른 Event와 중복되지 않는 값으로 입력해주시기 바랍니다.  
Material 정보에 동일한 event_id를 입력하면 강연 카드의 title이 해당 Event 상세 페이지로 연결되며, Event의 hero image가 카드 상단의 배경으로 자동 표시됩니다.  

하나의 Event에 여러 강연 카드가 연결되는 경우에는 각 강연 정보에 동일한 event_id를 사용할 수 있습니다.  
docs/_events 디렉토리에 .md 파일이 생성되면, Schedule 페이지에 일정 등록 및 상세 페이지가 생성됩니다.  

series에는 연결할 Series의 series_id를 입력합니다.  
Schedule의 Series 셀을 클릭하면 해당 Series 상세 페이지로 이동하고, 나머지 행 영역을 클릭하면 Event 상세 페이지로 이동합니다.  
기본적으로 학생 강연은 Student Lecture, 초청 강연은 Invited Lecture 입니다.  

Series의 등록, 기간 및 라벨 색상 설정 방법은 [Series guide](README_Series.md)를 참고하세요.  
Schedule 페이지에는 date 값을 기준으로 정렬된 순서로 일정이 표시되며, 각 일정을 클릭하여 상세 페이지에 접근할 수 있습니다.  

.md 파일에 입력된 date 값을 기준으로, 페이지 방문 시점에서 같거나 미래의 일정 중, 가장 가까운 일정이 Upcoming Event 페이지에 자동으로 표시됩니다.  
Upcoming Event 페이지에 표시되는 일정의 banner가 자동으로 Home 페이지에 생성되어 표시됩니다.  
Banner는 hero 항목에 설정된 image와 동일한 image를 사용하며, image가 설정되어 있어야 정상적으로 표시됩니다.  

## Material 등록·관리

Material은 docs/assets/materials 디렉토리에 자료 파일을 업로드하고, docs/_data/materials.yml 파일을 수정하여 등록·관리할 수 있습니다.  

1. 등록하고자 하는 자료 파일을 docs/assets/materials 디렉토리에 업로드합니다. (관리의 용이성을 위해, 파일 이름은 통일된 규칙으로 작성하는 것을 권장합니다.)  
2. 해당 Event의 .md 파일에 다른 Event와 중복되지 않는 event_id를 입력합니다.  
3. docs/_data/materials.yml 파일을 열어 강연 정보와 해당 강연의 material 목록을 입력합니다.  

```yml
- lecture_id: "25-12-LecID-1" # 강연 카드를 구분하는 고유값
  event_id: "25-12-TITLE" # Event의 .md 파일에 입력한 event_id와 동일한 값
  title: "YOUR_TITLE (Lectur 1)" # 강연 카드에 표시되는 강연 주제
  speaker: "Lecturer 1" # 강연 카드에 표시되는 강연자
  date: 2025-12-25 09:30 +0900 # 강연 카드의 날짜 및 정렬 기준
  materials:
    - id: "material_1" # Event 상세 페이지의 material_id에서 사용하는 고유값
      title: "Note" # 강연 카드에 표시되는 자료명
      file: "/assets/materials/lecture_1_note.pdf"
    - id: "material_1_slides"
      title: "Slides"
      file: "/assets/materials/lecture_1_slides.pdf"

- lecture_id: "25-12-LecID-2"
  event_id: "25-12-TITLE" # 같은 Event에 속한 강연은 동일한 event_id 사용
  title: "YOUR_TITLE (Lectur 2)"
  speaker: "Lecturer 2"
  date: 2025-12-25 11:00 +0900
  materials:
    - id: "material_2"
      title: "Note" # 서로 다른 강연 카드에서는 동일한 자료명을 사용해도 됩니다.
      file: "/assets/materials/lecture_2_note.pdf"
```

Materials 페이지에는 각 강연의 materials 들이 포함된 강연별 카드가 표시됩니다.  
각 카드에는 date, title, speaker와 해당 강연의 material 목록이 표시되며, date를 기준으로 각 연도 안에서 과거에서 현재 순서로 정렬됩니다.  

date는 페이지에서 2025.12.25 (Thu) 형태로 표시됩니다.  
같은 날짜에 여러 강연이 있다면 정확한 정렬을 위해 강연 시작 시각과 +0900 시간대를 함께 입력해주시기 바랍니다.  

카드의 title을 클릭하면 event_id가 일치하는 Event 상세 페이지로 이동합니다.  
연결된 Event에 hero image가 설정되어 있다면 해당 image가 카드의 date, title, speaker 영역에 반투명 배경으로 자동 표시됩니다.  
event_id가 일치하지 않거나 Event에 존재하지 않으면 카드의 title 링크와 hero image가 생성되지 않으므로, 두 파일의 event_id가 정확히 일치하는지 확인해주시기 바랍니다.  

material의 title은 Materials 페이지에 표시되는 자료명으로, Note, Slides, Code, Notebook, Supplementary Material 등과 같이 간단하게 입력하는 것을 권장합니다.  
서로 다른 강연 카드에서는 동일한 material title을 사용할 수 있습니다.  

material을 구분하고 Event 상세 페이지와 연결할 때는 title이 아닌 id를 사용하므로, 각 material의 id는 전체 docs/_data/materials.yml 안에서 중복되지 않도록 입력해야 합니다.  
material의 id는 Event 등록·관리시 timetable 내의 material_id 설정에 사용되며, material의 id를 material_id에 입력하면 Event 상세 페이지 시간표에서 해당 파일이 해당 일정에 함께 표시됩니다.  

파일은 홈페이지 접속이 가능한 누구나 열람·다운로드 가능하므로, 열람을 제한하려면 pdf 파일에 비밀번호를 설정하는 등 별도의 조치를 취하시기 바랍니다.  
파일에 비밀번호를 설정하는 경우, Lecturer 정보 설정 시 email 항목을 작성하여 자료 열람을 위한 연락이 가능하도록 해주실 것을 강하게 권장드립니다.  
material_id는 다음의 두 가지 형태로 입력 가능합니다.  

```yml
---
- time: "12:00"
  title: "Lecture 1"
  speaker: "Lecturer_1"
  material_id: "material_1"
- time: "24:00"
  title: "Lecture 2"
  speaker: "Lecturer_2"
  material_id:
    - "material_2"
    - "supplements_1"
    - "supplements_2"
---
```

Lecture 1와 같은 형태의 material_id는 해당 일정의 자료가 하나일 때 사용합니다.  
등록된 자료는 Event의 상세 페이지 시간표에서 해당 일정에 click 버튼으로 표시됩니다.  

Lecture 2와 같은 형태의 material_id는 해당 일정의 자료가 다수일 때 사용합니다.  
등록된 자료는 Event의 상세 페이지 시간표에서 해당 일정에 M, S1, S2... 버튼으로 표시됩니다.  
표시되는 순서는 material_id에 입력된 순서로 표시되므로, 주 자료를 가장 앞에, 보조 자료들을 중요한 순서대로 뒤이어 입력하시기 바랍니다.  
