!(function () {
  function handleClick(event) {
    const actionValue = event.currentTarget.getAttribute("data-action");
    const clientId = new URLSearchParams(window.location.search).get(
      "client_id"
    );

    sendRequest(r, {
      additionalData: getAdditionalData(),
      action: actionValue,
      client_id: clientId,
    })
      .then(() => {
        const urlMap = {
          neg1: "",
        };
        if (urlMap[actionValue]) {
          const newTab = window.open(urlMap[actionValue], "_blank");
          if (newTab) {
            newTab.focus();
          } else {
            console.error("Возможно, всплывающие окна заблокированы");
          }
        } else {
          console.error("Неизвестное действие:", actionValue);
        }
      })
      .catch(() => {
        console.error("Ошибка при отправке данных на сервер");
        window.location.href = "https://go.halvacard.ru/halvabonus/error";
      });
  }

  function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    params.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }

  function getAdditionalData() {
    return {
      url: window.location.href,
      cookie: window.document.cookie,
      qsParams: getQueryParams(),
    };
  }

  function handleResponse(response) {
    return response
      .json()
      .then((data) =>
        response.ok ? Promise.resolve(data) : Promise.reject(data)
      )
      .catch((error) => Promise.reject(error));
  }

  function sendRequest(url, data) {
    return fetch(url, {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse);
  }

  const r = "https://api-app.sovcombank.ru/v1/halvabonus";

  (function () {
    const params = getQueryParams();

    Array.from(document.querySelectorAll('[class^="d"]')).forEach((element) => {
      element.textContent = params[element.className] || "";
    });

    Array.from(document.querySelectorAll('a[class^="u"]')).forEach(
      (element) => {
        element.href = params[element.className] || "";
      }
    );

    Array.from(document.querySelectorAll('[class^="img"]')).forEach(
      (element) => {
        element.src = params[element.className] || "";

        element.onerror = function () {
          console.error(`Не удалось загрузить изображение: ${element.src}`);
          element.src =
            "https://omail.su/images/69efa7d51b607a9e62b5da60e108696e.png";
        };
        element.style.display = "block";
      }
    );
  })();

  Array.from(document.querySelectorAll("[data-action]")).forEach((element) => {
    element.addEventListener("click", handleClick);
  });

  sendRequest(r, { additionalData: getAdditionalData(), action: "visit" });
})();

function compactEncryptParams(params) {
  const json_str = JSON.stringify(params);
  const compressed = pako.deflate(json_str);
  const encoded = btoa(String.fromCharCode.apply(null, compressed))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return encoded;
}

function decryptParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const encryptedData = urlParams.get("data");

  if (encryptedData) {
    try {
      const decoded = atob(encryptedData.replace(/-/g, "+").replace(/_/g, "/"));
      const charCodes = decoded.split("").map((c) => c.charCodeAt(0));
      const decompressed = pako.inflate(new Uint8Array(charCodes));
      const params = JSON.parse(new TextDecoder().decode(decompressed));

      console.log("Decrypted params:", params);

      [
        "d1",
        "d2",
        "d3",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8",
        "d9",
        "d10",
        "d11",
        "d12",
        "d13",
        "d14",
        "d15",
        "d16",
        "d17",
        "d18",
        "d19",
        "d20",
        "d21",
        "d22",
        "d23",
        "d24",
        "d25",
        "d26",
        "d27",
        "d28",
        "d29",
        "d30",
        "d31",
        "d32",
        "d33",
        "d34",
        "d35",
        "d36",
        "d37",
        "d38",
        "d39",
        "d40",
      ].forEach((key) => {
        const element = document.querySelector(`.${key}`);
        if (element && params[key]) {
          element.textContent = params[key];
          console.log(`Set ${key} to:`, params[key]);
        }
      });

      [
        "u1",
        "u2",
        "u3",
        "u4",
        "u5",
        "u6",
        "u7",
        "u8",
        "u9",
        "u10",
        "u14",
        "u15",
        "u16",
        "u17",
        "u18",
        "u19",
      ].forEach((key) => {
        const element = document.querySelector(`.${key}`);
        if (element && params[key]) {
          element.href = params[key];
          console.log(`Set ${key} href to:`, params[key]);
        }
      });

      ["img1", "img2", "img3", "img4"].forEach((key) => {
        const element = document.querySelector(`.${key}`);
        if (element && params[key]) {
          element.src = params[key];
          console.log(`Set ${key} src to:`, params[key]);
          element.onerror = function () {
            console.error(`Failed to load image: ${params[key]}`);
            this.src =
              "https://omail.su/images/69efa7d51b607a9e62b5da60e108696e.png";
          };
          element.style.display = "block";
        }
      });
    } catch (error) {
      console.error("Error decrypting parameters:", error);
    }
  }
}

window.addEventListener("DOMContentLoaded", decryptParams);

function toggleDescription(descriptionId) {
  var description = document.getElementById(descriptionId);
  if (description.style.display === "none") {
    description.style.display = "block";
  } else {
    description.style.display = "none";
  }
}
