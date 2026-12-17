window.onload = () => {
  document.getElementById("button").onclick = () => {
    window.YaAuthSuggest.init(
      {
        client_id: "30f6573cd78c450eab81cd8459fb56e7",
        response_type: "token",
        redirect_uri: "https://oauth-master-class-rho.vercel.app/token.html",
      },
      "https://oauth-master-class-rho.vercel.app",
      {
        view: "button",
        parentId: "buttonContainer",
        buttonSize: "m",
        buttonView: "main",
        buttonTheme: "light",
        buttonBorderRadius: "0",
        buttonIcon: "ya",
      }
    )
      .then(({ handler }) => handler())
.then(async (data) => {
  const result = await fetchYandexData(data.access_token);

  authorize(result);

  console.log(result, data);
})
.catch((error) => console.log("Что-то пошло не так: ", error));
  };
};
