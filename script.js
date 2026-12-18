
let output = document.getElementById("output");

output.innerHTML = `<tr><td colspan="2">Loading...</td></tr>`;

function promise1() {
  return new Promise((resolve) => {
    let time = Math.floor(Math.random() * 3) + 1;

    setTimeout(() => {
      resolve(time);
    }, time * 1000);
  });
}

Promise.all([promise1(), promise1(), promise1()])
  .then((result) => {

    let totalTime = Math.max(...result);

    output.innerHTML = "";

    for (let i = 0; i < result.length; i++) {
      output.innerHTML += `
        <tr>
          <td>Promise ${i + 1}</td>
          <td>${result[i].toFixed(3)}</td>
        </tr>
      `;
    }

    output.innerHTML += `
      <tr>
        <td>Total</td>
        <td>${totalTime.toFixed(3)}</td>
      </tr>
    `;
  });


let output = document.getElementById("output");

output.innerHTML = `<tr><td colspan="2">Loading...</td></tr>`;

let startTime = Date.now();

let promise1 = new Promise((resolve) => {
  let time = Math.floor(Math.random() * 3) + 1;
  setTimeout(() => resolve(time), time * 1000);
});

let promise2 = new Promise((resolve) => {
  let time = Math.floor(Math.random() * 3) + 1;
  setTimeout(() => resolve(time), time * 1000);
});

let promise3 = new Promise((resolve) => {
  let time = Math.floor(Math.random() * 3) + 1;
  setTimeout(() => resolve(time), time * 1000);
});

Promise.all([promise1, promise2, promise3])
  .then((result) => {

    let totalTime = Math.max(...result);

    output.innerHTML = "";

    for (let i = 0; i < result.length; i++) {
      output.innerHTML += `
        <tr>
          <td>Promise ${i + 1}</td>
          <td>${result[i].toFixed(3)}</td>
        </tr>
      `;
    }

    output.innerHTML += `
      <tr>
        <td>Total</td>
        <td>${totalTime.toFixed(3)}</td>
      </tr>
    `;
  });
