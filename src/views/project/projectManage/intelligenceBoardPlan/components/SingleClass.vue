<template>
  <div class="single-class">
    <div class="left-content">
      <div class="search-content">
        <el-form inline :model="searchForm" class="search-form">
          <el-form-item>
            <el-input
              v-model="searchForm.name"
              placeholder="策略名称"
              clearable
            >
              <template #suffix>
                <i
                  class="el-icon el-input__icon"
                  style="cursor: pointer"
                  @click="search"
                >
                  <svg
                    viewBox="0 0 1024 1024"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill="currentColor"
                      d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"
                    ></path>
                  </svg>
                </i>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-select
              v-model="searchForm.purpose"
              placeholder="策略用途"
              clearable
              @change="search"
            >
              <el-option
                v-for="(item, index) in strategyPurposeDict"
                :key="index"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-select
              v-model="searchForm.scene"
              placeholder="策略场景"
              clearable
              @change="search"
            >
              <el-option
                v-for="(item, index) in strategyScene"
                :key="index"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-tree-select
              v-model="searchForm.deviceType"
              :data="monitorDeviceTypes"
              placeholder="测控设备类型"
              :render-after-expand="false"
              clearable
              @change="search"
            />
          </el-form-item>
        </el-form>
        <el-button type="primary" @click="updateStrategy('add')"
          >新增</el-button
        >
      </div>

      <el-table class="talbe-content"
        @cell-click="tableRowClick"
        :data="dataList"
        border
        stripe

      >
        <el-table-column prop="name" label="策略名称" />
        <el-table-column prop="deviceTypeName" label="设备类型" />
        <el-table-column prop="typeName" label="管控类型" />
        <el-table-column prop="enable" label="是否启用">
          <template #default="scope">
            <el-tag v-if="scope.row.enable" type="success">启用</el-tag>
            <el-tag v-else type="danger">停用</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <svg
              @click.stop="changeMenuState($event,scope.row)"
              t="1732515188368"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="4284"
              width="14"
              height="14"
            >
              <path
                d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z"
                p-id="4285"
                fill="#696969"
              ></path>
            </svg>
          </template>
        </el-table-column>
      </el-table>

      <Pagination
        :total="paging.total"
        :limit="paging.pageSize"
        :page="paging.currPage"
        :pageSizes="[10, 15, 50, 100]"
        @pagination="currentChange"
      ></Pagination>
    </div>

    <div class="right-content">
      <div v-if="selectedStrategyItem">
        <div class="title">{{ singleStrategyConfig.deviceTypeName }}</div>

        <div class="desc-content">
          <div class="desc-header">
            <div class="desc-title">{{ singleStrategyConfig.name }}</div>
            <div class="label-list">
              <div :class="['active']" class="label-item">
                {{ singleStrategyConfig.typeName }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex1Name }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex2Name }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex3Name }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex4Name }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex5Name }}
              </div>
              <div class="label-item">
                {{ singleStrategyConfig.ex6Name }}
              </div>
            </div>
          </div>

          <div v-if="!isConfigEditing" class="desc-container">
            <div class="desc-text">
              <template v-if="singleStrategyConfig.ruleList">
                <!-- <div class="label" v-if="singleStrategyConfig.locationType !== 'structureSelectedDevice'">{{singleStrategyConfig.locationTypeName + '【'+ (singleStrategyConfig.direction?'双向':'单向') +'】'}}</div> -->
                <div class="label" v-if="singleStrategyConfig.locationType !== 'mileageSelectedDevice'">{{singleStrategyConfig.locationTypeName + '【'+ (singleStrategyConfig.useLane?'车道级管控:是':'车道级管控:否') +'】'}}</div>
                <div class="label" v-else>{{singleStrategyConfig.locationTypeName}}</div>
                <div v-for="(item, index) in singleStrategyConfig.ruleList" :key="index" class="desc-info">
                  <template v-if="singleStrategyConfig.locationType === 'distanceSelectedDevice'">
                    <div>距起点位置</div>
                    <div>{{item.minDistance + 'm'}} - {{item.maxDistance + 'm'}}</div>
                    <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                    <div v-else>{{item.controlCommandName}}</div>
                  </template>
                  <template v-if="singleStrategyConfig.locationType === 'mileageSelectedDevice'">
                    <div>起止里程号</div>
                    <div>{{item.startMileageName}} - {{item.endMileageName}}</div>
                    <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                    <div v-else>{{item.controlCommandName}}</div>
                  </template>
                  <template v-if="singleStrategyConfig.locationType === 'structureSelectedDevice'">
                    <div>路段名称</div>
                    <div class="structure-name">{{item.structureName}}</div> 
                    <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                    <div v-else>{{item.controlCommandName}}</div>
                  </template>
                  <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlType=='control'?'遥控量':'遥调量'}}</div>
                </div>
              </template>
              <div v-else class="empty">
                <img src="@/assets/img/icon-null.png" alt="..." />
                <div>尚未配置策略方案</div>
              </div>
            </div>
            <div class="desc-btn">
              <div class="icon" @click="configureStrategy">
                <el-icon><Setting /></el-icon>
                <span>配置</span>
              </div>
              <div class="icon" @click="previewStrategy">
                <el-icon><View /></el-icon>
                <span>预览</span>
              </div>
            </div>
          </div>
          <div v-else class="desc-update">
            <el-form ref="singleConfigFormRef" :model="configForm" label-width="112px" :rules="strategyConfigRules">
              <el-form-item label="设备定位方式" prop="locationType">
                <el-radio-group v-model="configForm.locationType" style="width: 100% !important">
                <!-- <el-radio-group v-model="configForm.locationType" style="width: 100% !important" @change="locationTypeChange"> -->
                  <el-radio v-for="(item, index) in locationTypeDict" :key="index" :value="item.code" >{{item.name}}</el-radio>
                </el-radio-group>
                <div v-if="configForm.locationType === 'distanceSelectedDevice'" class="desc-info" >
                  <span>定位方式说明：</span>
                  <span>实施策略时，将事发点作为起点位置，根据该位置寻找并定位所需管控的该类设备。</span>
                </div>
                <div v-if="configForm.locationType === 'mileageSelectedDevice'" class="desc-info" >
                  <span>定位方式说明：</span>
                  <span>实施策略时，管控起止里程号范围内的所有该类设备。</span>
                </div>
                <div v-if="configForm.locationType === 'structureSelectedDevice'" class="desc-info" >
                  <span>定位方式说明：</span>
                  <span>实施策略时，管控所选项目空间内的所有该类设备。</span>
                </div>
              </el-form-item>

              <!-- <el-form-item label="实施方向" v-if="configForm.locationType !== 'structureSelectedDevice'">
                <el-radio-group v-model="configForm.direction" style="width: 100% !important">
                  <el-radio :value="false">仅事发点所在位置的单方向</el-radio>
                  <el-radio :value="true">双向</el-radio>
                </el-radio-group>
              </el-form-item> -->
              <el-form-item label="车道级管控">
                <el-radio-group v-model="configForm.useLane" style="width: 100% !important">
                  <el-radio :value="false">否</el-radio>
                  <el-radio :value="true">是</el-radio>
                </el-radio-group>
              </el-form-item>
              <!-- 情报板管控策略 -->
              <el-form-item label="管控策略" prop="strategyRuleList" v-if="deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">
              <!-- <el-form-item label="管控策略" prop="strategyRuleList" > -->
                <el-button type="primary" @click="addRule">新增一行</el-button>
                <div class="strategy-header">
                  <div>{{configForm.locationType === 'distanceSelectedDevice'?'距起点位置':(configForm.locationType === 'mileageSelectedDevice'?'起止里程号':'项目空间')}}</div>
                  <div>命令内容</div>
                  <div>操作</div>
                </div>
                <div class="strategy-content" v-if="configForm.ruleList && configForm.ruleList.length > 0">
                  <template v-for="(item, index) in configForm.ruleList.filter(item => !item.useDel)" :key="index">
                    <div class="rule-content">
                      <template v-if="configForm.locationType === 'distanceSelectedDevice'">
                        <div>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.minDistance">
                            <el-input v-model="item.minDistance" type="number">
                              <template #append>m</template>
                            </el-input>
                          </el-form-item>
                          <span style="width: 18px;">&nbsp;—&nbsp;</span>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.maxDistance">
                            <el-input v-model="item.maxDistance" type="number">
                              <template #append>m</template>
                            </el-input>
                          </el-form-item>
                        </div>
                      </template>
                      <template v-else-if="configForm.locationType === 'mileageSelectedDevice'" >
                        <div class="selected-dom-other" v-if="item.startMileageId !== undefined">
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.startMileageId">
                            <el-select-v2
                              v-model="item.startMileageId"
                              filterable
                              :options="mileageList"
                              placeholder="开始里程号"
                              size="small"
                              popper-class="custom-dropdown"
                            />

                          </el-form-item>
                          <span>&nbsp;—&nbsp;</span>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.endMileageId">
                            <el-select-v2
                              v-model="item.endMileageId"
                              filterable
                              :options="mileageList"
                              placeholder="结束里程号"
                              size="small"
                              popper-class="custom-dropdown"
                            />
                          </el-form-item>
                        </div>
                      </template>
                      <template v-else-if="configForm.locationType === 'structureSelectedDevice'">
                        <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.structureId">
                        <div v-if="Array.isArray(item.structureId)">
                          <el-tag v-for="(structure,strKey) in item.structureId" :key="structure" :closable="true" @close="removeMultiSpace(index,strKey)" type="primary" style="margin-right: 10px;">{{ item.structureName[strKey] }}</el-tag>
                        </div>
                        <div v-else>
                          <el-tag v-if="item.structureId" :closable="true" @close="removeSpace(index)" type="primary" style="margin-right: 10px;">{{ item.structureName }}</el-tag>
                        </div>
                          <el-button class="selected-button" @click="addSpace(index)" type="primary">添加</el-button>
                        </el-form-item>
                      </template>
                      <div>
                        <el-form-item style="width: 90%" :prop="`ruleList[${index}]`" :rules="ruleList.controlCommandName">
                          <el-input style="width: 100%" v-model="item.controlCommandName" readonly></el-input>
                        </el-form-item>
                      </div>


                      <div>
                        <el-icon @click="configCommandList(index, item,true)"><View/></el-icon>
                        <el-icon @click="configCommandList(index, item)"><Setting/></el-icon>
                        <el-icon @click="deleteRule(item)"><Delete/></el-icon>
                      </div>
                    </div>
                  </template>
                </div>


              </el-form-item    >
              <!-- 非情报板配置 {{singleStrategyConfig}}左侧列表item数据 -->
              <el-form-item label="管控策略" prop="strategyRuleList" v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">
              <!-- <el-form-item label="管控策略" prop="strategyRuleList" v-if="false"> -->
                <el-button type="primary" @click="addRuleNotIntelligence">新增一行</el-button>
                <div class="strategyCur">
                  <div>{{configForm.locationType === 'distanceSelectedDevice'?'距起点位置':(configForm.locationType === 'mileageSelectedDevice'?'起止里程号':'项目空间')}}</div>
                  <div>测控参数</div>
                  <div>值</div>
                  <div style="padding:0 10px 0 0px">操作</div>
                </div>
                <div class="strategy-content" v-if="configForm.ruleList && configForm.ruleList.length > 0">
                  <template v-for="(item, index) in configForm.ruleList.filter(item => !item.useDel)" :key="index" >
                    <div class="rule-content">
                      <!-- 根据起点位置 -->
                      <template v-if="configForm.locationType === 'distanceSelectedDevice'">
                        <div>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.minDistance">
                            <el-input v-model="item.minDistance" type="number">
                              <template #append>m</template>
                            </el-input>
                          </el-form-item>
                          <span style="width: 18px;">&nbsp;—&nbsp;</span>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.maxDistance">
                            <el-input v-model="item.maxDistance" type="number">
                              <template #append>m</template>
                            </el-input>
                          </el-form-item>
                        </div>
                      </template>
                      <!-- 根据里程号 -->
                      <template v-else-if="configForm.locationType === 'mileageSelectedDevice'" >
                        <div class="selected-dom-other" v-if="item.startMileageId !== undefined">
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.startMileageId">
<!--                            <el-select class="selected-dom" v-model="item.startMileage.startMileageId" placeholder="开始里程号" filterable size="large" >-->
<!--                              <el-option v-for="(mileageItem, index) in mileageList" :key="index" :label="mileageItem.mileage" :value="mileageItem.id" />-->
<!--                            </el-select>-->
                            <el-select-v2
                              v-model="item.startMileageId"
                              filterable
                              :options="mileageList"
                              placeholder="开始里程号"
                              size="small"
                              popper-class="custom-dropdown"
                            />

                          </el-form-item>
                          <span>&nbsp;—&nbsp;</span>
                          <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.endMileageId">
