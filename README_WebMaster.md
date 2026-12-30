# README_WebMaster

README_WebMaster에서는 홈페이지 전반의 관리, Survey 등록·관리, Poster 등록 방법을 안내합니다.  

## 주의 사항

등록·관리 과정에서 입력한 값들은 홈페이지 및 repository에 표시됩니다.  
입력된 값들은 홈페이지 및 repository 주소를 아는 모든 사용자들에 의해 열람/다운로드가 가능합니다.  
민감한 정보/자료 등록 및 업로드 시 주의해주시기 바랍니다.  
등록·관리에 앞서, 관리자에게 repository 편집 권한을 요청하시기 바랍니다.  

## README 관리

홈페이지 관리 과정에서 새로운 기능 추가 등이 있는 경우, 기존 README 파일 또는 신규 README 파일을 생성하여 해당 기능 및 사용 방법에 대한 정보를 남겨주시기 바랍니다.  
Event page에 관한 설명은 [README_Lecturer.md](README_Lecturer.md), Online Meeting page에 관한 설명은 [README_OnlineMeeting.md](README_OnlineMeeting.md), Series에 관한 설명은 [README_Series.md](README_Series.md)에 정리되어 있습니다.  
신규 README 파일을 생성하는 경우, [README.md](README.md) 파일에 해당 파일의 경로를 추가하여 repository의 README에 해당 파일이 표시되도록 관리합니다.  

## Survey 등록·관리

Home 화면에 노출되는 Survey의 기본 항목들은 Subscription, Registration, Presurvey 총 3가지 입니다.  
다른 설문 조사들이 필요하다면, docs/_data/surveys.yml 파일을 수정하여 새로운 설문 조사들을 등록·관리할 수 있습니다.  
Survey 기본 항목들의 역할은 다음과 같습니다.  

- Subscription: JCP Newsletter 구독 신청 (JCP Newsletter와 관련한 상세 사항들은 기존 organizer에게 문의해주시기 바랍니다.)  
- Registration: 강연 참석 여부 설문 조사  (강연 일자 및 장소 확정 시, 관리자가 설정하여 게시합니다.)
- Presurvey: 강연 진행을 위한 사전 설문 조사 (Speaker의 요청이 있는 경우 진행. Speaker가 항목을 준비하고, 관리자가 설정하여 게시합니다.)  

각 Survey의 정보는 docs/_data/surveys.yml 파일을 수정하여 등록·관리할 수 있습니다.  

```yml
- name: "Registration" # 설문 조사 이름 
  topic: "topic_01" # Optional: 안내 문구를 위한 설정값
  url: "https://your.google.forms.link" # 설문 조사 링크(Google forms 등)
  enabled: false # 설문 조사 진행 여부 (true/false)
```

Home 화면에 표시되는 Survey의 순서는 docs/_data/surveys.yml 파일에 입력된 순서를 따릅니다.  

name은 설문 조사의 이름으로, 해당 설정값이 Home 화면의 설문조사 단추 위에 표시됩니다.  
url은 설문 조사 참여 링크로, Google forms 등의 설문 조사 링크를 입력합니다.  
enabled는 설문 조사 진행 여부를 설정하는 항목으로, true면 Home 화면의 단추가 활성화되고, false면 단추가 비활성화 됩니다.  
topic은 안내 문구를 위한 설정값으로, topic이 입력되어 있고 enabled: true 인 경우, 아래와 같은 안내 문구가 Home 화면의 단추 하단에 표시됩니다.  

✅ (name) for (topic) is now open.  

위 문구는 docs/_includes/surveys.html 파일의 아래 부분을 수정하여 조정할 수 있습니다.  

```html
{%- if has_notes == 1 -%}
  <div class="survey-notes" role="status" aria-live="polite">
    {%- for b in site.data.surveys -%}
      {%- assign is_on = b.enabled | default: false -%}
      {%- assign topic_str = b.topic | default: '' | strip -%}
      {%- if is_on and topic_str != '' -%}
        <p class="survey-note">✅ <strong>{{ b.name }}</strong> for <strong>{{ topic_str }}</strong> is now open.</p>
      {%- endif -%}
    {%- endfor -%}
  </div>
{%- endif -%}
```

