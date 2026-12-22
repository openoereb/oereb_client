import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{n,t as r}from"./useTranslation-YuC-eHpd.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{a,n as o}from"./bootstrap.esm-bkgsa_0C.js";var s,c;function l(){return(l=e((()=>{a(),t(),r(),s=i(),c=function(){let{t:e}=n(),t=document.getElementById(`permalinkModal`),r=t.querySelector(`input`),i=t.querySelector(`h5`),a=o.getOrCreateInstance(t);return t.getAttribute(`data-bs-modal-shown-listener`)!==`true`&&(t.addEventListener(`shown.bs.modal`,()=>{r.focus(),r.select()}),t.setAttribute(`data-bs-modal-shown-listener`,`true`)),s.jsx(`button`,{type:`button`,className:`btn btn-outline-secondary oereb-client-permalink`,onClick:function(){i.textContent=e(`extract.permalink.title`),r.value=window.location,a.show()},title:e(`extract.permalink.title`),children:s.jsx(`i`,{className:`bi bi-link-45deg`})})},c.propTypes={},c.__docgenInfo={description:`A simple button component, that shows the current permalink in a bootstrap modal.
The document has to contain the modal element with the ID _#permalinkModal_.

\`\`\`html
<div class="modal fade" id="permalinkModal" tabIndex="-1" aria-hidden="true">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Permalink</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <input class="form-control" />
      </div>
    </div>
  </div>
</div>
\`\`\``,methods:[],displayName:`OerebPermalink`}})))()}export{l as n,c as t};