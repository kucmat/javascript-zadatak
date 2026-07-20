const searchBar = document.getElementById('searchBar');
const headers = ['Artist', 'Song name'];
searchBar.addEventListener('input', async () => {
    const term = searchBar.value.trim();

    while(document.querySelector("#resultTable")) {
        const oldTable = document.querySelector("#resultTable");
        oldTable.remove();
    }
    if (!term) {
        message.textContent = "";
        return;
    }

    message.textContent = "Loading...";

    searchSongs()
        .then((results) => {
            const message = document.getElementById('message');
            if(!results) {
                message.innerText = 'No results';
                return;
            }
            
            message.innerText = '';
            const table = createTable(headers);
            for (row in results) {
                const tableRow = createRow([results[row].artist, results[row].songName]);
                table.appendChild(tableRow);
            }
            document.body.appendChild(table);

        }).catch(err => {
            message.innerText = err;
            console.error(err);
        });
});

async function searchSongs() {
    const itunesURL = `https://itunes.apple.com/search?term=${searchBar.value}&entity=song`;

    const response = await fetch(itunesURL);
    const responseJSON = await response.json();
    const mappedResponse = responseJSON.results.map(element => ({
        artist: element.artistName,
        songName: element.trackName
    }));
    return mappedResponse;
}


function createTable(headers) {
    let table = document.createElement('table');
    table.id = "resultTable";
    let headerRow = document.createElement('tr');

    for (head in headers) {
        let header = document.createElement('th');
        header.innerHTML = headers[head];
        headerRow.appendChild(header);
    }

    table.appendChild(headerRow);

    return table;
}

function createRow(cellData) {
    let newRow = document.createElement('tr');
    for (cellNum in cellData) {
        let cell = document.createElement('td');
        cell.innerHTML = cellData[cellNum];
        newRow.appendChild(cell);
    }
    return newRow;
}

