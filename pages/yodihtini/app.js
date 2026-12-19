/* 페이지: 플러스원(pages/yodihtini/index.html)   만든 사람: 김재호(yodihtini)
   맡은 기능: 플러스원 페이지(쓰는 API: GOOGLE BOOKS API, GOOGLE_BOOKS_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 내 사이트 README.md의 생성형 AI 사용 내역에 */

// HTML에 표시할 외부 데이터 안전 처리
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}

// API 검색 함수
async function searchBooks(query) {
    const key = getKey("GOOGLE_BOOKS_KEY");

    if (!key) {
        throw new Error("keys.js에 GOOGLE_BOOKS_KEY가 등록되지 않았습니다.");
    }

    const params = new URLSearchParams({
        q: query,
        langRestrict: "ja",
        printType: "books",
        maxResults: "20",
        key: key
    });

    const url =
        "https://www.googleapis.com/books/v1/volumes?" +
        params.toString();

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            "API 요청 실패: HTTP " + response.status
        );
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(
            data.error.message || "Google Books API 오류"
        );
    }

    return data.items || [];
}

// 검색 상태 표시
function setSearchState(element, type, message) {
    setState(element, type, message);
}

// 만화 카드 생성
function createBookCard(book) {
    const info = book.volumeInfo || {};

    const title = info.title || "제목 정보 없음";
    const authors = info.authors || [];
    const publisher = info.publisher || "출판사 정보 없음";
    const date = info.publishedDate || "발행일 정보 없음";
    const description = info.description || "작품 설명이 없습니다.";

    const image =
        info.imageLinks?.thumbnail ||
        info.imageLinks?.smallThumbnail ||
        "";

    const authorName = authors[0] || "";

    const card = document.createElement("article");
    card.className = "manga-card";

    const imageHTML = image
        ? `<img src="${escapeHTML(image)}"
               alt="${escapeHTML(title)} 표지"
               loading="lazy">`
        : `<div class="empty-image">이미지 없음</div>`;

    card.innerHTML = `
        ${imageHTML}
        <div class="manga-info">
            <h3>${escapeHTML(title)}</h3>

            <p>작가: ${escapeHTML(authors.join(", ") || "정보 없음")}</p>
            <p>출판사: ${escapeHTML(publisher)}</p>
            <p>출판일: ${escapeHTML(date)}</p>
            <p class="description">
                ${escapeHTML(description.replace(/<[^>]*>/g, " ").slice(0, 110))}
            </p>

            ${
                authorName
                    ? `<button class="author-button"
                        type="button"
                        data-author="${escapeHTML(authorName)}">
                        작가의 다른 작품 보기
                       </button>`
                    : `<p>작가 정보가 없어 다른 작품을 검색할 수 없습니다.</p>`
            }
        </div>
    `;

    return card;
}

// 검색 결과 화면에 출력
function displayBooks(books, container) {
    container.replaceChildren();

    books.forEach(function (book) {
        container.appendChild(createBookCard(book));
    });
}

// 만화 제목 검색
async function searchManga(title) {
    const result = document.getElementById("result");
    const status = document.getElementById("result-status");

    result.replaceChildren();

    setSearchState(status, "loading", "만화 정보를 검색하고 있습니다.");

    try {
        const books = await searchBooks("intitle:" + title);

        if (books.length === 0) {
            setSearchState(status, "empty", "검색 결과가 없습니다. 다른 제목으로 검색해 주세요.");
            return;
        }

        displayBooks(books, result);

        setSearchState(
            status,
            "done",
            "검색 결과 " + books.length + "건"
        );

    } catch (error) {
        setSearchState(
            status,
            "error",
            "검색에 실패했습니다. 이유: " + error.message
        );
    }
}

// 작가의 다른 작품 검색
async function searchAuthor(author) {
    const section = document.getElementById("author-section");
    const title = document.getElementById("author-title");
    const result = document.getElementById("author-result");

    section.hidden = false;

    title.textContent = author + " 작가의 다른 작품";

    result.replaceChildren();

    const status = document.getElementById("result-status");

    setSearchState(status, "loading", "작가의 다른 작품을 검색하고 있습니다.");

    try {
        const books = await searchBooks(
            'inauthor:"' + author + '"'
        );

        if (books.length === 0) {
            setSearchState(
                status,
                "empty",
                "해당 작가의 다른 작품을 찾지 못했습니다."
            );
            return;
        }

        displayBooks(books, result);

        setSearchState(
            status,
            "done",
            author + " 작가의 작품 " + books.length + "건을 찾았습니다."
        );

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        setSearchState(
            status,
            "error",
            "작품 검색 실패. 이유: " + error.message
        );
    }
}

// 검색 버튼 이벤트
document.getElementById("search-form").addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const input = document.getElementById("search-input");
        const keyword = input.value.trim();

        if (!keyword) {
            return;
        }

        document.getElementById("author-section").hidden = true;
        document.getElementById("author-result").replaceChildren();

        searchManga(keyword);
    }
);

// 작가 버튼 이벤트
document.addEventListener("click", function (event) {
    const button = event.target.closest(".author-button");

    if (!button) {
        return;
    }

    const author = button.dataset.author;

    if (author) {
        searchAuthor(author);
    }
});

// 첫 화면 상태
setSearchState(
    document.getElementById("result-status"),
    "done",
    "검색하고 싶은 일본 만화 제목을 입력해 주세요."
);
