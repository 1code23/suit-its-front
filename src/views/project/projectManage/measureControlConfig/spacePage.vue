<!-- 项目空间分解 -->
<template>
  <div class="spacePage-com ">
      <div class="search-com">
        <el-checkbox class="checkbox" @change='changeChecked'
          v-model="params.checked"
          label="仅看已关联预设结构图的空间"
          size="large"
        />
      </div>
      <div class="table-concon">
        <el-table style="height:500px"
          :data="tableDataTree"
          row-key="id"  lazy
          :load='handleLoad'
          border
          stripe
          size="mini"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        >
          <el-table-column prop="name" label="空间名称" min-width="100px">
            <!-- <template #default="scope">
              {{scope.row.name}}
            </template> -->
            <template #default="scope">
              {{scope.row.name}}
              <div
                :class="[scope.row?.entity?.treeLevel > 1 ? 'is-parent-line' : '']"
              ></div>
              <div :class="[!scope.row.leaf ? 'is-child-line' : '']"></div>
              <div
                v-for="(item, index) in scope.row.peerClass || []"
                :key="index"
                :class="[item]"
              ></div>
              <!-- <div v-if="scope.row?.entity?.treeLevel == 3" class="disfr ac">
                <div class="lever3Div">{{ scope.row.name }}</div>
                <div class="lever3Div">{{ scope.row.code }}</div>
              </div> -->
              <!-- <span>{{ scope.row.name }}</span> -->
            </template>
          </el-table-column>
          <el-table-column prop="code1" label="空间类型">
            <template #default="scope">
              {{getNameByCode(scope.row.entity?.structureType,'space_type')}}
            </template>
            </el-table-column>
          <el-table-column prop="code2" label="预设结构图编码">
            <template #default="scope">
              {{scope.row?.linkList?.map(item=>item.code).join(';')||'--'}}
            </template>
          </el-table-column>
          <el-table-column prop="code3" label="专题名称">
            <template #default="scope">
               {{scope.row?.linkList?.map(item=>item.name).join(';')||'--'}}
            </template>
          </el-table-column>
          <el-table-column prop="code" label="关联">
            <template #default="scope">
              <div>
                <el-icon style="cursor:pointer" title='关联预设结构图'
                  @click="associationBtn(scope.row)"
                  ><Connection
                /></el-icon>
                <!-- <el-icon v-if='scope.row?.isLink' style="cursor:pointer;margin-left:10px;" title='取消关联预设结构图'
                  @click="cancelAssociationBtn(scope.row)"
                  ><Link
                /></el-icon> -->
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 关联预设结构图弹框 -->
      <el-dialog title="关联预设结构图" v-model="dialogVisible" :close-on-click-modal="false" draggable>
        <el-form :model="formData">
          <el-form-item label='预设结构图：'>
            <el-select placeholder="请选择预设结构图" multiple v-model="formData.presetStructureIds">
              <el-option v-for="(item) in presetStructureList" :key="item.id" :label='item.name' :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="handleCancel">取 消</el-button>
            <el-button type="primary" @click="handleConfirm">确 定</el-button>
          </div>
        </template>
      </el-dialog>
  </div>
</template>

<script lang='ts' setup>
// import TableTree from './spacePage/TableTree/index.vue'
import { ElMessage, ElMessageBox} from 'element-plus/es';
import {getNameByCode} from '@/utils'
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const params = ref({
  checked:false
})
//弹框关联预设结构图参数
const formData:any = ref({
  presetStructureIds:[],
  structureId: '',//空间列表id
})
const tableDataTree = ref([])
const linkDataList = ref([])//关联的预设结构图列表
const dialogVisible = ref(false)
const presetStructureList = ref([])//关联预设结构图所有列表
const currentRow:any = ref()//当前选中项

