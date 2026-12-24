import type { IconName } from '@/core/components/ui'

export type MenuLeaf = { label: string; path: string }

export type MenuLink = MenuLeaf & { kind: 'link'; icon: IconName }

export type MenuGroup = {
  kind: 'group'
  label: string
  icon: IconName
  children: MenuLeaf[]
}

export type MenuItem = MenuLink | MenuGroup

export type MenuSection = {
  title: string
  items: MenuItem[]
}

export const menu: MenuSection[] = [
  {
    title: 'Main menu',
    items: [
      { kind: 'link', label: 'Dashboard', icon: 'home', path: '/dashboard' },
      // { kind: 'link', label: 'Policy Enrollment', icon: 'policy', path: '/policies/enrollment-status' },
      //{ kind: 'link', label: 'Pre-Auth Status', icon: 'claim', path: '/pre-auth/status' },
      //{ kind: 'link', label: 'Claims MIS', icon: 'mis', path: '/claims/mis' },
      //{ kind: 'link', label: 'Claims Audit', icon: 'audit', path: '/claims/audit' },
      // { kind: 'link', label: 'Network Hospitals', icon: 'hospital', path: '/hospitals' },
    ],
  },
  // {
  //   title: '',
  //   items: [
  //     {
  //       kind: 'group',
  //       label: 'Reports',
  //       icon: 'chart',
  //       children: [{ label: 'MIS Reports', path: '/claims/reports' }],
  //     },
  //     {
  //       kind: 'group',
  //       label: 'Account',
  //       icon: 'password',
  //       children: [
  //         { label: 'Update Contact Details', path: '/account/contact-details' },
  //         { label: 'Change Password', path: '/account/change-password' },
  //       ],
  //     },
  //   ],
  // },
]
