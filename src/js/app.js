console.log('app worked');

document.addEventListener('DOMContentLoaded', function() {
    const appElement = document.getElementById('app');
    if (appElement) {
        appElement.innerHTML = '<h1>Webpack Application</h1><p>Приложение успешно запущено!</p>';
    }
});