<!--                            <el-select class="selected-dom" v-model="item.endMileage.endMileageId" placeholder="结束里程号" filterable size="large" prop="endMileage">-->
<!--                              <el-option v-for="(mileageItem, index) in mileageList" :key="index" :label="mileageItem.mileage" :value="mileageItem.id" />-->
<!--                            </el-select>-->
                            <el-select-v2
                              v-model="item.endMileageId"
                              filterable
                              :options="mileageList"
                              placeholder="结束里程号"
                              size="small"
                              popper-class="custom-dropdown"
                            />
                          </el-form-item>
                        </div>
                      </template>
                      <!-- 根据空间 -->
                      <template v-else-if="configForm.locationType === 'structureSelectedDevice'">
                        <el-form-item :prop="`ruleList[${index}]`" :rules="ruleList.structureId">
                        <div v-if="Array.isArray(item.structureId)">
                          <el-tag v-for="(structure,strKey) in item.structureId" :key="structure" :closable="true" @close="removeMultiSpace(index,strKey)" type="primary" style="margin-right: 10px;">{{ item.structureName[strKey] }}</el-tag>
                        </div>
                        <div v-else>
                          <el-tag v-if="item.structureId" :closable="true" @close="removeSpace(index)" type="primary" style="margin-right: 10px;">{{ item.structureName }}</el-tag>
                        </div>
                          <!-- <el-tag v-if="item.structureId" :closable="true" @close="removeSpace(index)" type="primary" style="margin-right: 10px;">{{ item.structureName }}</el-tag> -->
                          <el-button class="selected-button" @click="addSpace(index)" type="primary">添加</el-button>
                        </el-form-item>
                      </template>
                      <!-- 测控参数 -->
                      <div>
                        <el-form-item style="width: 130px" :prop="`ruleList[${index}]`" :rules="ruleList.controlPointId">
                          <el-select
                            v-model="item.controlPointId"
                            placeholder="选择测控参数"
                            style="width: 90%"
                            @change="changeParameter($event,index),item.controlName=''"
                          >
                            <el-option
                              v-for="item in parameterOptions"
                              :key="item.id"
                              :label="item.name"
                              :value="item.id"
                            />
                          </el-select>
                        </el-form-item>
                      </div>
                      <!-- 值 -->
                      <div style="width: 320px;display: flex;align-items: center;justify-content: flex-start;">
                        <!-- 遥控量 -->
                        <el-form-item style="width: 90%" :prop="`ruleList[${index}]`" :rules="ruleList.controlName" v-if="parameterType(item.controlPointId) === 'control'">
                        <!-- <el-form-item style="width: 90%" :prop="`ruleList[${index}]`" :rules="ruleList.controlName" v-if="item.controlPointId == 'control'"> -->
                        <el-select
                          v-model="item.controlName"
                          placeholder="选择值"
                          style="width: 90%"
                        >
                          <!-- <el-option
                            v-for="item in controlOptions"
                            :key="item.id"
                            :label="item.name"
                            :value="item.name"
                          /> -->
                           <el-option
                            v-for="item in item.controlOptions"
                            :key="item.id"
                            :label="item.name"
                            :value="item.name"
                          />
                        </el-select>
                        </el-form-item>
                        <!-- 遥调量 -->
                        <el-form-item style="width: 90%" :prop="`ruleList[${index}]`" :rules="ruleList.controlValue" v-if="parameterType(item.controlPointId) === 'adjustment'">
                          <el-input style="width: 100%" v-model="item.controlValue" placeholder="输入值"></el-input>
                        </el-form-item>
                      </div>
                      <div style="padding:0 10px">
                        <el-icon @click="deleteRule(item)"><Delete/></el-icon>
                      </div>
                    </div>
                  </template>
                </div>
              </el-form-item>
            </el-form>
            <div class="footer-btn">
              <div v-if="configForm.locationType === 'distanceSelectedDevice'" class="tips">
                小贴士：距起点位置的距离，可填写<span style="color: #ff1c1c">负数</span>。所有行的距离区间之间不能有交集。
              </div>
              <div v-if="configForm.locationType === 'mileageSelectedDevice'" class="tips">
                小贴士：所有行的起止里程号之间不能有交集。
              </div>
              <div v-if="configForm.locationType === 'structureSelectedDevice'" class="tips">
                小贴士：所有项目空间所对应的里程号之间不能有交集。
              </div>
              <div>
                <el-button @click="isConfigEditing = false">返回</el-button>
                <el-button type="primary" @click="saveStrategyConfig">保存配置</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="el-table__empty-block">未选中策略</div>
    </div>

    <div
      ref="menuListRef"
      class="menu-list"
      :style="{ display: isShowMenu ? 'initial' : 'none' }"
    >
      <div
        v-for="(item, index) in menuList"
        :key="index"
        @click="handleClickMenuItem(item)"
        class="menu-item" :style="item.color"
      >
        {{ item.name }}
      </div>
    </div>

    <el-dialog
      class="dialog"
      v-model="singleDialogVisible"
      title="单类设备策略"
      width="500"
      :before-close="handleClose"
      :append-to-body="false"
    >
      <el-form
        :model="singleDialogForm"
        ref="singleFormRef"
        class="search-form update-dialog"
        :rules="rules"
      >
        <el-form-item label-position="top" label="策略名称" prop="name">
          <el-input
            v-model="singleDialogForm.name"
            placeholder="请输入策略名称"
          />
        </el-form-item>
        <el-form-item
          label-position="top"
          label="测控设备类型"
          prop="deviceType"
        >
          <el-tree-select
            v-model="singleDialogForm.deviceType"
            :data="monitorDeviceTypes"
            placeholder="请选择测控设备类型"
            :render-after-expand="false"
          />
        </el-form-item>
        <el-form-item label-position="top" label="策略用途" prop="purpose">
          <el-select
            v-model="singleDialogForm.purpose"
            placeholder="请选择策略用途"
          >
            <el-option
              v-for="(item, index) in strategyPurposeDict"
              :key="index"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label-position="top" label="管控场景" prop="scene">
          <el-checkbox-group v-model="singleDialogForm.scene" size="small">
            <el-checkbox-button
              v-for="(item, index) in strategySceneDialog"
              :key="index"
              :label="item.label"
              :value="item.value"
            >
              {{ item.label }}
            </el-checkbox-button>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="saveStrategy">提交</el-button>
          <el-button @click="singleDialogVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- <el-dialog
      class="dialog card-body-0"
      style="width: 920px"
      v-model="configCommandDialogVisible"
      title="配置命令内容"
      width="920"
      :before-close="handleClose"
      :append-to-body="false"
    >
      <div class="dialog-content">
        <div class="dialog-left-content">
            <el-table ref="commandTemplateRef" :data="commandTemplateData" highlight-current-row height="250" style="width: 100%" @current-change="handleCurrentChange">
              <el-table-column prop="name" label="选择命令内容" />
            </el-table>
        </div>
        <div class="dialog-right-content">
          <el-form :model="commandConfigForm" ref="commandConfigFormRef" >
              <template v-for="(pointItem, index) in commandConfigForm.commandList" :key="index">
                <el-form-item v-if="pointItem.controlType === 'measure'" :prop="`commandList[${index}]`"  :rules="commandList.measure">
                  <el-input-number  class="el-input-number"  v-model="pointItem.measure" :min="pointItem.configList?pointItem.configList[0].minValue:0" :max="pointItem.configList?pointItem.configList[0].maxValue:0" />
                </el-form-item>
                <el-form-item v-else-if="pointItem.controlType === 'status'" :prop="`commandList[${index}]`" :rules="commandList.status">
                  <el-select v-model="pointItem.status" placeholder="请选择" >
                    <el-option v-for="(item, index) in pointItem.configList" :key="index" :label="item.name" :value="item"/>
                  </el-select>
                </el-form-item>
                <el-form-item
              v-else-if="pointItem.controlType === 'control'"
              :prop="`commandList[${index}]`"
            >
              <el-radio-button :label="index">{{pointItem.control}}</el-radio-button>
            </el-form-item>
              </template>
          </el-form>

          <div class="preview">
            <h4>效果预览</h4>
            <div class="preview-content"></div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="validateControlConfig">提交</el-button>
          <el-button @click="configCommandDialogVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog> -->
    <SpaceDialog ref="spaceDialogRef" @selectSpace="selectSpace" :multiSelect="true" />
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  reactive
} from 'vue';
import useStore from '@/store';
import { listToTree } from '@/utils';
import {ElMessage, ElMessageBox, ElTable, FormRules,ElLoading } from 'element-plus';
import { api } from '@/api/api';
// import SpaceDialog from "@/views/project/projectManage/operationControlConfig/components/SpaceDialog.vue";
import SpaceDialog from "@/views/project/projectManage/operationControlConfig/components/SpaceMultiSelectDialog.vue";
import {async} from "fast-glob";
import { ru } from 'element-plus/es/locale';
const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');
// region 全局变量
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;
// 策略用途dict
const strategyPurposeDict = app.dictMap['strategy_purpose'];
const locationTypeDict = app.dictMap['location_type'];
const strategyScene = app.dictMap['strategy_scene'];
let strategySceneDialog = ref(<any>[]);
strategySceneDialog.value = strategyScene?.map(item => ({
  label: item.name,
  value: item.code
}));
// let deviceTypeArray = ref(['E_JT_XBZ','E_JT_XSB','E_JT_BXB','E_JT_YDB']);//情报板
// let deviceTypeArray = ref(['E_JT_XSB','E_JT_XBZ_HWY','E_JT_XBZ_MXP','E_JT_XBZ_XBX','E_JT_XBZ_DNX','E_JT_XBZ_FWQ']);//情报板
let deviceTypeArray = ref(app.sysParamsMap['IntelligenceBoard']?app.sysParamsMap['IntelligenceBoard'].split(','):[]);//情报板
let monitorDeviceTypes = ref(<any>[]);
const singleFormRef = ref<any>(null);
const commandConfigFormRef = ref<any>(null);
const singleConfigFormRef = ref<any>(null);
const spaceDialogRef = ref<any>(null);
const rules = reactive<FormRules<any>>({
  name: [{ required: true, message: '请输入预案名称', trigger: 'blur' }],
  deviceType: [{ required: true, message: '请选择测控设备类型', trigger: 'blur' }],
  purpose: [{ required: true, message: '请选择策略用途', trigger: 'blur' }],
  scene: [
    {
      type: 'array',
      required: true,
      message: '请选择管控场景',
      trigger: 'blur'
    }
  ]
});
const searchForm = ref<any>({
  name: '',
  purpose: '',
  scene: '',
  deviceType: ''
});
const singleDialogVisible = ref<boolean>(false);
const singleDialogForm = ref<any>({
  id: 0,
  name: '',
  purpose: '',
  scene: [],
  deviceType: '',
  enable: false
});
const dataList = ref<Array<api.OpControlStrategy>>([]);
const operationType = ref<string>('');

