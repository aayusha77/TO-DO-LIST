
$(document).ready(function () {

    loadTasks();

    
    $('#add-btn').click(function () {
        const taskText = $('#task-input').val().trim();

        if (taskText === '') {
            alert('Please enter a task');
            return;
        }

        addTaskToDOM(taskText, false);
        saveTasks();

        $('#task-input').val('');
    });

    $('#task-list').on('click', '.delete-btn', function () {
        $(this).parent().remove();
        saveTasks();
    });

    
    $('#task-list').on('click', '.edit-btn', function () {
        const taskSpan = $(this).siblings('.task-text');
        const currentText = taskSpan.text();

        const newText = prompt('Update task:', currentText);

        if (newText !== null && newText.trim() !== '') {
            taskSpan.text(newText);
            saveTasks();
        }
    });

    
    $('#task-list').on('change', '.complete-checkbox', function () {
        const taskText = $(this).siblings('.task-text');

        if (this.checked) {
            taskText.addClass('completed');
        } else {
            taskText.removeClass('completed');
        }

        saveTasks();
    });

    

    function addTaskToDOM(text, completed) {
        const taskItem = `
            <li>
                <span class="task-text ${completed ? 'completed' : ''}">${text}</span>
                <input type="checkbox" class="complete-checkbox" ${completed ? 'checked' : ''}>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </li>
        `;

        $('#task-list').append(taskItem);
    }

    function saveTasks() {
        let tasks = [];

        $('#task-list li').each(function () {
            const text = $(this).find('.task-text').text();
            const completed = $(this).find('.complete-checkbox').is(':checked');

            tasks.push({ text, completed });
        });

        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

        tasks.forEach(task => {
            addTaskToDOM(task.text, task.completed);
        });
    }

});

