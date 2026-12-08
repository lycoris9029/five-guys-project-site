// 修改此文件即可更新成员、分工、各次交付和资源链接。
// 未提供的信息保持待补充；不要把示例状态当作真实交付状态。
window.PROJECT_DATA = {
  members: [
    { initials: 'LN', name: 'Luyu Niu', role: 'Project Manager', cases: ['Search Available Jobs','Create and Publish a Job Posting','Manage Accounts and Roles'] },
    { initials: 'YM', name: 'Yuting Mei', role: 'Design Engineer', cases: ['Submit Job Application','Save Job Posting','Manage Job Posting'] },
    { initials: 'XC', name: 'Xinyi Chen', role: 'Requirements Engineer', cases: ['Register Account','User Login','Update Applicant Profile'] },
    { initials: 'PC', name: 'Peter Chen', role: 'Quality Assurance Engineer', cases: ['Update Application Stage', 'Review Submitted Applications'] },
    { initials: 'SH', name: 'Spencer Hammack', role: 'Project Librarian', cases: ['Track Application Stage','Withdraw an Application','Extend to Job Offer'] }
  ],
  iterations: [
    { name: 'Iteration 1', short: 'Analysis & design', status: 'DELIVERED RELEASE v1.0', title: 'Start with a shared understanding.', description: 'Requirements and design artifacts establish the scope and structure of the recruiting system.', items: ['Project vision and requirements', 'Fully dressed use cases and domain model', 'Sequence diagrams and design class diagram'], url: 'https://github.com/baylor-csi5324-team3/recruiting-system/releases/tag/v1.0', linkLabel: 'View iteration 1 deliverables' },
    { name: 'Iteration 2', short: 'Implementation & review', status: 'DELIVERED RELEASE v2.5', title: 'Turn the design into working software.', description: 'Bring together implementation progress, interface evidence, and the next steps for delivery.', items: ['Current implementation status and roadblocks', 'UI screenshots with use case owner and backend connection status', 'Updated documentation, sequence diagrams, and class diagram', 'Prototype walkthrough and project website'], url: 'https://github.com/baylor-csi5324-team3/recruiting-system/releases/tag/v2.5', linkLabel: 'View iteration 2 deliverables' },
    { name: 'Iteration 3', short: 'Integration & delivery', status: 'DELIVERED RELEASE v3.0.1', title: 'Bring the whole experience together.', description: 'The integrated system is deployed online, tested, and documented for the final delivery.', items: ['Integrated application and regression testing', 'Final documentation and user guide', 'Demonstration and release package'], url: 'https://github.com/baylor-csi5324-team3/recruiting-system/releases/tag/v3.0.1', linkLabel: 'View iteration 3 deliverables' }
  ],
  resources: [
    { title: 'Online Demo', description: 'Access the deployed recruiting system.', url: 'https://five-guys-recruiting.vercel.app' },
    { title: 'Status Report', description: 'Release notes, commits, and collaboration.', url: 'https://github.com/baylor-csi5324-team3/recruiting-system/releases/tag/v3.0.1' },
    { title: 'Jira', description: 'Trello or Jira · tasks, ownership, and progress.', url: 'https://csi5324.atlassian.net/jira/software/projects/KAN/boards/1?filter=&groupBy=none' },
    { title: 'Documentation', description: 'Requirements, use cases, and design artifacts.', url: 'downloads/Iteration3_final_1208_wm.pdf' },
    {
      title: 'Implementation',
      description: 'Iteration 3 implementation package.',
      url: '/downloads/FiveGuys_recruiting-system_v3.0.zip'
    }  ]
};