// 策略配置
const selectedStrategyItem = ref<any>(null);
const isConfigEditing = ref<any>(false);
const singleStrategyConfig = ref<api.OpControlStrategyDto>({});
const ruleConigIndex = ref<any>(0);
// 里程号数据
const mileageList = ref<Array<any>>([])
const configForm = ref<any>({
  locationType:'distanceSelectedDevice',
  // direction: false,
  useLane: false,
  ruleList: []
});

const menuList = ref<Array<any>>([]);
const menuListRef = ref<any>(null);
const isShowMenu = ref<boolean>(false);
const configCommandDialogVisible = ref<boolean>(false);
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
});
// 命令模板数据
const commandTemplateData = ref<Array<any>>([]);
const currentRow = ref()
const commandConfigForm = ref<any>({
  commandList:[]
});
const currentRuleIndex = ref<number>(0); // 哪一行的rule正在配置命令
const commandTemplateRef = ref<InstanceType<typeof ElTable>>()
const currentEditingRule = ref<any>(null)
// endregion

// region 命令配置相关
onBeforeUnmount(() => {
  isShowMenu.value = false;
});

const documentClick = () => {
  document.addEventListener('click', (e) => {
    isShowMenu.value = false;
  })
};

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  let searchParam = {
    currPage: paging.value.currPage,
    pageSize: paging.value.pageSize,
    params: {}
  };
  const { name, purpose, scene, deviceType } = searchForm.value;
  let sceneName, deviceTypeName;
  if (scene) {
    sceneName = scene.substring(0, 3);
    searchParam.params[sceneName] = scene
  }
  if (deviceType) {
    const index = deviceType.indexOf('-');
    deviceTypeName = deviceType.slice(index + 1);
    searchParam.params['deviceTypeName'] = deviceTypeName
  }
  name && (searchParam.params['name'] = name)
  purpose && (searchParam.params['type'] = purpose)
  getTableList(searchParam);
  // getTableList(paging.value);
};

// 获取里程号数据
const getMileageList = async () => {
  mileageList.value = []
  const api = await proxy.$api()
  api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: 1,
    projectId: app.projectId
  }).then(res => {
    if (res && res.result && Array.isArray(res.result)) {
      // mileageList.value =(res.result || []).map(item =>  ({label: item.mileage, value: item.mileage, businessValue: item.mileageValue}))
      mileageList.value =(res.result || []).map(item =>  ({label: item.mileage, value: item.id, businessValue: item.mileageValue}))
    }
  })
}
// 添加规则
const addRule = async () => {
  const configValue = configForm.value
  let newRule
  switch (configValue.locationType) {
    case 'distanceSelectedDevice':
      newRule = {
        minDistance: undefined,
        maxDistance: undefined,
      }
      break;
    case 'mileageSelectedDevice':
      newRule = {
        startMileageId: '',
        startMileageName: '',
        endMileageId: '',
        endMileageName: ''
      }
      break;
    case 'structureSelectedDevice':
      newRule = {
        structureId: '',
        structureName: ''
      }
      break;
  }
  newRule['vId'] =generateUUID() // 添加虚拟id，用于前端作为删除的依据
  configForm.value.ruleList.push(newRule);
}

// 基于 UUID v4 的规范，生成一个随机的唯一标识符
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0; // 生成一个 0-15 的随机数
    const v = c === 'x' ? r : (r & 0x3 | 0x8); // 确保符合 UUID v4 标准
    return v.toString(16); // 转换为十六进制
  });
}

