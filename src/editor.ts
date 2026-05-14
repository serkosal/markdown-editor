import './style.css'

const EDITOR_ID = 'editor-textarea';

const editor = document.getElementById(EDITOR_ID);

if (editor) {
    let content = '';

    const updateEditableContent = (() => {
        editor.innerHTML = '<b>' + content + '</b>';
    });


    editor.oninput = (ev) => {
        const target = ev.target;
        if (target) {

            // https://w3c.github.io/input-events/#interface-InputEvent-Attributes            

            switch (ev.inputType) {
                case "deleteContentBackward":
                    if (content.length) 
                        content = content.slice(0, content.length - 1);

                    updateEditableContent();
                    break;

                case "insertText":
                    const data = ev.data;
                    if (data) 
                        content += data;

                    updateEditableContent();
                    break;
                default:
                    console.log(ev);
            }
        }
        
    };
}