// 取消关联按钮
// function cancelAssociationBtn(val:any){
//   ElMessageBox.confirm('确定要取消关联该预设结构图吗?', '警告', {
//     confirmButtonText: '确定',
//     cancelButtonText: '取消',
//     type: 'warning',
//     customClass: 'warning',
//   })
//     .then(async () => {
//       bindStructureApi()
//     }).catch(() => {})
// }
// 关联按钮
function associationBtn(val: any){
  dialogVisible.value = true
  currentRow.value = val//当前选中项
  formData.value.structureId = val.id
  if(val?.linkList&&val.linkList.length){
    formData.value.presetStructureIds = val.linkList.map(item=>item.id)
  }
}
// 空间列表
async function treeDataApi(id?:number,resolve?:(data: any[]) => void,parentData?:any){
  const params:any = {type:"structure",projectId:app.projectId,id}
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request(params);
  if(res.success){
    res.result.map((item:any)=>{
      let peerClass = [] as Array<any>
      if (parentData?.peerClass) {
        peerClass = peerClass.concat(parentData?.peerClass)
      }
      if (res.result.length > 1 && parentData?.entity?.treeLevel ) {
        peerClass.push(`is-peer-line-${parentData?.entity?.treeLevel }`)
      }
      item.peerClass = peerClass


      item.linkList = []
      linkDataList.value.forEach((itemCon:any)=>{//将预设结构图列表数据存储到对应的空间里面
        if(item.id==itemCon.structureId){
          item.linkList.push(itemCon)
        }
      })
      !item.leaf&&(item.hasChildren=true) //叶子节点不需要加号
    })
    if(!params?.id){
      tableDataTree.value = res.result
    }else{
      resolve&&resolve(res.result)
    }
  }
}
// 绑定的预设结构图列表
async function listByStructureApi(isChecked=false){
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.listByStructure.request({projectId: app.projectId});
  if(res.success){
    if(!isChecked){
      linkDataList.value = res.result
    }else{//仅查看已关联的预设结构图
      const list:any = []
      const arr = JSON.parse(JSON.stringify(res.result))
      arr.forEach((item:any)=>{
        const listId = list.map((itemCon:any)=>itemCon.id)
        if(!listId.includes(item.structureId)){//不存在
          const obj:any = {//需要将预设结构图列表数据重新组装成 空间列表的   但是没有层级 因为接口没有办法返回空间的层级 
            name:item.structureName,
            id:item.structureId,
            entity:{
              structureType:item.structureType
            },
            linkList:[item],
          }
          list.push(obj)
        }else{//存在
          list.forEach((itemCon:any)=>{
            if(item.structureId==itemCon.id){
              itemCon.linkList.push(item)
            }
          })
        }
      })
      tableDataTree.value = list
    }
  }
}

// 全部预设结构图列表
async function presetStructureApi(){
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.list.request({currentPage:1,pageSize:9999});
  if(res.success){
    presetStructureList.value = res.result.list
  }
}
// 点击取消按钮
async function handleCancel(){
  dialogVisible.value = false
  formData.value.presetStructureIds = []
}
// 点击弹框确认按钮
function handleConfirm(){
  // presetStructureList.value 弹框预设结构图列表

  bindStructureApi()
}
// 关联 绑定  预设结构图 Api
async function bindStructureApi(){
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.bindStructure.request(formData.value);
  if(res.success){
    const list = presetStructureList.value.filter((item:any)=>formData.value.presetStructureIds.includes(item.id))
    currentRow.value.linkList = list//不刷新页面的情况下 给当前选中项添加关联的预设结构图
    handleCancel()
    ElMessage.success(res.message)
  }
}

// 点击表格加号
const handleLoad = (row:any,treeNode: unknown,resolve: (data: any[]) => void)=>{
  treeDataApi(row.id,resolve,row)
}
// 仅查看已关联的预设结构图
const changeChecked = async(value:any)=>{
  await listByStructureApi(value)//绑定的预设结构图列表
  if(!value){
    await treeDataApi()//空间列表
  }
}
onMounted(async ()=>{
  await listByStructureApi()//绑定的预设结构图列表
  await treeDataApi()//空间列表
  await presetStructureApi()//预设结构图列表
})
</script>

<style lang='scss' scoped>
.spacePage-com{
  .search-com{
    overflow: hidden;
    .checkbox{
      float: right;
    }
  }
  .table-con{
    margin-top: 20px;
  }
}
</style>