// 删除规则
// const deleteRule = async (rule) => {
//   if(rule.id) {
//     rule['useDel'] = true // 如果编辑之前的配置规则，把该条记录标记为删除，标记为删除状态的数据不会显示在页面上
//   }else {
//     const index = configForm.value.ruleList.findIndex(item => item.vId === rule.vId)
//     configForm.value.ruleList.splice(index, 1) // 如果是新增规则，直接从数组中删除
//   }
// }
const deleteRule = async (rule) => {
  if (rule.id) {
    // 编辑模式：标记删除（后端需要知道要删除哪些已有记录）
    rule['useDel'] = true;
  } else {
    // 新增模式：直接删除（因为还没保存到后端）
    const index = configForm.value.ruleList.findIndex(item => item.vId === rule.vId);
    if (index !== -1) {
      configForm.value.ruleList.splice(index, 1);
    }
  }
  // 只更新视图，不过滤数据（保持所有元素包括已标记删除的）
  configForm.value.ruleList = [...configForm.value.ruleList];
};
// const deleteRule = async (rule) => {
//   if (rule.id) {
//     // 编辑模式：标记删除
//     // rule.useDel = true;
//     rule['useDel'] = true;
//   } else {
//     // 新增模式：直接删除
//     const index = configForm.value.ruleList.findIndex(item => item.vId === rule.vId);
//     if (index !== -1) {
//       configForm.value.ruleList.splice(index, 1);
//     }
//   }
  
//   // 创建新数组引用强制更新视图
//   configForm.value.ruleList = [...configForm.value.ruleList.filter(item => !item.useDel)];
// };
// 添加空间
const addSpace = async (index) => {
  spaceDialogRef.value.open()
  ruleConigIndex.value = index
}

// 删除空间
const removeSpace = async (index) => {
  configForm.value.ruleList[index].structureId = 0;
  configForm.value.ruleList[index].structureName = '';
}
// 删除多选空间
const removeMultiSpace = async (index, strKey) => {
  configForm.value.ruleList[index].structureId.splice(strKey, 1);
  configForm.value.ruleList[index].structureName.splice(strKey, 1); 
}

const selectSpace = (dataArray: Array<any>) => {
  const structure = dataArray
  configForm.value.ruleList[ruleConigIndex.value].structureId = structure.map(item => item.id);
  configForm.value.ruleList[ruleConigIndex.value].structureName = structure.map(item => item.name);
  configForm.value.ruleList[ruleConigIndex.value].treeId = structure.map(item => item.treeId);
}

// 保存管控策略配置
const saveStrategyConfig = () => {
  singleConfigFormRef.value.validate(async (valid: any) => {
    if (valid) {
      // 保存配置
      const {direction,useLane, locationType, ruleList} = configForm.value;
      const {id, deviceTypeId} = singleStrategyConfig.value
      if(locationType === 'mileageSelectedDevice') {
        ruleList.forEach((item) => {
          item.startMileageName = mileageList.value.find(childItem => childItem.value === item.startMileageId).label
          item.endMileageName = mileageList.value.find(childItem => childItem.value === item.endMileageId).label
        })
      }
      const clonedRuleList = JSON.parse(JSON.stringify(ruleList));
      const params = {
        // direction,
        useLane,
        locationType,
        id,
        deviceTypeId,
        // ruleList:(clonedRuleList||[]).map(item => ({...item,id: ''})) // 克隆规则列表，标记删除的项
        ruleList:clonedRuleList // 克隆规则列表，标记删除的项
      }
      if(params.ruleList.length>=0){
       for (const item of params.ruleList) {
        item.controlType=parameterType.value(item.controlPointId);
        if(item.controlType=='control'){// 如果测控参数为遥控类型
          item.controlValue=item.controlOptions.find(ite=>ite.name==item.controlName)?.statusValue
        }
        if(!deviceTypeArray.value.includes(singleStrategyConfig.value.deviceTypeCode)){//非情报板类型
        item.controlCommandName=parameterName.value(item.controlPointId);
        }else{//情报板类型
          if(!item?.controlName){
            item.controlName = item.controlCommandName
          }
          item.controlType = 'board_command'
        }
        const foundItem = parameterOptions.value.find(childItem => childItem.id === item.controlPointId);
        if (foundItem&&foundItem.measurePointId) {
          item.measurePointId = foundItem.measurePointId;
        }
        if (Array.isArray(item.structureId)) {
          item.structureIds = item.structureId.join(',');
          delete item.structureId
        }else if (typeof item.structureId === 'number') {
          item.structureIds = item.structureId.toString(); 
          delete item.structureId
        }
        if (Array.isArray(item.structureName)) {
          item.structureName = item.structureName.join(',');
        }else{
          item.structureName = item.structureName
        }
       }
      }
      if(params.ruleList.length==0||!params.ruleList||params.ruleList.every(item => item.useDel === true)){
        ElMessage.error('请至少添加一条管控策略')
        return;   
      }
      const newArray = (singleStrategyConfig.value.ruleList || []).map(item => ({...item,useDel: true}));
      // params.ruleList=[...newArray,...params.ruleList,]
      let mergeList=[...newArray,...params.ruleList,]
      // params.ruleList = mergeList.map(item => {
      //   if (item.id !== undefined && (item.useDel === undefined || item.useDel === false)) {// 如果元素有 id 字段，并且 (没有 useDel 字段 或者 useDel 为 false)
      //     const { id, ...rest } = item;
      //     return rest;
      //   }
      //   return item;
      // });
      params.ruleList = filterDuplicateIds(mergeList);
      // console.log(params.ruleList,'保存数据');
      // return;
      executeSaveStrategyConfig(params) // 保存最终的策略配置
      setTimeout(function () { // 由于保存策略配置的接口时间延迟的问题，需要预留时间再去更新配置数据
        selectedStrategyItem.value && executeGetConfig(selectedStrategyItem.value.id)
      },500)
    }
  })
}
// 去除重复的id并且useDel为true的元素 如果全部为useDel为true则返回保留一条
const filterDuplicateIds = (arr) => {
  const resultMap = new Map();
  arr.forEach(item => {
    if (!resultMap.has(item.id)) {
      // 第一次见到这个id，直接添加
      resultMap.set(item.id, item);
    } else {
      const existingItem = resultMap.get(item.id);
      if (existingItem.useDel === true && item.useDel !== true) {
        // 如果已存在的是useDel为true，且当前项不为true，则替换
        resultMap.set(item.id, item);
      }
      // 其他情况（两个都为true或都不为true）保持原来的
    }
  });
  
  return Array.from(resultMap.values());
};
// const saveStrategyConfig = () => {
//   singleConfigFormRef.value.validate(async (valid: any) => {
//     if (valid) {
//       const { useLane, locationType, ruleList } = configForm.value;
//       const { id, deviceTypeId } = singleStrategyConfig.value;
//       if (locationType === 'mileageSelectedDevice') {
//         ruleList.forEach((item) => {
//           if (!item.useDel) { // 只处理未删除的项
//             item.startMileageName = mileageList.value.find(childItem => childItem.value === item.startMileageId)?.label || '';
//             item.endMileageName = mileageList.value.find(childItem => childItem.value === item.endMileageId)?.label || '';
//           }
//         });
//       }   
//       if (locationType === 'distanceSelectedDevice') {
//         ruleList.forEach((item) => {
//           item.maxDistance =  item.maxDistance.toString();
//           item.minDistance =  item.minDistance.toString();
//         });
//       }   
//       // 克隆规则列表（包含已标记删除的）
//       const clonedRuleList = JSON.parse(JSON.stringify(ruleList));     
//       const params = {
//         useLane,
//         locationType,
//         id,
//         deviceTypeId,
//         ruleList: clonedRuleList // 包含所有规则，包括 useDel: true 的
//       };
//        if(params.ruleList.length==0||!params.ruleList||params.ruleList.every(item => item.useDel === true)){
//         ElMessage.error('请至少添加一条管控策略')
//         return;   
//       }
//       // 处理每条规则数据
//       for (const item of params.ruleList) {
//         // 如果是已删除的项，跳过后续处理（或者添加删除标记）
//         if (item.useDel) {
//           // 可以添加特定的删除标识给后端
//           item.deleteFlag = true;
//           continue;
//         }       
//         item.controlType = parameterType.value(item.controlPointId);
//         if (item.controlType == 'control') {
//           item.controlValue = item.controlOptions.find(ite => ite.name == item.controlName)?.statusValue;
//         }       
//         if (!deviceTypeArray.value.includes(singleStrategyConfig.value.deviceTypeCode)) {
//           item.controlCommandName = parameterName.value(item.controlPointId);
//         } else {
//           if (!item?.controlName) {
//             item.controlName = item.controlCommandName;
//           }
//           item.controlType = 'board_command';
//         }        
//         const foundItem = parameterOptions.value.find(childItem => childItem.id === item.controlPointId);
//         if (foundItem && foundItem.measurePointId) {
//           item.measurePointId = foundItem.measurePointId;
//         }        
//         if (Array.isArray(item.structureId)) {
//           item.structureIds = item.structureId.join(',');
//           delete item.structureId;
//         } else if (typeof item.structureId === 'number') {
//           item.structureIds = item.structureId.toString(); 
//           delete item.structureId;
//         }        
//         if (Array.isArray(item.structureName)) {
//           item.structureName = item.structureName.join(',');
//         }
//       }     
//       console.log('保存参数:', params);
//       executeSaveStrategyConfig(params);   
//       setTimeout(() => {
//         selectedStrategyItem.value && executeGetConfig(selectedStrategyItem.value.id);
//       }, 500);
//     }
//   });
// };
// endregion

