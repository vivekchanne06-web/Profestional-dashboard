function openFeatures() {
    var allElems = document.querySelectorAll('.elem')
    var fullElemPage = document.querySelectorAll('.fullElem')
    var allFullElembtn = document.querySelectorAll('.back')

    allElems.forEach((elem) => {
        elem.addEventListener('click', () => {
            fullElemPage[elem.id].style.display = 'block'
        })
    })
    allFullElembtn.forEach(function (back) {
        back.addEventListener('click', function () {
            fullElemPage[back.id].style.display = 'none'
        })
    })
}
openFeatures()

function todoList() {
    var currentTask = []

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }


    function renderTask() {


        var allTask = document.querySelector('.allTask')

        let sum = ''

        currentTask.forEach(function (elem, idx) {
            sum = sum + `<div class="task">
        <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
        <button id=${idx}>Mark as Completed</button>
        </div>`
        })

        allTask.innerHTML = sum

        localStorage.setItem('currentTask', JSON.stringify(currentTask))

        var markCompleted = document.querySelectorAll('.task button')
        markCompleted.forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentTask.splice(btn.id, 1)
                renderTask()
            })
        })

    }
    renderTask()

    let form = document.querySelector('.addTask form')
    let taskInput = document.querySelector('.addTask form input')
    let taskDetailsInput = document.querySelector('.addTask form textarea')
    let taskCheckbox = document.querySelector('.addTask form #check')

    form.addEventListener('submit', function (e) {
        e.preventDefault()
        currentTask.push({
            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskCheckbox.checked
        })

        renderTask()
        taskInput.value = '',
            taskDetailsInput.value = '',
            taskCheckbox.checked = false
    })

}
todoList()

function dayPlanner() {
    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}
    var dayPlanner = document.querySelector('.day-planner')


    var hours = Array.from({ length: 24 }, (elem, idx) => `${idx + 0}:00-${idx + 1}:00`)


    var wholedaysum = ''
    hours.forEach(function (elem, idx) {
        var savedData = dayPlanData[idx] || ''

        wholedaysum += `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id="${idx}" type="text" placeholder="..." value="${savedData}">
                    </div>`
    })

    dayPlanner.innerHTML = wholedaysum

    var dayPlannerInputs = document.querySelectorAll('.day-planner input')

    dayPlannerInputs.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayPlanData[elem.id] = elem.value
            console.log('hello')
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))

        })
    })
}
dayPlanner()

function motivationalQuote() {
    var motivationQuoteContent = document.querySelector('.motivation-2 h1')
    var motivationAuthor = document.querySelector('.motivation-3 h2')

    async function fetchQuote() {
        let response = await fetch('https://api.quotable.io/random')
        let data = await response.json()

        motivationQuoteContent.innerHTML = data.content
        motivationAuthor.innerHTML = data.author
    }

    fetchQuote()
}
motivationalQuote()

function pomodoroTimer() {

    let timer = document.querySelector('.pomo-timer h1')
    var startBtn = document.querySelector('.pomo-timer .start-timer')
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
    var resetBtn = document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector('.pomodoro-fullpage .session')
    var isWorkSession = true

    let totalSeconds = 25 * 60
    let timerInterval = null

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`
    }

    function startTimer() {
        clearInterval(timerInterval)

        if (isWorkSession) {

            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = 'var(--blue)'
                    totalSeconds = 5 * 60
                }
            }, 1000)
        } else {


            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--green)'
                    totalSeconds = 25 * 60
                }
            }, 10)
        }

    }

    function pauseTimer() {
        clearInterval(timerInterval)
    }
    function resetTimer() {
        totalSeconds = 25 * 60
        clearInterval(timerInterval)
        updateTimer()

    }
    startBtn.addEventListener('click', startTimer)
    pauseBtn.addEventListener('click', pauseTimer)
    resetBtn.addEventListener('click', resetTimer)
}
pomodoroTimer()

function WeatherFunction() {

    let header1Time = document.querySelector('.header1 h1')
    let header1Date = document.querySelector('.header1 h2')
    let header2Temp = document.querySelector('.header2 h2')
    let header2Condition = document.querySelector('.header2 h4')
    let pressure = document.querySelector('.header2 .pressure')
    let humidity = document.querySelector('.header2 .humidity')
    let wind = document.querySelector('.header2 .wind')

    let apiKey = '50696334ed3746749cb113205261401'
    let city = 'Pune'
    let data = null

    async function weatherAPICall() {
        var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
        data = await response.json()

        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `${data.current.condition.text}`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        pressure.innerHTML = `Pressure: ${data.current.pressure_mb} hPa`

    }
    weatherAPICall()

    function DateTime() {
        const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        let date = new Date();
        let dayOfWeek = totalDaysOfWeek[date.getDay()]
        let hours = date.getHours()
        let minutes = date.getMinutes()
        let seconds = date.getSeconds()
        let tarik = date.getDate()
        let month = monthNames[date.getMonth()]
        let year = date.getFullYear()

        header1Date.innerHTML = `${tarik}, ${month}, ${year},`;


        if (hours > 12) {
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')} PM`

        } else {
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')} AM`
        }
    }

    setInterval(() => {
        DateTime()
    }, 1000);
}
WeatherFunction()

function changeTheme() {

    var theme = document.querySelector('.theme')
    var rootElement = document.documentElement

    var flag = 0
    theme.addEventListener('click', function () {

        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#222831')
            rootElement.style.setProperty('--tri1', '#948979')
            rootElement.style.setProperty('--tri2', '#393E46')
            flag = 1
        } else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#F1EFEC')
            rootElement.style.setProperty('--sec', '#030303')
            rootElement.style.setProperty('--tri1', '#D4C9BE')
            rootElement.style.setProperty('--tri2', '#123458')
            flag = 2
        } else if (flag == 2) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#381c0a')
            rootElement.style.setProperty('--tri1', '#FEBA17')
            rootElement.style.setProperty('--tri2', '#74512D')
            flag = 0
        }

    })

}
changeTheme()


function dailyGoals() {

    let goals = JSON.parse(localStorage.getItem("dailyGoals")) || []

    let goalsList = document.querySelector(".goals-list")
    let input = document.querySelector("#goalInput")
    let addBtn = document.querySelector("#addGoal")

    function renderGoals() {

        goalsList.innerHTML = ""

        goals.forEach((goal, index) => {

            goalsList.innerHTML += `
            <div class="goal-item">

                <h3 class="${goal.done ? "done" : ""}">
                ${goal.text}
                </h3>

                <div class="goal-buttons">

                    <button class="completeGoal" data-id="${index}">
                        ${goal.done ? "Undo" : "Done"}
                    </button>

                    <button class="deleteGoal" data-id="${index}">
                        Delete
                    </button>

                </div>

            </div>
            `

        })

        localStorage.setItem("dailyGoals", JSON.stringify(goals))

        document.querySelectorAll(".completeGoal").forEach(btn => {
            btn.addEventListener("click", () => {

                let id = btn.dataset.id

                goals[id].done = !goals[id].done

                renderGoals()

            })
        })

        document.querySelectorAll(".deleteGoal").forEach(btn => {
            btn.addEventListener("click", () => {

                let id = btn.dataset.id

                goals.splice(id, 1)

                renderGoals()

            })
        })

    }

    addBtn.addEventListener("click", () => {

        if (input.value.trim() == "") return

        goals.push({
            text: input.value,
            done: false
        })

        input.value = ""

        renderGoals()

    })

    renderGoals()

}

dailyGoals()


