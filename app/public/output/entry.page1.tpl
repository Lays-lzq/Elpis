<!DOCTYPE html>
<html>
<head>
  <title>{{name}}</title>
  <link rel="stylesheet" href="/static/normalize.css">
  <link rel="icon" href="/static/logo.png" type="image/x-icon">
</head>
<body style="color: blue">
  <h1>Page1</h1>
  <input id="env" value="{{env}}" style="display: none;">
  <input id="option" value="{{options}}" style="display: none;">
  <input id="name" value="{{name}}" style="display: none;">
  <button onclick="handelClick()">发送请求</button>
</body>
<!-- <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script> -->
<script src="https://cdn.jsdelivr.net/npm/js-md5@0.8.3/src/md5.min.js"></script>
<script type="text/javascript">
  try {
    window.env = document.getElementById('env').value
    const options = JSON.parse(document.getElementById('option').value)
    window.options = options
    window.name = document.getElementById('name').value
    console.log(window.env, window.options, window.name)
  } catch (error) {
    console.log(error)
  }
  function handelClick() {
    const st = Date.now()
    const signKey = 'asd123asd123a123sda123s123das123d123asd123123'
    const signature = md5(`${signKey}_${st}`)
    fetch(`/api/project/list?page=1&pageSize=10`, {
      headers: {
        's_sign': signature,
        's_t': st
      },
      data: {
        name: 'test'
      },
      method: 'GET',
    })
      .then(response => {
        if (response.data.success) {
          console.log(response.data.data)
        } else {
          console.log(response.data.message)
        }
      })
      .catch(error => {
        if (error.response.data.success) {
          console.log(error.response.data.data)
        } else {
          console.log(error.response.data.message)
        }
      })
  }
</script>
</html>