// region 命令列表相关
// 配置命令
const configCommandList = async (index, item,isView=false) => {
  // 点击设置
  notifyVisualizedScreenWrap('CommandPlate',{...singleStrategyConfig.value,
    isView,//是否只是预览查看
    clickItem:item,
    onSubmit(value:any){
      const {name,id,controlPointId} = value
      item.controlCommandName = name
      item.controlValue = id
      item.controlPointId = controlPointId
    }
  })
}
// endregion

// 策略配置规则
const strategyConfigRules = reactive<FormRules<any>>( {
  strategyRuleList:[{
    required: true,
    validator: (rule, value, callback) => {
      const length = configForm.value.ruleList.length;
      if(length) {
        // 起止里程号必须是同类路段的里程号的判断
        const {locationType, ruleList} = configForm.value
        if(locationType === 'mileageSelectedDevice'){
          ruleList.forEach(rule => {
            const startMileage = mileageList.value.find(item => item.value === rule.startMileageId)
            const endMileage = mileageList.value.find(item => item.value === rule.endMileageId)
            if(startMileage.label.substring(0,1) !== endMileage.label.substring(0,1)) {
              callback(new Error('请选择同类型里程号'))
              return
            }
          })
        }
        // 区间是否有交集的判断
        const flag = checkIntersection(configForm.value)
        flag.then(res => {
          if(res){
            configForm.value.locationType === 'distanceSelectedDevice' && callback(new Error('距离区间有交集'))
            configForm.value.locationType === 'mileageSelectedDevice' && callback(new Error('里程号区间有交集'))
            configForm.value.locationType === 'structureSelectedDevice' && callback(new Error('项目空间对应里程号有交集'))
          } else {
            callback()
          }
        })

      } else {
        callback(new Error('请添加管控策略'))
      }
    },
    trigger: 'change',
  }],
})

// 判断所有距离区间之间是不是有交集
// const checkIntersection = async (config: any) => {
//   let result:any[] = [], zArrMileage:any[] = [], kArrMileage:any[] = [];
//   const {locationType, ruleList} = config
//   if(ruleList){
//     if(locationType === 'distanceSelectedDevice'){
//       const intervals = ruleList.map(item => [Number(item.minDistance), Number(item.maxDistance)])
//       result = findOverlappingIntervals(intervals)
//     } else if(locationType === 'mileageSelectedDevice') {
//       ruleList.forEach(rule => {
//         const startMileage = mileageList.value.find(item => item.value === rule.startMileageId)
//         const endMileage = mileageList.value.find(item => item.value === rule.endMileageId)

//         if(startMileage.label.startsWith('Z')){
//           zArrMileage.push([startMileage.businessValue, endMileage.businessValue])
//         }
//         if(startMileage.label.startsWith('K')) {
//           kArrMileage.push([startMileage.businessValue, endMileage.businessValue])
//         }
//       })

//       result = [...findOverlappingIntervals(zArrMileage), ...findOverlappingIntervals(kArrMileage)];
//     } else if(locationType === 'structureSelectedDevice'){
//       // const ids = ruleList.map(item => item.structureId)
//       const ids = ruleList.map(item => item.structureId).flat() // 使用 flat() 展开结构 ID
//       const api = await proxy.$api();
//       const res = await api.api.structureRest.listByIds.request({ids});
//       result = findOverlappingSpace(res.result)
//     }
//   }
//   return result.length > 0
// }
// 修改判断区间是否有交集的函数start
const checkIntersection = async (config: any) => {
  let result: any[] = [], zArrMileage: any[] = [], kArrMileage: any[] = [];
  const { locationType, ruleList } = config;

  if (ruleList) {
    // 关键修改：过滤掉 useDel 为 true 的规则
    const validRules = ruleList.filter(item => !item.useDel);

    if (locationType === 'distanceSelectedDevice') {
      // 只处理有效规则
      const intervals = validRules.map(item => [Number(item.minDistance), Number(item.maxDistance)]);
      result = findOverlappingIntervals(intervals);
    } else if (locationType === 'mileageSelectedDevice') {
      validRules.forEach(rule => {
        const startMileage = mileageList.value.find(item => item.value === rule.startMileageId);
        const endMileage = mileageList.value.find(item => item.value === rule.endMileageId);
        if (startMileage && endMileage) {
          if (startMileage.label.startsWith('Z')) {
            zArrMileage.push([startMileage.businessValue, endMileage.businessValue]);
          }
          if (startMileage.label.startsWith('K')) {
            kArrMileage.push([startMileage.businessValue, endMileage.businessValue]);
          }
        }
      });
      result = [...findOverlappingIntervals(zArrMileage), ...findOverlappingIntervals(kArrMileage)];
    } else if (locationType === 'structureSelectedDevice') {
      const ids = validRules.map(item => item.structureId).flat();
      const api = await proxy.$api();
      if(ids.length>0){
      const res = await api.api.structureRest.listByIds.request({ ids });
      result = findOverlappingSpace(res.result);
      }
    }
  }
  return result.length > 0;
};
// 修改判断区间是否有交集的函数end
const findOverlappingSpace = (nodes:any[]) => {
  const results:any[] = [];
  let idsToCheck:any[] = [];

  // 将节点转换为 Map，便于快速查找
  const nodeMap = new Map(nodes.map(node => [node.id, node.treeId]));
  idsToCheck = nodes.map(node => node.id);

  // 遍历所有节点 ID 对
  for (let i = 0; i < idsToCheck.length; i++) {
    const id1 = idsToCheck[i];
    const path1 = nodeMap.get(id1);

    for (let j = 0; j < idsToCheck.length; j++) {
      if (i === j) continue; // 跳过同一个节点的比较

      const id2 = idsToCheck[j];
      const path2 = nodeMap.get(id2);

      // 如果 path1 是 path2 的前缀，说明 id1 是 id2 的祖先
      if (path2.startsWith(path1)) {
        results.push({ parent: id1, child: id2 });
      }
    }
  }

  return results;
}


const findOverlappingIntervals = (intervals) => {
  if (!intervals || intervals.length < 2) return [];

  // 按起始值排序
  intervals.sort((a, b) => a[0] - b[0]);

  const overlaps:any[] = [];
  for (let i = 0; i < intervals.length - 1; i++) {
    const current = intervals[i];
    const next = intervals[i + 1];

    if (current[1] > next[0]) {
      overlaps.push([current, next]);
    }
  }

  return overlaps;
}

const ruleList = reactive<FormRules<any>>({
  minDistance:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.minDistance !== undefined) {
        if(item.minDistance && item.maxDistance && Number(item.minDistance) > Number(item.maxDistance)) {
          callback(new Error("最小距离不能大于最大距离"));
        } else {
          callback();
        }
      } else {
        callback(new Error("请填写最小距离"));
      }
    },
    trigger: "blur"
  }],
  maxDistance:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.maxDistance) {
        if(item.minDistance && item.maxDistance && Number(item.minDistance) > Number(item.maxDistance)) {
          callback(new Error("最小距离不能大于最大距离"));
        } else {
          callback();
        }
      } else {
        callback(new Error("请填写最大距离"));
      }
    },
    trigger: "blur"
  }],
  startMileageId:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.startMileageId) {
        callback();
      } else {
        callback(new Error("请选择起始里程号"));
      }
    },
    trigger: "blur"
  }],
  endMileageId:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.endMileageId) {
        callback();
      } else {
        callback(new Error("请选择结束里程号"));
      }
    },
    trigger: "blur"
  }],
  structureId:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.structureId) {
        callback();
      } else {
        callback(new Error("请选择项目空间"));
      }
    },
    trigger: "blur"
  }],
  controlName:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.controlName) {
        callback();
      } else {
        let title
        if(item.parameter=="adjustment"||item.parameter=="control"){
          title='值不可为空'
        }else{
          title='请配置命令内容'
        }
        callback(new Error(title));
      }
    },
    trigger: "blur"
  }],
  controlValue:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.controlValue) {
        callback();
      } else {
        callback(new Error('值不可为空'));
      }
    },
    trigger: "blur"
  }],
  
  controlPointId:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.controlPointId) {
        callback();
      } else {
        callback(new Error("请选择测控参数"));
      }
    },
    trigger: "blur"
  }],
})
// 设备定位方式更改事件
// const locationTypeChange = () => {
//   configForm.value.ruleList = []
//   if (configForm.value.locationType == 'structureSelectedDevice') {
//     addRuleNotIntelligence();
//   }
// }
const suppressLocationWatch = ref(false);
// 仅在“用户手动切换”时清空 ruleList
watch(
  () => configForm.value.locationType,
  (newVal, oldVal) => {
    if (newVal === oldVal) return;
    if (suppressLocationWatch.value) return;  // 程序赋值时不清空
    // 手动切换时清空
    configForm.value.ruleList = [];
    // 结构定位时可按需补一行“空间”项
    if (newVal === 'structureSelectedDevice') {
      addRuleNotIntelligence();
    }
    // 可选：清校验
    singleConfigFormRef.value?.clearValidate?.('strategyRuleList');
  },
  { immediate: false }
);
// region 策略列表相关
// 操作按钮的具体内容
const changeMenuState = (event: any, data: any) => {
  menuList.value = [
    { name: '编辑', code: 'edit' , data: data },
    { name: '复制', code: 'copy', data:data },
    { name: '删除', code: 'delete', color: {color: 'red'}, data: data },
  ];

  if(data.enable) {
    menuList.value.splice(1, 0, { name: '停用', code: 'unable', data: data });
  } else {
    menuList.value.splice(1, 0, { name: '启用', code: 'enable', data: data});
  }

  isShowMenu.value = true;
  const clientHeight = document.body.clientHeight || 0;
  const height = menuList.value.length * 26;
  let { clientY, clientX } = event;
  if (clientY + height >= clientHeight) {
    clientY = clientY - height;
  }
  menuListRef.value.style.top = clientY + 'px';
  menuListRef.value.style.left = clientX + 'px';
};

