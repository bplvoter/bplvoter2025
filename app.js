let voters = [];
let currentPage = 1;
const pageSize = 50;

fetch("bplvoter2025.json")
.then(r => r.json())
.then(data => {

    voters = data;

    document.getElementById("count")
        .innerHTML =
        "Loaded " +
        voters.length.toLocaleString() +
        " voters";

});

document
.getElementById("searchBox")
.addEventListener("input", searchData);


document
.getElementById("searchType")
.addEventListener("change", searchData);

document
.getElementById("filterBox")
.addEventListener("input", searchData);

function searchData(){

    let q =
        document
        .getElementById("searchBox")
        .value
        .trim()
        .toLowerCase();

    let type =
        document
        .getElementById("searchType")
        .value;

    let filterQ =
    document
    .getElementById("filterBox")
    .value
    .trim()
    .toLowerCase();

    if(q.length < 2){

        document
        .getElementById("results")
        .innerHTML = "";

        return;
    }

    let matches;

    if(type === "all"){

        matches = voters.filter(v =>
            JSON.stringify(v)
            .toLowerCase()
            .includes(q)
        );

    }else{

        matches = voters.filter(v =>
            String(v[type] || "")
            .toLowerCase()
            .includes(q)
        );

    }

    if(filterQ){

    matches = matches.filter(v =>

        String(v.name || "").toLowerCase() === filterQ ||
        String(v.epic || "").toLowerCase() === filterQ ||
        String(v.house_no || "").toLowerCase() === filterQ ||
        String(v.father_name || "").toLowerCase() === filterQ ||
        String(v.gender || "").toLowerCase() === filterQ

    );

}


    let totalResults = matches.length;

    let start = (currentPage - 1) * pageSize;
    let end = start + pageSize;

    let pageMatches = matches.slice(start, end);

    let html = "";

    for(let v of pageMatches){

        html += `
        <div class="card">

            <div><span class="label">Name:</span> ${v.name || ""}</div>

            <div><span class="label">EPIC:</span> ${v.epic || ""}</div>

            <div><span class="label">Father Name:</span> ${v.father_name || ""}</div>

            <div><span class="label">House No:</span> ${v.house_no || ""}</div>

            <div><span class="label">Age:</span> ${v.age || ""}</div>

            <div><span class="label">Gender:</span> ${v.gender || ""}</div>

            <div><span class="label">PDF:</span> ${v.pdf_file}</div>

            <div><span class="label">Page:</span> ${v.page_no}</div>

        </div>
        `;
    }

    document
    .getElementById("count")
    .innerHTML =
    matches.length +
    " result(s)";

    document
    .getElementById("results")
    .innerHTML = html;

    let totalPages = Math.ceil(totalResults / pageSize);

let paginationHtml = "";

if(totalPages > 1){

    if(currentPage > 1){
        paginationHtml +=
        `<button onclick="changePage(${currentPage-1})">Previous</button> `;
    }

    paginationHtml +=
    ` Page ${currentPage} of ${totalPages} `;

    if(currentPage < totalPages){
        paginationHtml +=
        ` <button onclick="changePage(${currentPage+1})">Next</button>`;
    }
}

document.getElementById("pagination").innerHTML =
paginationHtml;


}

function changePage(page){

    currentPage = page;

    searchData();
}