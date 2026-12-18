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

let startTime = Date.now();

Promise.all([promise1(), promise1(), promise1()])
  .then((result) => {
    let totalTime = (Date.now() - startTime) / 1000;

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
