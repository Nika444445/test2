<h1>Форма регистрации</h1>
    <div class="container">
      <div class="row">
        <form method="post" action="" name="form_reg" id="form_reg">
          <div class="mb-3">
            <label for="nickname" class="form-label">Ваш никнейм</label>
            <input
              type="text"
              class="form-control"
              id="nickname"
              name="nickname"
              aria-describedby="nicknameHelp"
            />
            <!-- <div id="nicknameHelp" class="form-text">
            </div> -->
          </div>
          <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label"
              >Пароль</label
            >
            <input
              type="password"
              class="form-control"
              id="exampleInputPassword1"
              name="exampleInputPassword1"
            />
          </div>
          <div class="mb-3 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              id="exampleCheck1"
              name="exampleCheck1"
            />
            <label class="form-check-label" for="exampleCheck1"
              >Соглашаетесь со всеми нашими условиями</label
            >
          </div>
          <button
            type="submit"
            name="btn_reg"
            id="btn_reg"
            class="btn btn-primary"
          >
            Отправить
          </button>
        </form>
      </div>
      <!-- class="row" -->
    </div>
jss

async function fetchData(nickname, pass) {
	let url = `http://localhost/myserver/?nickname=${nickname}&pass=${pass}`
	let response = await fetch(url, {
		method: 'GET',
		headers: { Accept: 'application/json' },
	})
}

function get_data_form() {
	const btn_reg = document.querySelector('#btn_reg')
	btn_reg.addEventListener('click', event => {



		// валидация элементов

		const exp = /[a-z]/
		const nickname = document.querySelector('#nickname').value
		const pass = document.querySelector('#exampleInputPassword1').value

		d = { nickname: nickname }
		if (exp.test(nickname) && exp.test(pass)) {
			console.log('Пароль и логин сохранен')
			fetchData(nickname, pass)
		} else {
			console.log('Неверный пароль или логин')
		}

		event.preventDefault()
	})
}

document.addEventListener('DOMContentLoaded', function () {
	get_data_form()
})
php
if($_GET !== null){


    $host = '127.0.0.1';
    $db = 'car';
    $user = 'root';
    $pass = '';
    $charset = 'utf8';

    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $opt = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];
    // Получение объекта PDO
    $pdo = new PDO($dsn, $user, $pass, $opt);

    //$result = json_encode($_GET );
    $nickname = htmlspecialchars($_GET['nickname']);
    $pass = htmlspecialchars($_GET['pass']);

    $stmt = $pdo->prepare("INSERT INTO peg (nickname, pass) VALUES (?, ?)");
    $stmt->bindParam(1, $nickname);
    $stmt->bindParam(2, $pass);
    $stmt->execute();
}else{
    return false;
}





