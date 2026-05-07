import { idbCache } from '@/utils/idbCache';
import { api } from '@/api';

export const getProjectMileagePath = async (projectId: number) => {
  let projectMileagePath = await idbCache.get('projectMileagePath')
  if(!projectMileagePath) {
    const res = await api.trafficStructureRest.getProjectMileagePath.request({projectId})
    if(res.success && res.result) {
      projectMileagePath = res.result
      await idbCache.set('projectMileagePath', projectMileagePath)
    }
  }
  return projectMileagePath;
}