// 操作按钮的具体执行
const handleClickMenuItem = (item: any) => {
  operationType.value = item.code;
  if(item.code === 'delete') {
    deleteStrategy(item.data);
  } else {
    updateStrategy(item.code, item.data)
  }

};

const handleClose = (done: () => void) => {
  done();
};

// 对象深度拷贝
function deepCopy(obj) {
  if (typeof obj!== 'object' || obj === null) {
    return obj;
  }

  let newObj = Array.isArray(obj)? [] : {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      newObj[key] = deepCopy(obj[key]);
    }
  }

  return newObj;
}

// 预览单类设备类型策略
const previewStrategy = () => {
  isConfigEditing.value = true;
  // todo
};

// 配置单类设备类型策略
const configureStrategy = async () => {
 // 显示加载动画
  const loading = ElLoading.service({
    lock: true,
    text: '加载中',
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.7)'
  });

  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.measureList.request({id:singleStrategyConfig.value.deviceTypeId});
   // 关闭加载动画
  loading.close();
  if (res && res.success) {
  parameterOptions.value=res.result.filter(item => item.type === 'control' || item.type === 'adjustment')
  isConfigEditing.value = true;
  suppressLocationWatch.value = true; // 开始程序赋值，暂时抑制 watch
  configForm.value = deepCopy(singleStrategyConfig.value)
  if(configForm.value.ruleList){
    await Promise.all(
      configForm.value.ruleList.map(async (item, index) => {
        item.structureId = item.structureIds?.split(',') || [item.structureId];
        item.structureName = item.structureName?.split(',');
        if (item.controlType === 'control') {
          const controlRes = await api.api.deviceTypeRest.getMeasureAndConfig.request({
            id: item.controlPointId
          });
          if (controlRes && controlRes.success) {
            item.controlOptions =
              controlRes.result && controlRes.result.controlConfigList
                ? controlRes.result.controlConfigList
                : [];
          } else {
            item.controlOptions = [];
            ElMessage.error(controlRes.message);
          }
        } else {
          item.controlOptions = [];
        }
      })
    );
  }
  // // 关闭加载动画
  // loading.close();
  // 如果设备定位和实施方向初始数据没有，给一个默认数据
  let {direction,useLane, locationType, ruleList} = configForm.value;
  !locationType && (configForm.value['locationType'] = 'distanceSelectedDevice')
  // !direction && (configForm.value['direction'] = false)
  !useLane && (configForm.value['useLane'] = false)
  !ruleList && (configForm.value['ruleList'] = [])
  // 解除抑制（放到下一帧，确保本次赋值不会触发清空）
  nextTick(() => {
      suppressLocationWatch.value = false;
    });
    isConfigEditing.value = true;
  }
};

// 选中单条策略
const tableRowClick = async (row: any) => {
  isConfigEditing.value = false;
  selectedStrategyItem.value = row;
  //获取单类策略的策略配置
  executeGetConfig(row.id)
};

