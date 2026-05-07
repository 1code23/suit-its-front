import { Directive, DirectiveBinding } from "vue";
import useStore from "@/store";
import { sessionStorage } from '@/utils/storage';

export const buttonPrivilege: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { user } = useStore();
    if(!binding.value || binding.value === '') {
      return;
    }
    const project = sessionStorage.get('project');
    if(project && project.id) { // app.projectId
      const projectButtonPrivileges = user.projectButtonPrivileges.map(item => item.code);
      if(!projectButtonPrivileges.includes(binding.value)) {
        el?.parentNode?.removeChild(el);
      }
    } else {
      const buttonPrivileges = user.buttonPrivileges.map(item => item.code);
      if(!buttonPrivileges.includes(binding.value)) {
        el?.parentNode?.removeChild(el);
      }
    }
  }  
}