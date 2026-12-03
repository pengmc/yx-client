const { NodeSSH } = require('node-ssh');
const ssh = new NodeSSH();

console.log('🚀 开始上传...');

ssh.connect({
  host: '121.89.84.202',
  username: 'root',
  password: 'iq200102.', // 如果密码有特殊字符，用反引号包裹，例如 `my$password`
  tryKeyboard: true
}).then(() => {
  return ssh.putDirectory('./dist', '/html/yxshop/', {
    recursive: true
  });
}).then(() => {
  console.log('✅ 部署成功！');
  ssh.dispose();
}).catch(err => {
  console.error('❌ 部署失败:', err);
  ssh.dispose();
});