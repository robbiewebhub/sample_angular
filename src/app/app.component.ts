import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SwUpdate } from '@angular/service-worker';
import { ApiService } from './services/api.service';
import { AuthService } from './services/auth.service';
import { Title } from '@angular/platform-browser';
import { DataService } from './services/data.service';
import { GuideTypesService } from './services/guidetypes.service';
import { delay, take } from 'rxjs/operators';
import { HelperService } from './services/helper.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: [],
})
export class AppComponent {

  loadRoute: Subject<boolean> = new Subject();

  constructor(
    public translate: TranslateService,
    private swUpdate: SwUpdate,
    private api: ApiService,
    private auth: AuthService,
    private titleService: Title,
    private data: DataService,
    private guideTypes: GuideTypesService,
    private helper: HelperService,
  ) {
    this.setLanguage();

    if (this.swUpdate.isEnabled) {
      this.handlePWA();
    }
    this.fetchAndSetInitialDetails();
    this.auth.getConfiguration.subscribe(e => {
      // setting title if configuration is available...
      if (e && e.ngconfig && e.ngconfig.assistname) {
        this.titleService.setTitle(e.ngconfig.assistname);
      }

      if (e) {
        this.fetchDetails();
      }
    });
  }

  setLanguage() {
    // this language will be used as a fallback when a translation isn't found in the current language
    this.translate.setDefaultLang('en');

    // the lang to use, if the lang isn't available, it will use the current loader to get them
    this.translate.use('en');
  }

  handlePWA() {
    this.swUpdate.available.subscribe((res) => {
      console.log(res.available, res.current, res.type);
      this.swUpdate.activateUpdate().then((_) => {
        document.location.reload();
      });
    });
  }

  async fetchAndSetInitialDetails() {
    try {
      await this.getAuthDetails();
      const settings = await this.api.fetchConfigurationViaPromise();
      if (settings.docs) {
        this.auth.setConfiguration(settings.docs[0]);
        if (settings.docs[0].ngconfig && settings.docs[0].ngconfig.assistname) {
          this.titleService.setTitle(settings.docs[0].ngconfig.assistname);
        }
      }
    } catch (e) {
      console.log({ e });
    }
  }

  getAuthDetails(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.api.getLocalCustomerAuthDetails()
        .subscribe(
          e => {
            this.auth.setEncAuth(e);
            resolve(e);
          },
          err => reject(err)
        );
    });
  }

  async saveAllCategories(projects: Array<any>, guides: Array<any>) {
    const categories = [];
    projects.forEach(a => {
      a.categdicts.forEach((e: any) => {
        if (!categories.find(c => (c.title === e.title))) {
          categories.push({
            title: e.title,
            theme: e.theme,
            description: e.description,
          });
        }
      });
    });
    await this.data.setAllCategories(categories);
  }

  fetchProjects(): Promise<Array<any>> {
    return new Promise((resolve) => {
      this.api.getProjects()
        .pipe(errors => errors.pipe(delay(500), take(2)))
        .subscribe(async (e: any) => {
          let projects = e.docs;
          // projects fetched, now sort them in alphabetical order
          projects = (projects as Array<any>).sort((a, b) => a._id.localeCompare(b._id, 'en', { sensitivity: 'base' }));
          // saving the projects in storage so they can be used later.
          await this.data.setProjects(projects);
          // retrieve
          resolve(projects);
        }, (err) => {
          console.log({ err });
          resolve([]);
          this.helper.displaySnackBar(err.error);
        });
    });
  }

  getProjectGuides(table: string = 'itinstructions'): Promise<Array<any>> {
    return new Promise((resolve) => {
      this.api.findGuides(table)
        .pipe(errors => errors.pipe(delay(500), take(2)))
        .subscribe((e: any) => {
          resolve(e.docs);
        }, (err) => {
          this.helper.displaySnackBar(err.error);
        });
    });
  }

  async fetchDetails() {
    await this.helper.showLoader();
    try {
      this.auth.check().subscribe(async (loggedIn) => {
        if (!loggedIn) {
          this.loadRoute.next(true);
        }

        if (loggedIn) {
          this.loadRoute.next(false);
          let timeDifference = ((((new Date().getTime() - this.data.dataFetchedTime.getTime()) / 1000) / 60) / 60);
          if (this.data.dataFetched === 0 || timeDifference > 24) {
            const projects = await this.fetchProjects();
            const walkThroughs = await this.getProjectGuides();
            const faqGuides = await this.getProjectGuides(this.guideTypes.faqsTitleDB);
            const processGuides = await this.getProjectGuides(this.guideTypes.processTitleDB);
            const workflowGuides = await this.getProjectGuides(this.guideTypes.workflowTitleDB);
            const adplansGuides = await this.getProjectGuides(this.guideTypes.adplansTitleDB);
            const filteredAdplans = [];
            adplansGuides.forEach((guide) => {
              const d = Date.now();
              // start date and end date.
              if ((guide.title !== '') && (d > (guide.begpub * 1000) && d < (guide.endpub * 1000))) {
                filteredAdplans.push(guide);
              }
            });
            const blendedGuides = await this.getProjectGuides(this.guideTypes.blendedTitleDB);
            const documentGuides = await this.getProjectGuides(this.guideTypes.documentsTitleDB);
            const simulationGuides = await this.getProjectGuides(this.guideTypes.simulationTitleDB);

            const guides = [
              ...walkThroughs,
              ...faqGuides,
              ...processGuides,
              ...workflowGuides,
              ...filteredAdplans,
              ...simulationGuides,
              ...blendedGuides,
              ...documentGuides
            ];
            // saving all guides locally...
            await this.data.setAllGuides(guides.map((e: any) => this.helper.detectIfGuideHasValidCategory(e, projects)));
            // saving all categories locally...
            await this.saveAllCategories(projects, guides);
            if (guides.length > 0 && projects.length > 0) {
              this.data.setDataFetched(1);
              this.data.setDataFetchedTime(new Date());
            }
          }
          this.loadRoute.next(true);
        }
        this.helper.hideLoader();
      });
    } catch (e) {
      this.helper.hideLoader();
    }
  }
}
