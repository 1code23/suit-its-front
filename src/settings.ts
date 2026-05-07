interface DefaultSettings {
  title: string;
  showSettings: boolean;
  tagsView: boolean;
  fixedHeader: boolean;
  sidebarLogo: boolean;
  errorLog: string;
  appMainHeight: number;
}

const defaultSettings: DefaultSettings = {
  title: 'suit-admin',
  showSettings: true,
  tagsView: true,
  fixedHeader: false,
  // 是否显示Logo
  sidebarLogo: true,
  errorLog: 'production',
  appMainHeight: 0
};

export default defaultSettings;
