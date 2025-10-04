/**
 * API检查和权限验证工具模块
 */

export class APIChecker {
  /**
   * 检查AI API可用性
   */
  static async checkAPIAvailability() {
    console.log('🔍 Checking AI API availability...');
    
    // 检查权限策略
    console.log('Checking permissions policy...');
    const permissionsPolicy = document.featurePolicy || document.permissionsPolicy;
    if (permissionsPolicy) {
      console.log('Permissions Policy available');
      console.log('Writer allowed:', permissionsPolicy.allowsFeature('writer'));
      console.log('Rewriter allowed:', permissionsPolicy.allowsFeature('rewriter'));
      console.log('Summarizer allowed:', permissionsPolicy.allowsFeature('summarizer'));
      console.log('Proofreader allowed:', permissionsPolicy.allowsFeature('proofreader'));
    } else {
      console.warn('Permissions Policy not available');
    }
    
    const apis = {
      'Writer': 'Writer API',
      'Rewriter': 'Rewriter API', 
      'Summarizer': 'Summarizer API',
      'Proofreader': 'Proofreader API'
    };

    const results = {};
    
    let availableCount = 0;
    let totalCount = Object.keys(apis).length;
    
    for (const [api, name] of Object.entries(apis)) {
      results[api] = api in self;
      console.log(`${api} available:`, results[api]);
      
      if (results[api]) {
        availableCount++;
      } else {
        console.error(`❌ ${api} not available`);
      }
    }

    // 根据可用API数量显示不同状态
    if (availableCount === totalCount) {
      console.log('✅ All APIs available:', results);
    } else if (availableCount >= 3) {
      console.log('⚠️ Most APIs available:', results);
    } else {
      console.log(`❌ Most APIs not available (${availableCount}/${totalCount})`);
    }
    
    // 返回可用的API列表
    return Object.keys(results).filter(api => results[api]);
  }

  /**
   * 检查权限策略
   */
  static checkPermissionsPolicy() {
    console.log('🔒 Checking permissions policy...');
    
    const permissionsPolicy = document.featurePolicy || document.permissionsPolicy;
    if (!permissionsPolicy) {
      console.warn('⚠️ Permissions Policy not available');
      return false;
    }
    
    const requiredFeatures = ['writer', 'rewriter', 'summarizer', 'proofreader'];
    const results = {};
    
    for (const feature of requiredFeatures) {
      results[feature] = permissionsPolicy.allowsFeature(feature);
      console.log(`${feature} allowed:`, results[feature]);
    }
    
    // 对于Chrome扩展，如果API可用但权限策略检查失败，我们仍然允许使用
    // 因为扩展环境中的权限策略检查可能不准确
    const apiAvailable = {
      'writer': 'Writer' in self,
      'rewriter': 'Rewriter' in self,
      'summarizer': 'Summarizer' in self,
      'proofreader': 'Proofreader' in self
    };
    
    console.log('API availability:', apiAvailable);
    
    // 如果API实际可用，即使权限策略检查失败也允许使用
    const effectiveResults = {};
    for (const feature of requiredFeatures) {
      effectiveResults[feature] = results[feature] || apiAvailable[feature];
      console.log(`${feature} effectively allowed:`, effectiveResults[feature]);
    }
    
    const allAllowed = Object.values(effectiveResults).every(Boolean);
    console.log('All permissions effectively allowed:', allAllowed);
    
    return allAllowed;
  }

  /**
   * 显示API状态
   */
  static displayAPIStatus(container) {
    const apis = {
      'Writer': 'Writer API',
      'Rewriter': 'Rewriter API', 
      'Summarizer': 'Summarizer API',
      'Proofreader': 'Proofreader API'
    };

    const results = {};
    let availableCount = 0;
    let totalCount = Object.keys(apis).length;
    
    for (const [api, name] of Object.entries(apis)) {
      results[api] = api in self;
      if (results[api]) availableCount++;
    }

    const status = document.createElement('div');
    status.className = 'status';
    
    // 根据可用API数量显示不同状态
    if (availableCount === totalCount) {
      console.log('✅ All APIs available:', results);
      status.textContent = '✅ 所有AI API已就绪';
      status.className = 'status success';
    } else if (availableCount >= 3) {
      console.log('⚠️ Most APIs available:', results);
      status.textContent = `⚠️ 部分API可用 (${availableCount}/${totalCount})，Proofreader API需要单独注册源试用`;
      status.className = 'status error';
      
      // 添加详细说明
      const details = document.createElement('div');
      details.className = 'status';
      details.style.fontSize = '12px';
      details.style.marginTop = '8px';
      details.innerHTML = `
        <strong>Proofreader API注册步骤：</strong><br>
        1. 访问 <a href="https://developer.chrome.com/origintrials" target="_blank">Chrome源试用页面</a><br>
        2. 注册Proofreader API试用<br>
        3. 获取令牌并更新manifest.json<br>
        4. 重新加载扩展
      `;
      container.insertBefore(status, container.querySelector('.tabs'));
      container.insertBefore(details, container.querySelector('.tabs'));
    } else {
      status.textContent = `❌ 大部分API不可用 (${availableCount}/${totalCount})，请检查Chrome AI设置`;
      status.className = 'status error';
    }
    
    container.insertBefore(status, container.querySelector('.tabs'));
    
    // 返回可用的API列表
    return Object.keys(results).filter(api => results[api]);
  }
}