// 执行某个策略配置数据
const executeGetConfig = async (id: any) => {
  //获取单类策略的策略配置
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.getConfig.request({
    id: id
  });
  if (res && res.success) {
    singleStrategyConfig.value = res.result;
    const purposeDic = strategyPurposeDict.find((item: any) => item.code === singleStrategyConfig.value.type);
    purposeDic && (singleStrategyConfig.value['typeName'] = purposeDic.name) // 策略用途
    const locationTypeDic = locationTypeDict.find((item: any) => item.code === singleStrategyConfig.value.locationType);
    locationTypeDic && (singleStrategyConfig.value['locationTypeName'] = locationTypeDic.name) // 定位方式
    // 6个策略场景
    singleStrategyConfig.value.ex1 && (singleStrategyConfig.value['ex1Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex1)['name'])
    singleStrategyConfig.value.ex2 && (singleStrategyConfig.value['ex2Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex2)['name'])
    singleStrategyConfig.value.ex3 && (singleStrategyConfig.value['ex3Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex3)['name'])
    singleStrategyConfig.value.ex4 && (singleStrategyConfig.value['ex4Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex4)['name'])
    singleStrategyConfig.value.ex5 && (singleStrategyConfig.value['ex5Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex5)['name'])
    singleStrategyConfig.value.ex6 && (singleStrategyConfig.value['ex6Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex6)['name'])
  } else {
    ElMessage.error(res.message);
  }
}

// 策略的搜索
const search = () => {
  let searchParam = {
    currPage: paging.value.currPage,
    pageSize: paging.value.pageSize,
    params: {}
  };
  const { name, purpose, scene, deviceType } = searchForm.value;
  let sceneName, deviceTypeName;
  if (scene) {
    sceneName = scene.substring(0, 3);
    searchParam.params[sceneName] = scene
  }
  if (deviceType) {
    const index = deviceType.indexOf('-');
    deviceTypeName = deviceType.slice(index + 1);
    searchParam.params['deviceTypeName'] = deviceTypeName
  }
  name && (searchParam.params['name'] = name)
  purpose && (searchParam.params['type'] = purpose)

  getTableList(searchParam);
};

// 获取策略列表数据
const getTableList = async (param: any = {}) => {
  param = {...param}; // 按更新时间倒序排列
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.list.request(param);
  if (res && res.success) {
    dataList.value = res.result.list;
    paging.value.total = res.result.total;
    dataList.value.forEach(it => {
      const dic = strategyPurposeDict.find((item: any) => item.code === it.type);
      it['typeName'] = dic ? dic.name : '';
    });
  } else {
    ElMessage.error(res.message);
  }
};

// 策略的启用、停用、新增、编辑、复制
const updateStrategy = (type: any, item: any) => {
  // 初始化表单
  singleDialogForm.value = {
    id: undefined,
    name: '',
    purpose: '',
    scene: [],
    deviceType: '',
    enable: undefined
  };

  // 启用、停用
  if (type === 'enable' || type === 'unable') {
    let message = '';
    const isEnable = type === 'enable';
    isEnable &&
      (message =
        '确定启用该策略吗？启用后，如有组合包中包含该策略，组合包中的该策略也同样会进行启用。');
    !isEnable &&
      (message =
        '确定停用该策略吗？停用后，如有组合包中包含该策略，组合包中的该策略也同样会进行停用。');
    singleDialogForm.value.id = item.id;
    singleDialogForm.value.enable = isEnable;

    ElMessageBox.confirm(message, '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning'
    })
      .then(async () => {
        let params = {
          projectId:item.projectId,
          id: item.id,
          enable: isEnable,
          deviceTypeId: item.deviceTypeId
        };
        // 执行保存操作
        executeSaveStrategy(params)
      })
      .catch(() => ElMessage.info(isEnable ? '已取消启用' : '已取消停用'));
    return;
  }

  // 新增、编辑、复制
  let scene: string[] = [];
  if (item) {
    item.name && (singleDialogForm.value.name = item.name);
    item.deviceTypeId &&
      (singleDialogForm.value.deviceType =
        item.deviceTypeId + '-' + item.deviceTypeName);
    item.type && (singleDialogForm.value.purpose = item.type);
    item.ex1 && scene.push(item.ex1);
    item.ex2 && scene.push(item.ex2);
    item.ex3 && scene.push(item.ex3);
    item.ex4 && scene.push(item.ex4);
    item.ex5 && scene.push(item.ex5);
    item.ex6 && scene.push(item.ex6);
    scene.length > 0 && (singleDialogForm.value.scene = scene);
  }

  switch (type) {
    case 'edit':
      singleDialogForm.value.id = item.id;
      break;
    case 'copy':
      singleDialogForm.value.id = item.id;
      break;
    case 'add':
      singleDialogForm.value.enable = false; // 新增时默认为false
      break;
  }
  singleDialogVisible.value = true;
};

// 保存单类设备策略配置
const saveStrategy = async () => {
  singleFormRef.value.validate(async (valid: any) => {
    if (valid) {
      // 保存参数准备
      const { id, name, purpose, scene, deviceType, enable } =
        singleDialogForm.value;
      let deviceTypeName,
        deviceTypeId,
        params: any = {};
      if (deviceType) {
        const index = deviceType.indexOf('-');
        deviceTypeName = deviceType.slice(index + 1);
        deviceTypeId = deviceType.slice(0, index);
      }

      deviceTypeName && (params['deviceTypeName'] = deviceTypeName);
      deviceTypeId && (params['deviceTypeId'] = deviceTypeId);
      projectId && (params['projectId'] = projectId);
      name && (params['name'] = name);
      purpose && (params['type'] = purpose);
      id && (params['id'] = id);
      enable !== undefined && (params['enable'] = enable);
      scene && (params['enable'] = enable);

      params = {
        ...params,
        ex1: scene.find((item: any) => item.includes('ex1_')),
        ex2: scene.find((item: any) => item.includes('ex2_')),
        ex3: scene.find((item: any) => item.includes('ex3_')),
        ex4: scene.find((item: any) => item.includes('ex4_')),
        ex5: scene.find((item: any) => item.includes('ex5_')),
        ex6: scene.find((item: any) => item.includes('ex6_'))
      };
      // 执行保存操作
      if(operationType.value === 'copy') {
        executeCopyStrategy(params)
      } else {
        executeSaveStrategy(params)
      }
    }
  });
};

// 执行策略保存操作
const executeSaveStrategy = async (params:any) => {
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.save.request(params);
  if (res && res.success) {
    ElMessage.success(res.message);
    singleDialogVisible.value = false;
    search()
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 执行策略配置保存操作
const executeSaveStrategyConfig = async (params:any) => {
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.saveConfig.request(params);
  if (res && res.success) {
    ElMessage.success(res.message);
    search()
    isConfigEditing.value= false
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 执行策略复制操作
const executeCopyStrategy = async (params:any) => {
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.duplicate.request(params);
  if (res && res.success) {
    ElMessage.success(res.message);
    singleDialogVisible.value = false;
    search()
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 删除单类设备策略
const deleteStrategy = async (val: any) => {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning'
  })
    .then(async () => {
      const api = await proxy.$api();
      const res = await api.api.opControlStrategyRest.remove.request({
        id: val.id
      });
      if (res && res.success) {
        ElMessage.success(res.message);
        search()
      } else {
        ElMessage.error(res.message);
      }
    })
    .catch(() => ElMessage.info('已取消删除'));
};

// 提前获取测控设备类型数据
async function getMonitorDeviceTypeData() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {}
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id + '-' + i.name
    }));
    monitorDeviceTypes.value = listToTree(flatData);
  }
}
// endregion

// 非情报板块管控配置start
// 新增一行
// const addRuleNotIntelligence = async () => {
//   const configValue = configForm.value
//   let newRule
//   switch (configValue.locationType) {
//     case 'distanceSelectedDevice':
//       newRule = {
//         minDistance: undefined,
//         maxDistance: undefined,
//       }
//       break;
//     case 'mileageSelectedDevice':
//       newRule = {
//         startMileageId: '',
//         startMileageName: '',
//         endMileageId: '',
//         endMileageName: ''
//       }
//       break;
//     case 'structureSelectedDevice':
//       newRule = {
//         structureId: '',
//         structureName: ''
//       }
//       break;
//   }
//   newRule['vId'] =generateUUID() // 添加虚拟id，用于前端作为删除的依据
//   configForm.value.ruleList.push(newRule);
// }
const addRuleNotIntelligence = async () => {
  const configValue = configForm.value;
  let newRule: any = {
    vId: generateUUID(), // 添加虚拟id
    controlOptions: [],  // 初始化 controlOptions
    controlPointId: '',  // 初始化 controlPointId
    controlName: '',     // 初始化 controlName
    controlValue: ''     // 初始化 controlValue
  };

  // 根据定位方式添加特定属性
  switch (configValue.locationType) {
    case 'distanceSelectedDevice':
      Object.assign(newRule, {
        minDistance: undefined,
        maxDistance: undefined
      });
      break;
    case 'mileageSelectedDevice':
      Object.assign(newRule, {
        startMileageId: '',
        startMileageName: '',
        endMileageId: '',
        endMileageName: ''
      });
      break;
    case 'structureSelectedDevice':
      Object.assign(newRule, {
        structureId: '',
        structureName: ''
      });
      break;
  }

  configForm.value.ruleList.push(newRule);
};
// const parameterOptions = [
//   { name: '遥控量', id: 'control' },
//   { name: '遥调量', id: 'adjustment' },  
// ]
// const controlOptions = [
//   { name: '0011 释义释义', id: '1' },
//   { name: '0022 释义释义', id: '2' },  
//   { name: '0033 释义释义', id: '3' },  
// ]
const parameterOptions = ref([])
const controlOptions = ref([])
// 切换测控参数
// const changeParameter = async(row,index) => {
//   const selectedOption = parameterOptions.value.find(option => option.id == row);
//   if(selectedOption.type === 'control'){
//     const api = await proxy.$api();
//     const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({id:row});
//     if(res&&res.success){
//     controlOptions.value = res.result&&res.result.controlConfigList?res.result.controlConfigList:[]
//     configForm.value.ruleList[index].controlOptions = res.result&&res.result.controlConfigList?res.result.controlConfigList:[]
//     }
//   }
// }
const changeParameter = async (row, uiIndex) => {
  if (!row) return;
  
  // 通过 UI 显示的索引找到对应的 vId
  const visibleRules = configForm.value.ruleList.filter(item => !item.useDel);
  const visibleRule = visibleRules[uiIndex];
  if (!visibleRule) return;
  
  // 使用 vId 找到实际规则对象（不依赖索引）
  const actualRule = configForm.value.ruleList.find(item => item.vId === visibleRule.vId);
  if (!actualRule) return;
  
  const selectedOption = parameterOptions.value.find(option => option.id == row);
  
  if (selectedOption && selectedOption.type === 'control') {
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({id: row});
    
    if (res && res.success) {
      const controlConfigList = res.result?.controlConfigList || [];
      
      // 直接更新找到的规则对象
      actualRule.controlOptions = controlConfigList;
      
      // 如果有选项，默认选择第一个
      // if (controlConfigList.length > 0 && !actualRule.controlName) {
      //   actualRule.controlName = controlConfigList[0].name;
      // }
    }
  } else {
    // 清空非控制类型的选项
    actualRule.controlOptions = [];
  }
  
  // 强制视图更新
  configForm.value.ruleList = [...configForm.value.ruleList];
};
// 计算属性，获取测控参数的类型
const parameterType = computed(() => {
  return (parameterId: string | number) => {
    const option = parameterOptions.value.find(option => option.id === parameterId);
    return option ? option.type : '';
  };
});
const parameterName = computed(() => {
  return (parameterId: string | number) => {
    const option = parameterOptions.value.find(option => option.id === parameterId);
    return option ? option.name : '';
  };
});
// 非情报板块管控配置end
onMounted(() => {
  getMileageList()
  documentClick()
  getMonitorDeviceTypeData();
  search();
});
</script>
<style scoped lang="scss">
.single-class {
  display: flex;
  align-items: stretch;
  height: calc(100% - 49px) !important;
  .left-content {
    //width: 50%;
    border-right: 1px solid #d9d9d9;
    flex: 1;
    height: calc(100% - 149px) !important;
    .search-content {
      margin: 0 20px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      :deep(.el-button) {
        margin-top: 20px;
      }
    }
    .talbe-content{
      .icon{
        cursor: pointer;
      }
    }
    .search-form {
      :deep(.el-form-item .el-form-item__content .el-input) {
        width: 200px !important;
      }
      :deep(.el-form-item .el-form-item__content .el-select) {
        width: 140px !important;
      }
      :deep(.el-form-item) {
        margin-top: 20px;
        margin-right: 10px;
      }
    }
    :deep(.el-table) {
      width: calc(100% - 24px);
      margin: auto;
      margin-bottom: 24px;
      height: 80% !important;
      // 背景样式
      .el-table__inner-wrapper
        .el-table__header-wrapper
        table
        thead
        > tr
        > th:nth-of-type(1)
        .cell {
        padding: 0 12px !important;
      }
      .el-table__header-wrapper .el-table__cell {
        background-color: #e1e1e1 !important;
      }
      .el-table__row:hover .el-table__cell {
        background-color: #eaeaea !important;
      }
      .el-table__cell {
        background-color: #fff !important;
      }
      .el-table__row--level-0 .el-table__cell {
        background-color: #fafafa !important;
      }
    }
  }
  .right-content {
    //width: 50%;
    flex: 1;
    padding: 27px 30px;
    .title {
      font-size: 14px;
      font-weight: 700;
      color: #8c8c8c;
      line-height: 19px;
      height: 19px;
      display: flex;
      align-items: center;
      margin-bottom: 25px;
      &::before {
        content: '';
        display: block;
        background: #1156be;
        width: 4px;
        height: 100%;
        border-radius: 2px;
        margin-right: 6px;
      }
    }
    .desc-content {
      margin-bottom: 20px;
      border: 1px solid #d9d9d9;
      border-radius: 8px;
      .desc-header {
        height: 40px;
        background: #e9e9e9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-left: 20px;
        .desc-title {
          line-height: 40px;
          font-size: 12px;
          font-weight: 700;
          color: #000000;
          flex-shrink: 0;
        }
        .label-list {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          overflow-x: auto;
          max-width: 70%;
          &::-webkit-scrollbar {
            display: none;
          }
          .label-item {
            flex-shrink: 0;
            margin-right: 10px;
            background: #ee9f18;
            border-radius: 2px;
            font-size: 12px;
            font-weight: 400;
            color: #ffffff;
            line-height: 24px;
            padding: 0 12px;
            &.active {
              background: #37a51c;
            }
          }
        }
      }
      .desc-container {
        display: flex;
        .desc-text {
          flex: 1;
          padding: 12px 20px;
          .label {
            font-size: 12px;
            font-weight: 700;
            color: #262626;
            line-height: 16px;
            display: flex;
            align-items: center;
            &::before {
              width: 8px;
              height: 8px;
              content: '';
              display: block;
              background: #1156be;
              border-radius: 50%;
              margin-right: 8px;
            }
          }
          .desc-info {
            margin-left: 16px;
            margin-top: 10px;
            font-size: 12px;
            font-weight: 400;
            color: #262626;
            line-height: 16px;
            display: flex;
            align-items: center;
            > div {
              &:nth-of-type(1) {
                width: 80px;
              }
              &:nth-of-type(2) {
                width: 193px;
              }
              &:nth-of-type(3) {
                width: 193px;
              }
            }
          }
          .empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            div {
              margin-top: 5px;
              font-size: 12px;
              font-weight: 400;
              color: #262626;
              line-height: 17px;
            }
            img {
              width: 56px;
            }
          }
        }
        .desc-btn {
          background: #e6f0ff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 48px;
          flex-shrink: 0;
          padding: 18px 0;
          .icon {
            cursor: pointer;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-size: 12px;
            font-weight: 400;
            color: #262626;
            margin-bottom: 16px;
            &:last-of-type {
              margin-bottom: 0;
            }
            &:hover {
              color: #1156be;
            }
          }
        }
      }
    }
    .desc-update {
      :deep(.el-form) {
        margin: 0 20px;
      }
      .desc-info {
        width: 100%;
        background: #e9e9e9;
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        display: flex;
        flex-direction: column;
        padding: 8px 18px;
        line-height: 16px;
        font-size: 12px;
        font-weight: 400;
        color: #8c8c8c;
        span:nth-of-type(2) {
          margin-top: 8px;
        }
      }
      .footer-btn {
        border-top: 1px solid #d9d9d9;
        height: 51px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .tips{
          padding-left: 10px;
          font-size: 14px;
          width: calc(100% - 182px);
        }
      }

      .strategy-header {
        width: 100%;
        height: 44px;
        display: flex;
        background-color: #D9D9D9;
        align-items: center;
        padding-left: 10px;
        margin-top:14px;
        margin-bottom: 10px;
        > :nth-child(1){
          width: 250px;
        }
        > :nth-child(2){
          flex: 1;
        }
        > :nth-child(3){
          width: 100px;
          text-align: center;
        }
      }
      .strategyCur{
        //  > :nth-child(2){
        //   flex: 1;
        // }
        // > :nth-child(3){
        //   width: 200px;
        //   text-align: left;
        // }
        width: 100%;
        // height: 44px;
        max-height: 100px !important;
        overflow-y: auto;
        display: flex;
        background-color: #D9D9D9;
        align-items: center;
        padding-left: 10px;
        margin-top:14px;
        margin-bottom: 10px;
        > :nth-child(1){
          width: 250px;
        }
         > :nth-child(2){
          width: 140px;
        }
        > :nth-child(3){
          flex: 1;
          text-align: left;
        }
       
      }
      .strategy-content{
        width: 100%;
        max-height: calc(100vh - 680px);
        overflow-y: auto;
        padding-bottom: 10px;
        .rule-content{
          :deep(.el-form-item--default){
            margin-top: 0;
          }
          width: 100%;
          // height: 44px;
          max-height: 100px !important;
          overflow-y: auto;
          display: flex;
          align-items: center;
          padding-left: 10px;
          border:1px solid #EDF0F5;
          .selected-dom-other{
            width: 250px!important;
            .selected-dom{
              width: 110px!important;
              font-size: 12px!important;
              :deep(.el-select__placeholder){
                font-size: 12px!important;
              }
            }
            :deep(.el-select__wrapper){
              padding: 0 10px;
              min-height: 32px;
            }
          }
          >:nth-child(1){
            width: 250px;
            display: flex;
            > div{
              width: 105px!important;
            }
            .selected-button{
              width: 45px!important;
              font-size: 12px!important;
            }
            :deep(.el-input-group__append){
              padding: 0 2px!important;
            }
          }
          >:nth-child(2){
            flex: 1;
            .el-input--default{
              width: 100%!important;
            }
          }
          >:nth-child(3){
            width: 100px;
            display: flex;
            justify-content: center;
            > i{
              cursor: pointer;
              font-size: 18px;
              margin-left: 8px;
            }
            > i:nth-child(1){
              margin-left: 0;
            }
          }
        }
      }
    }
    :deep(.el-table__empty-block) {
      align-items: start;
    }
  }
}
.menu-list {
  box-sizing: border-box;
  border: 0.5px solid #dbdbdb;
  border-radius: 2px;
  background: #ffffff;
  position: fixed;
  color: #262626;
  z-index: 2;
  .menu-item {
    white-space: nowrap;
    border-top: 0.5px solid #d9d9d9;
    line-height: 26px;
    font-size: 14px;
    font-weight: 350;
    padding: 0 14px;
    cursor: pointer;
    &:nth-of-type(1) {
      border: none;
    }
  }
}
:deep(.el-table) {
  // 背景样式
  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }
  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }
  .el-table__cell {
    background-color: #fff !important;
  }
  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
  .el-table__body-wrapper  tr td:first-child .cell {
    padding: 0 0px 0 16px !important;
  }
}
:deep(.el-form-item__label) {
  text-align-last: initial;
}
:deep(.el-dialog) {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
    .el-button--primary {
      background-color: var(--el-button-bg-color) !important;
      &:hover {
        background-color: var(--el-button-hover-bg-color) !important;
      }
    }
  }

  .el-checkbox-button.is-checked .el-checkbox-button__inner {
    background-color: #ee9f18;
    border-color: #ee9f18;
  }
  .el-checkbox-button {
    width: 90px;
    height: 30px;
    margin-right: 13px;
    margin-bottom: 8px;
    span {
      width: 100%;
      padding: 8px 15px;
      border-radius: 3px;
      border-color: transparent;
      background-color: #edf0f5;
    }
  }
}
:deep(.card-body-0 .el-dialog__body) {
  padding: 0 !important;
}
.dialog {
  .label-list {
    display: flex;
    flex-wrap: wrap;
    gap: 13px 8px;
    margin-bottom: 20px;
    .label-item {
      border-radius: 4px;
      background: #efefef;
      color: #000000;
      font-size: 12px;
      line-height: 30px;
      padding: 0 21px;
      cursor: pointer;
      &.active {
        background-color: #ee9f18;
        color: #fff;
      }
    }
  }
  .dialog-content {
    display: flex;
    align-items: stretch;
    height: 520px;
    .dialog-left-content {
      width: 319px;
      max-width: 319px;
      box-sizing: border-box;
      flex-shrink: 0;
      padding: 0 19px 0 30px;
      border-right: 1px solid #d9d9d9;
      height: 100%;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 0;
        line-height: 53px;
      }
      :deep(.el-table){
        .el-table__row:hover .el-table__cell {
          background-color: #1156BE !important;
          color: #fff;
        }
        .current-row .el-table__cell {
          background-color: #1156BE !important;
          color: #fff;
        }
        .el-table__header{
          min-height: 38px !important;
          .cell{
            padding: 0 !important;
          }
        }
        thead tr{
          th{
            background-color: #fff!important;
          }
        }
        .el-table__row{
          height: 38px;
        }
      }
      .list-content {
        height: calc(100% - 53px - 25px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .list-item {
          padding: 0 16px;
          background: #fafafa;
          cursor: pointer;
          &.active {
            background: #1156be;
            color: #fff;
            cursor: initial;
          }
        }
      }
      line-height: 43px;
    }
    .dialog-right-content {
      flex: 1;
      padding: 0 30px 0 16px !important;
      .params-list {
        display: flex;
        justify-content: space-between;
        width: 100%;
        .list-item {
          width: 138px;
          > div {
            width: 100% !important;
          }
        }
      }
      .el-select {
        margin-top: 14px !important;
        width: 138px !important;
      }
      .el-input-number {
        width: 138px !important;
        :deep(.el-input__inner){
          text-align: center !important;
        }
      }
      .preview {
        margin-top: 52px;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
          line-height: 19px;
        }
        .preview-content {
          height: 191px;
          background: #fafafa;
          border-radius: 4px;
        }
      }
    }
  }
  .update-dialog {
    margin-bottom: 20px;
  }
}
.structure-name {
  white-space: normal; 
  overflow-wrap: break-word; 
  word-wrap: break-word; 
  max-width: 100%; 
}
</style>

<style>
.custom-dropdown .el-select-dropdown .el-select-dropdown__item{
  font-size: 12px !important;
  padding: 0 10px !important;
}
</style>