## Poster 등록·관리

Home 화면에 표시되는 Poster는 docs/assets 디렉토리 및 하위 디렉토리에 존재하는 pdf와 이미지 파일 중, 이름이 poster 또는 이와 유사한 파일을 자동으로 색인하여 표시합니다.  
Poster 등록·관리를 위해서는, 해당 디렉토리 및 하위 디렉토리에 존재하는 기존 poster 파일을 수정하거나, 기존 파일 제거 후 신규 파일을 업로드 합니다.  

pdf 파일은 파일의 첫 페이지를 이미지로 랜더링하여 표시하고, 해당 이미지를 클릭하면 pdf 파일을 새 탭에 엽니다.  
따라서, pdf 파일의 첫 페이지를 poster 이미지로, 이후 페이지에 해당 행사의 상세 정보를 포함하는 방식으로 활용할 수 있습니다.  

Poster 파일이 여러개 존재하는 경우, 확장자를 우선하여 선택됩니다.  
pdf 파일이 우선 선택되며, 이미지 확장자들 사이에는 동등한 우선 순위를 갖습니다.  
같은 확장자들 사이에서는 파일 이름이 정확하게 poster인 파일이 우선 순위를 갖습니다.  
오류 발생 방지를 위해, Home 화면에 표시하고자 하는 파일의 이름을 poster로, 이전 자료의 이름은 이와는 다른 이름으로 설정해두는 것을 권장합니다.  

Poster로 등록 가능한 파일 확장자는 docs/_includes/poster.html 파일의 두 번째 줄에 표시된 확장자들을 참고하세요.  

## Organizers 등록·관리

Home 화면에 표시되는 Organizers는 docs/_data/organizers.yml 파일을 수정하여 등록·관리할 수 있습니다.  

```yml
- name: "organizer name"
  affiliation: "organizer affiliation"
  start_date: "2025-08-22"
  end_date: "present"
```

활동 시작일과 종료일은 start_date, end_date에 "YYYY-MM-DD" 형식으로 입력합니다.  
현재 활동 중이면 end_date: "present"로 설정하고, 활동을 마쳤다면 end_date: "2026-12-25"처럼 종료일을 입력합니다.  
두 값이 모두 입력되면 2025.08.22 – Present 또는 2025.08.22 – 2026.12.25 형식으로 표시됩니다.  
한쪽이라도 비어 있으면 기간을 표시하지 않습니다.  

명단이 표시되는 순서는 docs/_data/organizers.yml 파일에 입력된 순서를 따릅니다.  
활동 중인 organizer는 활동 시작일이 이른 순서로, 활동을 마친 organizer는 활동 중인 organizer 뒤에 활동 시작일이 이른 순서로 정렬해두는 것을 권장합니다.  
각 범주 안에서의 정렬 순서에는 정해진 기준이 없으나, 소속 기관 순서, 이름의 가나다 또는 abc 순서, 혹은 특정 proposal 등에서의 표기된 순서를 따를 수 있습니다.  

동일한 방식으로, Special Thanks 등록·관리를 수행할 수 있습니다.  
단, Special Thanks에 대해서는 활동 시작일과 종료일을 설정할 수 없습니다.  

## Host 등록·관리

Home 화면에 표시되는 Host는 docs/_data/hosts.yml 파일을 수정하여 등록·관리할 수 있습니다.  

```yml
- name: "host name"
  logo: "/assets/img/hosts/host_logo.png"
  url: "https://host.webpage.com"
```

Host를 등록하는 경우, docs/index.md 파일 내에 원하는 위치에 {% include hosts.html %} 를 추가하시기 바랍니다.  

