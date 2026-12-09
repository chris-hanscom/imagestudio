
'use strict';
// Checkpoints track exported image state, independently of catalog persistence.
let editorSavedState=null;
function editorCloseState(){return {image:E.im,base:E.base,adjust:JSON.stringify(E.adjust),frame:JSON.stringify(E.frame)}}
function editorCloseCheckpoint(state=editorCloseState()){if(state.image===E.im)editorSavedState=state}
function editorHasUnsavedChanges(){if(!E.base||!editorSavedState)return false;const state=editorCloseState();return state.image!==editorSavedState.image||state.base!==editorSavedState.base||state.adjust!==editorSavedState.adjust||state.frame!==editorSavedState.frame||Boolean(preview)}
function editorCanClose(){return !editorHasUnsavedChanges()||window.confirm('You have unsaved edits or a pending preview. Close the editor without saving these changes?')}
const editorCloseModal=$('editorModal');
// Bootstrap dispatches a cancellable hide event for both the close action and Escape.
editorCloseModal.addEventListener('hide.bs.modal',event=>{if(!editorCanClose())event.preventDefault()});
$('editorClose').onclick=()=>{if(window.bootstrap?.Modal||editorCanClose())modalEditor.hide()};
// The offline modal adapter does not dispatch Bootstrap events.
window.addEventListener('keydown',event=>{if(!window.bootstrap?.Modal&&event.key==='Escape'&&editorCloseModal.classList.contains('show')&&!event.defaultPrevented){event.preventDefault();if(editorCanClose())modalEditor.hide()}});
