let array = [];
let container = document.getElementById("array-container");
const delay = 600;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function setArray() {
    const input = document.getElementById("arrayInput").value;
    array = input.split(" ").map(Number);
    renderArray();
}

function renderArray(highlight = []) {
    container.innerHTML = "";
    array.forEach((value, index) => {
        const box = document.createElement("div");
        box.className = "box";
        box.innerText = value;

        if (highlight.includes(index)) {
            box.style.background = "red";
        }

        container.appendChild(box);
    });
}

/* -------- Bubble Sort -------- */
async function bubbleSort() {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            renderArray([j, j + 1]);
            await sleep(delay);

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                renderArray([j, j + 1]);
                await sleep(delay);
            }
        }
    }
    markSorted();
}

/* -------- Selection Sort -------- */
async function selectionSort() {
    for (let i = 0; i < array.length; i++) {
        let min = i;

        for (let j = i + 1; j < array.length; j++) {
            renderArray([min, j]);
            await sleep(delay);

            if (array[j] < array[min]) {
                min = j;
            }
        }

        [array[i], array[min]] = [array[min], array[i]];
        renderArray([i]);
        await sleep(delay);
    }
    markSorted();
}

/* -------- Insertion Sort -------- */
async function insertionSort() {
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            renderArray([j, j + 1]);
            await sleep(delay);

            array[j + 1] = array[j];
            j--;
        }

        array[j + 1] = key;
        renderArray([j + 1]);
        await sleep(delay);
    }
    markSorted();
}

/* -------- Merge Sort -------- */
async function mergeSortStart() {
    await mergeSort(0, array.length - 1);
    markSorted();
}

async function mergeSort(l, r) {
    if (l >= r) return;
    let m = Math.floor((l + r) / 2);
    await mergeSort(l, m);
    await mergeSort(m + 1, r);
    await merge(l, m, r);
}

async function merge(l, m, r) {
    let left = array.slice(l, m + 1);
    let right = array.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
        renderArray([k]);
        await sleep(delay);

        if (left[i] <= right[j]) {
            array[k++] = left[i++];
        } else {
            array[k++] = right[j++];
        }
        renderArray();
        await sleep(delay);
    }

    while (i < left.length) {
        array[k++] = left[i++];
        renderArray();
        await sleep(delay);
    }

    while (j < right.length) {
        array[k++] = right[j++];
        renderArray();
        await sleep(delay);
    }
}

function markSorted() {
    const boxes = document.getElementsByClassName("box");
    for (let box of boxes) {
        box.style.background = "green";
    }
}