logo: "" 항목에 로고 이미지가 등록되어 있다면, 해당 로고 이미지만 표시됩니다.  
로고 이미지가 등록되어 있지 않다면, name: "" 항목의 이름이 표시됩니다.  
표시되는 순서는 로고 이미지가 등록된 Host -> 로고 이미지가 등록되지 않은 Host이며, 로고 이미지는 한 줄로 나열하고, Host 이름은 한 줄에 하나씩 표시됩니다.  
로고 이미지 및 Host 이름 안에서의 순서는 docs/_data/hosts.yml 파일에 입력된 순서를 따릅니다.  

url: "" 항목에 Host의 웹 페이지 url을 등록할 수 있습니다.  
url이 등록된 경우, 로고 이미지 또는 Host 이름을 클릭하여 해당 url을 새 탭에 열 수 있습니다.  
url이 없는 경우, url: "" 항목을 완전하게 삭제하여 의도하지 않은 페이지로 연결되지 않도록 합니다.  

표시 방식의 세부 설정은 docs/_includes/hosts.html 파일을 수정하여 조정할 수 있습니다.  

## 홈페이지 기초 설정·관리

홈페이지의 기초 설정들은 docs/_config.yml 파일에 입력되어 있습니다.  

```yml
title: Site Title # 홈페이지의 이름
description: Site description # 홈페이지의 짧은 설명 (카카오톡 등으로 링크를 공유할 때 표시됩니다.)
lang: en
baseurl: /repo_name # GitHub Repository 이름을 입력합니다.
url: https://org_name.github.io # org_name 부분에 Organization 이름을 입력합니다.
markdown: kramdown
theme: null
timezone: Asia/Seoul
safe: true
whitelist:
- jekyll-seo-tag
plugins:
- jekyll-seo-tag
#- jekyll-sitemap
kramdown:
  input: GFM
  hard_wrap: false
future: true
nav:
- name: Home
  url: /
- name: Series
  url: /series/
- name: Schedule
  url: /schedule/
- name: Lecturers
  url: /lecturers/
- name: Materials
  url: /materials/
- name: Online Meeting
  url: /online/
collections:
  series:
    output: true
    permalink: /series/:slug/
  events:
    output: true
    permalink: /events/:slug/
  online:
    output: true
    permalink: /online/:slug/
nav_next_label: Upcoming Event
```

사이트 자체 레이아웃과 CSS를 사용하므로 theme: null을 유지합니다.  
GitHub Pages의 기본 테마를 켜면 테마 CSS가 사이트 CSS와 같은 경로에 생성될 수 있습니다.  

신규 페이지 추가 시, nav: 하위 항목에 해당 페이지의 name 및 url을 추가합니다. (개별 페이지 설정·관리 (기초)를 참고하세요.)  
홈페이지 상단 네비게이션 바에 표시되는 각 페이지 순서는, nav에 설정된 순서를 따릅니다.  
Upcoming Event는 항상 두 번째 위치에 표시되며, 필요시 docs/_includes/header.html을 수정하여 조정할 수 있습니다.  

## favicon 등록·관리

favicon은 페이지 방문 시, 웹 브라우저의 탭 항목에 표시되는 작은 아이콘입니다.  
아이콘 이미지(.png)는 docs/assets/favicon에 업로드 합니다.  
기본 설정된 파일 이름 이외의 파일 이름을 사용하는 경우, docs/_includes/head.html 파일의 아래 부분을 적절하게 수정합니다.  

```html
<link rel="icon" type="image/png" sizes="16x16" href="{{ '/assets/favicon/favicon_16.png' | relative_url }}">
<link rel="icon" type="image/png" sizes="32x32" href="{{ '/assets/favicon/favicon_32.png' | relative_url }}">
<link rel="manifest" href="{{ '/assets/favicon/site.webmanifest' | relative_url }}">
<link rel="apple-touch-icon" href="{{ '/assets/favicon/favicon_180.png' | relative_url }}">
```

설치형 웹 앱 아이콘은 site.webmanifest에 등록합니다.  

기본 설정된 favicon은 ${e^-}{e^+}\to{\mu^-}{\mu^+}$ 과정의 Feynman diagram을 Weinberg angle만큼 돌린 그림입니다.  

## footer 설정·관리

