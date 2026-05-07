import { ref, computed, createVNode, render } from 'vue';
import { ElMessage } from 'element-plus';
import type { UploadFile, UploadInstance, UploadProps, UploadUserFile } from 'element-plus';
import useStore from '@/store';
import ShowImg from '@/components/ShowImg/index.vue';

const { app } = useStore();

// 文件类型常量
const FILE_TYPES = {
  IMAGE: ['jpg', 'jpeg', 'png'] as const,
  VIDEO: ['mp4', 'avi', 'mov', 'flv'] as const
} as const;

type ImageType = (typeof FILE_TYPES.IMAGE)[number];
type VideoType = (typeof FILE_TYPES.VIDEO)[number];
type FileType = ImageType | VideoType;

type ApiMethods = {
  docRest: {
    attachList: {
      request: (params: { docId: number }) => Promise<{ result: Array<Record<string, any>> }>;
    };
    uploadDoc: {
      request: (query: Record<string, never>, params: { data: FormData }) => Promise<{ result: Record<string, any> }>;
    };
    deleteAttach: {
      request: (params: { id: number }) => Promise<{ result: boolean }>;
    };
  };
};

interface ApiInstance {
  api: ApiMethods;
}

// 文件上传配置接口
interface FileUploadConfig {
  apiInstance: Promise<ApiInstance>; // api实例
  maxFiles?: number; // 最大文件数量
  maxSize?: number; // 单位：MB
  acceptTypes?: FileType[]; // 接受的文件类型
  acceptMimeTypes?: string[]; // 接受的 MIME 类型
}

/**
 * 文件上传组合式函数
 * @param config 上传配置对象，包含以下属性：
 * - apiInstance: API实例，用于文件上传和删除操作，必传(proxy.$api())
 * - maxFiles: 最大允许上传的文件数量，默认为9
 * - maxSize: 单个文件最大大小(MB)，默认为10MB
 * - acceptTypes: 接受的文件类型数组，如['jpg', 'png', 'mp4']
 * - acceptMimeTypes: 接受的MIME类型数组，如['image/jpeg', 'video/mp4']
 */
