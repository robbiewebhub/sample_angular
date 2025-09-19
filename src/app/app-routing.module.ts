import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/launch', pathMatch: 'full' },
  {
    path: 'launch',
    loadChildren: () => import('./launch/launch.module').then(m => m.LaunchPageModule),
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./signup/signup.module').then(m => m.SignupPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule)
  },
  {
    path: 'topics',
    loadChildren: () => import('./topics/topics.module').then(m => m.TopicsPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'categories',
    loadChildren: () => import('./categories/categories.module').then((m) => m.CategoriesPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'guides',
    loadChildren: () => import('./guides/guides.module').then(m => m.GuidesPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'disclaimer',
    loadChildren: () => import('./disclaimer/disclaimer.module').then(m => m.DisclaimerPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'termscond',
    loadChildren: () => import('./termscond/termscond.module').then(m => m.TermscondPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'topics',
    loadChildren: () => import('./topics/topics.module').then(m => m.TopicsPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'guides',
    loadChildren: () => import('./guides/guides.module').then(m => m.GuidesPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'faq-guide',
    loadChildren: () => import('./faq-guide/faq-guide.module').then( m => m.FaqGuidePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'walkthrough-guide',
    loadChildren: () => import('./walkthrough-guide/walkthrough-guide.module').then( m => m.WalkthroughGuidePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'process-guide',
    loadChildren: () => import('./process-guide/process-guide.module').then( m => m.ProcessGuidePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'simulation-guide',
    loadChildren: () => import('./simulation-guide/simulation-guide.module').then(m => m.SimulationGuidePageModule),
    canLoad: [AuthGuard],
  },
  {
    path: 'workflow-guide',
    loadChildren: () => import('./workflow-guide/workflow-guide.module').then( m => m.WorkflowGuidePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'adplans-guide',
    loadChildren: () => import('./adplans-guide/adplans-guide.module').then(m => m.AdplansGuidePageModule),
    canLoad: [AuthGuard],
  },
  {
    path: 'change-password',
    loadChildren: () => import('./change-password/change-password.module').then( m => m.ChangePasswordPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then( m => m.ProfilePageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'search-results',
    loadChildren: () => import('./search-results/search-results.module').then( m => m.SearchResultsPageModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'about',
    loadChildren: () => import('./about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'changelog',
    loadChildren: () => import('./changelog/changelog.module').then( m => m.ChangelogPageModule)
  },
  {
    path: '**',
    loadChildren: () =>
      import('./page-not-found/page-not-found.module').then(
        (m) => m.PageNotFoundModule
      ),
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
