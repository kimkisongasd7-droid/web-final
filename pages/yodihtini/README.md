# 페이지 이름
- 한 줄 소개 : (만화정보를, 만화를 좋아하고 즐겨보는 독자들에게)
- 만든 사람 : yodihtini

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|GOOGLE BOOKS API|GOOGLE|https://www.googleapis.com/books/v1/volumes?|GOOGLE_BOOKS_KEY|GOOGLE BOOKS API, 2026. 12. 13.|
| | | | | |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "만든사람아이디", name: "페이지 이름" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- (GOOGLE, API 사용에 관한 Google 서비스 약관은 https://developer.google.com/books/terms.html에서 확인할 수 있습니다. Google은 사용자가 서비스 약관을 위반하고 Google의 위반 통지를 한 후 위반 사항을 시정하기 위한 조치를 취하지 않을 경우 API에 대한 사용자의 액세스를 정지합니다., google books api서 제공하는 이미지)
