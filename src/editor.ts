import './style.css'

const EDITOR_ID = 'editor-textarea';

const editor = document.getElementById(EDITOR_ID);

if (editor) {
    let content = '';
    editor.oninput = (ev) => {
        const target = ev.target;
        if (target) {

            const data = ev.data
            if (data) {

                // simple example of rendering data

                content += data;

                editor.innerHTML = '<b>' + content + '</b>';
            }
            else {
                // let's examine how does event look like when we are erasing, etc.

                console.log(ev);
            }
        }
        
    };
}