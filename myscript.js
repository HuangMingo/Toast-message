var $ = document.querySelector.bind(document);
var $$ = document.querySelectorAll.bind(document);
const toastContainer = $('#toast-container');
const successBtn = $('.btn--success');
const errorBtn = $('.btn--error');
const infoBtn = $('.btn--info');
const icons = {
    success: '<i class="fa-solid fa-circle-check"></i>',
    info: '<i class="fa-solid fa-circle-info"></i>',
    error: '<i class="fa-solid fa-circle-exclamation"></i>'
};

function toast({
    title = '',
    message = '',
    type = ''
    // duration = 3000
}) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.classList.add(`toast--${type}`);
    toast.innerHTML = ` 
            <div class="toast__icon toast__icon--${type}">
            ${icons[type]}
            </div>
            <div class="toast__body">
                <h3 class="toast__${type}">${title}</h3>
                <p class="toast__message">${message}</p>
            </div>
            <div class="toast__close closeIcon">
                <i class="fa-solid fa-xmark "></i>
            </div>`;
    toastContainer.appendChild(toast);
    const autoRemove = setTimeout(function () {
        toastContainer.removeChild(toast);
    }, 4300);
    toast.style.animation = 'slideInLeft 0.3s forwards ease, slideOutRight 1s 3s linear forwards';
    toast.onclick = function (e) {
        if (e.target.closest('.closeIcon')) {
            toastContainer.removeChild(toast);
            clearTimeout(autoRemove);
        }

    }
}
successBtn.onclick = function () {
    toast({
        title: 'Success',
        message: 'Your change have been saved successly',
        type: 'success'
    })

}

errorBtn.onclick = function () {
    toast({
        title: 'Error',
        message: 'Unable to connect to the server at present',
        type: 'error'
    })
}

infoBtn.onclick = function () {
    toast({
        title: 'Action Required',
        message: 'Incomplete fields. Please fill in all information',
        type: 'info'
    })
}



