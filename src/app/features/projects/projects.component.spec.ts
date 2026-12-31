import { TestBed } from '@angular/core/testing';
import { PROJECTS_LIST } from '../../data/portfolio.data';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();
  });

  it('should render PolyGlotAI and In Progress Voice Assistant project', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.componentRef.setInput('projects', PROJECTS_LIST);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('PolyGlotAI');
    expect(text).toContain('In Progress');
    expect(text).toContain('Angular Voice Assistant / Language Learning');
  });
});
