const todoAddBtn = document.querySelector('.form-btn')
const newTask = document.querySelector('.form-input')
const todosContainer = document.querySelector('.todos-container')
const progress = document.querySelector('.progress')
const percent = document.querySelector('.progressbar span')
const counter = document.querySelector('.counter')



function update() {

    const totaltasks = todosContainer.children.length
    const completedtasks = todosContainer.querySelectorAll('.check-box:checked').length
    const num = totaltasks === 0 ? 0 : Math.round((completedtasks * 100) / totaltasks)

    const count = JSON.parse(localStorage.getItem('tasks')).length

    let countPlus = JSON.parse(localStorage.getItem('countPlus'))

    if (totaltasks === count) {

        const interval = setInterval(() => {
            if (num === countPlus) {
                localStorage.setItem('countPlus', JSON.stringify(countPlus))
                percent.textContent = `${countPlus}%`
                clearInterval(interval)
            } else {
                countPlus += (num > countPlus ? 1 : -1)
                percent.textContent = `${countPlus}%`
            }
        }, 500 / num)
    }





    counter.textContent = `${totaltasks} / ${completedtasks}`
    progress.style.width = `${(completedtasks * 100) / totaltasks}%`
    progress.classList.toggle('active')
}

const saveTask = () => {
    const tasks = Array.from(todosContainer.querySelectorAll('.todos-task')).map((div) => ({
        text: div.querySelector('span').textContent,
        completed: div.querySelector('.check-box').checked,
    }))

    localStorage.setItem('tasks', JSON.stringify(tasks))
}

const getTask = () => {
    const saveTasks = JSON.parse(localStorage.getItem('tasks')) || []
    saveTasks.forEach(({ text, completed }) => addTask(text, completed, true))
}

const addTask = (text, completed, save = false) => {

    const taskText = text || newTask.value.trim()

    const tasks = Array.from(todosContainer.querySelectorAll('span')).map((span) =>
        span.textContent
    )

    if (taskText === '') {
        alert('یه چیزی بنویس!')
        return
    }
    if (tasks.includes(newTask.value.trim())) {
        alert('قبلا وارد شده!')
        newTask.value = ''
        return
    }

    const div = document.createElement('div')
    div.classList.add('todos-task')
    div.innerHTML = `<div class="todos-check">
                        <input class="check-box" type="checkbox"
                        ${completed ? 'checked' : ''}>
                        <span>${taskText}</span>
                    </div>
                    <div class="todos-edit">
                        <button class="edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="trash"><i class="fa-solid fa-trash"></i></button>
                    </div>`


    const trash = div.querySelector('.trash')

    trash.addEventListener('click', () => {

        div.remove()
        saveTask()
        update()

    })

    const editBtn = div.querySelector('.edit')

    editBtn.addEventListener('click', () => {

        newTask.value = div.querySelector('span').textContent
        div.remove()
        saveTask()
        update()

    })

    const checkBox = div.querySelector('input')

    checkBox.addEventListener('change', () => {
        const isChecked = checkBox.checked
        div.querySelector('span').classList.toggle('checked', isChecked)
        trash.disabled = isChecked
        editBtn.disabled = isChecked
        saveTask()
        update()

    })

    if (completed) {
        div.querySelector('span').classList.add('checked')
        trash.disabled = true
        editBtn.disabled = true
    }

    todosContainer.appendChild(div)
    newTask.value = ''
    if (!save) {
        saveTask()
    }
    update()


}

todoAddBtn.addEventListener('click', (e) => {
    e.preventDefault();
    addTask()
})

getTask()