export function useFileUpload(config: FileUploadConfig) {
  if (!config.apiInstance) {
    throw new Error('api实例未传入！');
  }

  const { apiInstance, maxFiles = 9, maxSize = 10, acceptTypes, acceptMimeTypes } = config;

  // api实例
  let apiRequest: ApiMethods;
  // 文件列表
  const fileList = ref<UploadUserFile[]>([]);
  // 上传组件实例
  const fileRef = ref<UploadInstance>();
  // 待删除的文件ID列表
  const delFileIds: number[] = [];
  let showImgInstance: any = null;
  let showImgContainer: HTMLElement | null = null;

  /**
   * 初始化api实例
   */
  const initApiFunc = async () => {
    const { api } = await apiInstance;
    apiRequest = api;
  };

  initApiFunc();

  /**
   * 获取接受的文件类型字符串
   */
  const getAcceptString = computed(() => {
    if (acceptMimeTypes?.length) {
      return acceptMimeTypes.join(',');
    }
    if (acceptTypes?.length) {
      return acceptTypes
        .map(type => {
          if (FILE_TYPES.IMAGE.includes(type as ImageType)) {
            return `image/${type}`;
          }
          if (FILE_TYPES.VIDEO.includes(type as VideoType)) {
            return `video/${type}`;
          }
          return '';
        })
        .filter(Boolean)
        .join(',');
    }
    return 'image/jpg,image/jpeg,image/png,video/mp4,video/avi,video/mov,video/flv';
  });

  /**
   * 获取文件列表
   * @param docId 文档ID
   * @param fileType 文件类型
   */
  const getFileList = async (docId: number, fileType?: 'image' | 'video' | undefined): Promise<void> => {
    try {
      const { result } = await apiRequest.docRest.attachList.request({ docId });
      fileList.value = result
        .filter((v: any) => (fileType ? v.contentType.includes(fileType) : true))
        .map((v: any) => ({
          uid: v.id,
          name: v.originalFileName,
          url: `${app.fileUrl}img/${v.fileName}`,
          status: 'success'
        }));
    } catch (error) {
      console.error('获取文件列表失败:', error);
      ElMessage.error('获取文件列表失败');
      throw error;
    }
  };

  /**
   * 判断是否为视频文件
   * @param fileName 文件名
   */
  const isUploadVideo = (fileName: string): boolean => {
    const ext = fileName.substring(fileName.lastIndexOf('.') + 1).toLowerCase() as FileType;
    return FILE_TYPES.VIDEO.includes(ext as VideoType);
  };

  /**
   * 验证文件类型
   * @param file 文件对象
   */
  const validateFileType = (file: File): boolean => {
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase() as FileType;

    // 如果指定了接受的文件类型，则只允许这些类型
    if (acceptTypes?.length) {
      const isValidType = acceptTypes.includes(ext);
      if (!isValidType) {
        const typeNames = acceptTypes.map(type => {
          if (FILE_TYPES.IMAGE.includes(type as ImageType)) return '图片';
          if (FILE_TYPES.VIDEO.includes(type as VideoType)) return '视频';
          return type;
        });
        ElMessage.error(`只能上传${typeNames.join('/')}类型文件`);
        return false;
      }
      return true;
    }

    // 默认验证所有支持的类型
    const isValidType = [...FILE_TYPES.IMAGE, ...FILE_TYPES.VIDEO].includes(ext);
    if (!isValidType) {
      ElMessage.error(`只能上传${FILE_TYPES.IMAGE.join('/')}类型图片或${FILE_TYPES.VIDEO.join('/')}类型视频`);
      return false;
    }
    return true;
  };

  /**
   * 验证文件大小
   * @param file 文件对象
   */
  const validateFileSize = (file: File): boolean => {
    const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
    if (!isLtMaxSize) {
      ElMessage.error(`文件大小不能超过 ${maxSize}MB`);
      return false;
    }
    return true;
  };

  /**
   * 上传前验证
   */
  const handleBeforeUpload: UploadProps['beforeUpload'] = (file: File) => {
    return validateFileType(file) && validateFileSize(file);
  };

  /**
   * 处理文件超出限制
   */
  const handleExceed: UploadProps['onExceed'] = () => {
    ElMessage.warning(`最多允许上传${maxFiles}个文件`);
  };

  /**
   * 处理文件删除
   * @param uploadFile 上传的文件
   * @param index 文件索引
   */
  const handleRemove = (uploadFile: UploadFile, index: number) => {
    if (uploadFile.status === 'success') {
      delFileIds.push(uploadFile.uid);
    }
    fileList.value.splice(index, 1);
  };

  /**
   * 处理文件预览
   * @param index 文件索引
   * @param isVideo 是否为视频
   */
  const handlePreview = (index: number, isVideo: boolean) => {
    if (isVideo) {
      const video = document.getElementById('video-' + index) as any;
      if (video) {
        if (document.fullscreenEnabled) {
          video.requestFullscreen();
        } else {
          video.webkitEnterFullScreen?.();
        }
        video.play();
      }
    } else {
      const imgUrl = fileList.value[index].url || '';
      handleShowPreviewImg(imgUrl);
    }
  };

  /**
   * 指令处理图片预览
   * @param imgUrl 图片地址
   */
  const handleShowPreviewImg = (imgUrl: string) => {
    if (!showImgContainer) {
      showImgContainer = document.createElement('div');
      document.body.appendChild(showImgContainer);
    }

    if (showImgInstance) {
      render(null, showImgContainer);
      showImgInstance = null;
    }

    showImgInstance = createVNode(ShowImg, {
      imgUrl,
      onClose: () => {
        render(null, showImgContainer!);
        showImgInstance = null;
      }
    });
    render(showImgInstance, showImgContainer);
  };

  /**
   * 上传单个文件
   * @param file 文件对象
   * @param uploadId 已存在的附件ID
   */
  const handleUpload = async (file: File, uploadId: number | undefined): Promise<number | undefined> => {
    const formData = new FormData();
    formData.append('attach', file);

    if (uploadId) {
      formData.append('docId', uploadId.toString());
    }

    try {
      const { result } = await apiRequest.docRest.uploadDoc.request({}, { data: formData });
      return result.id;
    } catch (error) {
      console.error('文件上传失败:', error);
      ElMessage.error('文件上传失败');
      throw error;
    }
  };

  /**
   * 批量上传文件
   * @param files 文件列表
   * @param existingId 已存在的附件ID
   */
  const handleBatchUploadFiles = async (
    files: UploadUserFile[],
    existingId: number | undefined
  ): Promise<number | undefined> => {
    let uploadId = existingId;
    for (const file of files) {
      if (file.status === 'ready' && file.raw) {
        uploadId = await handleUpload(file.raw, uploadId);
      }
    }
    return uploadId;
  };

  /**
   * 批量删除文件
   * @param ids 文件ID列表
   */
  const handleBatchDeleteFiles = async (ids: number[]): Promise<void> => {
    if (ids.length > 0) {
      try {
        await Promise.all(ids.map(id => apiRequest.docRest.deleteAttach.request({ id })));
      } catch (error) {
        console.error('文件删除失败:', error);
        ElMessage.error('文件删除失败');
        throw error;
      }
    }
  };

  /**
   * 重置上传状态
   */
  const resetUpload = () => {
    fileList.value = [];
    delFileIds.length = 0;
    if (fileRef.value) {
      fileRef.value.clearFiles();
    }
  };

  return {
    fileList,
    fileRef,
    delFileIds,
    isUploadVideo,
    handleBeforeUpload,
    handleExceed,
    handleRemove,
    handlePreview,
    handleUpload,
    handleBatchUploadFiles,
    handleBatchDeleteFiles,
    getFileList,
    resetUpload,
    getAcceptString
  };
}
