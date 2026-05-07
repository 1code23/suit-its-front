/**
 * 用于发布 - 使用 node-ssh 替代方案（更可靠地拷贝所有文件，包括隐藏文件）
 * 使用方法: 先安装 node-ssh: npm install --save-dev node-ssh
 * 然后运行: esno publish-ssh.ts
 */
import { NodeSSH } from 'node-ssh';
import chalk from 'chalk';
import * as path from 'path';
import * as fs from 'fs';

const hostInfo = {
  host: '192.168.99.92',
  port: 22,
  username: 'root',
  password: 'fuX%xi3cB5',
  remotePath: '/data/soft/nginx/html/its-view',
};

const distPath = path.resolve('./dist');

if (!fs.existsSync(distPath)) {
  console.log(chalk.red('错误: dist 目录不存在，请先执行构建命令 (npm run build:prod)'));
  process.exit(1);
}

async function publish() {
  const ssh = new NodeSSH();

  try {
    console.log(chalk.blue(`正在连接到服务器 ${hostInfo.host}...`));
    await ssh.connect({
      host: hostInfo.host,
      port: hostInfo.port,
      username: hostInfo.username,
      password: hostInfo.password,
    });

    console.log(chalk.blue(`开始上传文件: ${distPath} -> ${hostInfo.remotePath}`));

    // 使用 putDirectory 方法，可以确保所有文件（包括隐藏文件）都被上传
    await ssh.putDirectory(distPath, hostInfo.remotePath, {
      recursive: true,
      concurrency: 5,
      validate: (itemPath) => {
        // 不过滤任何文件，包括隐藏文件
        return true;
      },
      tick: (localPath, remotePath, error) => {
        if (error) {
          console.log(chalk.red(`上传失败: ${localPath}`));
        } else {
          console.log(chalk.gray(`已上传: ${path.relative(distPath, localPath)}`));
        }
      },
    });

    console.log(chalk.green('Success! 成功发布到服务器!'));
    console.log(chalk.green(`文件已上传到: ${hostInfo.host}:${hostInfo.remotePath}`));

    ssh.dispose();
  } catch (error: any) {
    console.log(chalk.red('发布失败:'));
    console.log(chalk.red(error.message || error));
    ssh.dispose();
    process.exit(1);
  }
}

publish();