footer는 각 페이지 하단에 © something · something again 형태로 표시되는 문구입니다.  
docs/_includes/footer.html 파일을 수정하여 표시되는 문구를 설정·관리할 수 있습니다.  

## 개별 페이지 설정·관리 (기초)

기본 설정된 페이지는 Home, Upcoming Event, Series, Schedule, Lecturers, Materials, Online Meeting 총 7가지 입니다.  
Upcoming Event를 제외한 각 페이지들은 docs/ 디렉토리의 각 .md 파일에서 설정·관리할 수 있습니다. (Home 페이지는 index.md 파일에서 설정·관리)  

Upcoming Event의 경우, 등록된 일정 중 가장 가까운 일정(당일을 포함)의 상세 페이지를 자동으로 표시합니다.  
기초적인 페이지 설정·관리는 markdown 문법을 따라 파일을 작성·수정하여 할 수 있습니다.  
필요 시 동일한 디렉토리에 신규 .md 파일을 생성하고, docs/_config.yml 파일을 수정하여 신규 페이지를 등록할 수 있습니다.  

## Upcoming banner 등록·관리

Upcoming Event 페이지 표시와 동일한 메커니즘으로, Home 페이지에 자동으로 Upcoming banner가 생성됩니다.  
이 banner는 docs/_events 디렉토리에 존재하는 해당 event의 .md 파일에 hero image가 설정되어 있어야 정상적으로 표시되며, 동일 이미지를 사용하여 자동으로 banner를 만듭니다.  

Banner는 기본적으로 최상단에 "Upcoming Event" 문구를 표시하고, event의 .md 파일에서 title, location, date, speaker를 순서대로 읽어들여 표시합니다.  
Banner에 표시되는 항목들의 세부 설정은 docs/_includes/upcoming.html을 수정하여 변경할 수 있습니다.  

## 페이지 레이아웃 설정·관리

각 페이지들의 기본 레이아웃은 docs/_layouts 디렉토리의 default.html, event.html, online.html, series.html 파일에 설정되어 있습니다.  
모든 페이지들은 default.html의 레이아웃을 따르며, 각 Event, Online Meeting, Series의 상세 페이지는 각각 event.html, online.html, series.html을 추가적으로 따릅니다.  
필요 시 해당 파일들을 적절히 수정하여 사용하거나, 신규 레이아웃 파일을 추가하여 사용할 수 있습니다.  

## Series 등록·관리

Series는 docs/_series 디렉토리의 .md 파일로 관리합니다.  
Series별 캘린더 자료는 docs/_series/programs 디렉토리의 .yml 파일로 관리합니다.  
등록 형식, 기간 분류, 행사 연결, 캘린더 작성 및 색상 설정은 [Series guide](README_Series.md)를 참고하세요.  

## 단추 스타일

콘텐츠 영역의 단추는 docs/assets/css/style.css의 공통 .btn 스타일을 사용합니다.  
행사 상세 페이지와 Materials의 자료 링크도 같은 스타일을 사용하며, 작은 단추에는 small 클래스를 추가합니다.  
좁은 화면에서 표시되는 상단 Menu 단추는 .nav-toggle 스타일을 사용합니다.  

| 상태 | 표시 |
| --- | --- |
| 선택된 단추 | 강조색 배경과 흰 글자 |
| 선택 가능한 단추 | 기본 배경과 강조색 글자·테두리 |
| 비활성 단추 | 회색 배경과 낮은 불투명도; 클릭 불가 |

선택 상태는 aria-selected 또는 aria-pressed로, 펼침 상태는 aria-expanded로 지정합니다.  
현재 행사 페이지는 aria-current="page"로 지정하며, disabled 클래스를 붙이지 않습니다.  
비활성 상태는 disabled 속성, disabled 클래스 또는 aria-disabled="true"로 지정하며 선택·펼침 색상보다 우선합니다.  
클릭 가능한 .btn 단추에는 공통 hover, 누르는 동안의 색상 변화와 키보드 포커스 표시를 적용합니다.  
