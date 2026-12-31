import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient()],
    }).compileComponents();
  });

  it('should create the portfolio app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render Aditya Gujar Pasi in the hero heading', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Aditya Gujar Pasi');
    expect(compiled.textContent).toContain('St. Aloysius College');
    expect(compiled.textContent).toContain('adityagujar393@gmail.com');
  });

  it('should open and close the project modal cleanly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const firstProject = app.projects[0];

    app.openProject(firstProject);
    expect(app.selectedProject()?.id).toBe(firstProject.id);

    app.closeProject();
    expect(app.selectedProject()).toBeNull();
  });
});
