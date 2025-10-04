/**
 * 权限策略检查脚本
 * 在控制台中运行以检查Chrome AI API的权限状态
 */

function checkPermissionsPolicy() {
  console.log('🔒 检查Chrome AI API权限策略...');
  
  // 检查权限策略API是否可用
  const permissionsPolicy = document.featurePolicy || document.permissionsPolicy;
  
  if (!permissionsPolicy) {
    console.error('❌ Permissions Policy API不可用');
    return false;
  }
  
  console.log('✅ Permissions Policy API可用');
  
  // 检查各个AI API的权限
  const aiFeatures = {
    'writer': 'Writer API',
    'rewriter': 'Rewriter API', 
    'summarizer': 'Summarizer API',
    'proofreader': 'Proofreader API'
  };
  
  const results = {};
  let allAllowed = true;
  
  for (const [feature, name] of Object.entries(aiFeatures)) {
    const allowed = permissionsPolicy.allowsFeature(feature);
    results[feature] = allowed;
    
    const status = allowed ? '✅' : '❌';
    console.log(`${status} ${name}: ${allowed ? '允许' : '拒绝'}`);
    
    if (!allowed) {
      allAllowed = false;
    }
  }
  
  console.log('='.repeat(50));
  
  if (allAllowed) {
    console.log('🎉 所有Chrome AI API权限都已正确配置！');
  } else {
    console.log('⚠️ 部分Chrome AI API权限未配置，请检查：');
    console.log('1. 确保已加入Chrome AI Early Preview Program');
    console.log('2. 检查Chrome版本是否支持Chrome AI');
    console.log('3. 重新加载扩展');
    console.log('4. 重启Chrome浏览器');
  }
  
  return results;
}

function checkAPIAvailability() {
  console.log('🤖 检查Chrome AI API可用性...');
  
  const apis = {
    'Writer': 'Writer' in self,
    'Rewriter': 'Rewriter' in self,
    'Summarizer': 'Summarizer' in self,
    'Proofreader': 'Proofreader' in self
  };
  
  const results = {};
  let allAvailable = true;
  
  for (const [name, available] of Object.entries(apis)) {
    results[name] = available;
    const status = available ? '✅' : '❌';
    console.log(`${status} ${name}: ${available ? '可用' : '不可用'}`);
    
    if (!available) {
      allAvailable = false;
    }
  }
  
  console.log('='.repeat(50));
  
  if (allAvailable) {
    console.log('🎉 所有Chrome AI API都可用！');
  } else {
    console.log('⚠️ 部分Chrome AI API不可用，请检查：');
    console.log('1. 确保已加入Chrome AI Early Preview Program');
    console.log('2. 检查Chrome版本');
    console.log('3. 确认在支持的页面中使用');
  }
  
  return results;
}

function checkEnvironment() {
  console.log('🌍 检查运行环境...');
  
  const environment = {
    'Chrome版本': navigator.userAgent.includes('Chrome') ? 'Chrome浏览器' : '非Chrome浏览器',
    'HTTPS': location.protocol === 'https:' ? '是' : '否',
    '安全上下文': isSecureContext ? '是' : '否',
    '当前域名': location.hostname,
    '页面URL': location.href
  };
  
  for (const [key, value] of Object.entries(environment)) {
    const status = (key === 'HTTPS' && value === '是') || 
                  (key === '安全上下文' && value === '是') ||
                  (key === 'Chrome版本' && value === 'Chrome浏览器') ? '✅' : '⚠️';
    console.log(`${status} ${key}: ${value}`);
  }
  
  return environment;
}

function fullDiagnostic() {
  console.log('🔍 开始完整诊断...');
  console.log('='.repeat(60));
  
  const results = {
    environment: checkEnvironment(),
    permissions: checkPermissionsPolicy(),
    apis: checkAPIAvailability()
  };
  
  console.log('='.repeat(60));
  console.log('📊 诊断完成');
  
  // 提供修复建议
  const issues = [];
  
  if (!results.environment['HTTPS'] || !results.environment['安全上下文']) {
    issues.push('❌ 非安全上下文 - 请在HTTPS页面中使用');
  }
  
  if (!results.environment['Chrome版本'].includes('Chrome')) {
    issues.push('❌ 非Chrome浏览器 - 请使用Chrome浏览器');
  }
  
  const permissionsAllowed = Object.values(results.permissions).every(Boolean);
  if (!permissionsAllowed) {
    issues.push('❌ 权限策略未正确配置');
  }
  
  const apisAvailable = Object.values(results.apis).every(Boolean);
  if (!apisAvailable) {
    issues.push('❌ 部分AI API不可用');
  }
  
  if (issues.length === 0) {
    console.log('🎉 所有检查都通过！扩展应该可以正常工作。');
  } else {
    console.log('⚠️ 发现以下问题：');
    issues.forEach(issue => console.log(issue));
    console.log('\n💡 修复建议：');
    console.log('1. 重新加载扩展');
    console.log('2. 重启Chrome浏览器');
    console.log('3. 确认已加入Chrome AI Early Preview Program');
    console.log('4. 检查Chrome版本是否为最新');
  }
  
  return results;
}

// 导出到全局作用域
window.permissionsCheck = {
  checkPermissionsPolicy,
  checkAPIAvailability,
  checkEnvironment,
  fullDiagnostic
};

console.log('🛠️ 权限检查工具已加载！');
console.log('使用方法：');
console.log('- permissionsCheck.fullDiagnostic() - 完整诊断');
console.log('- permissionsCheck.checkPermissionsPolicy() - 检查权限策略');
console.log('- permissionsCheck.checkAPIAvailability() - 检查API可用性');
console.log('- permissionsCheck.checkEnvironment() - 检查运行环境');

// 自动运行完整诊断
console.log('🚀 自动运行完整诊断...');
fullDiagnostic();
