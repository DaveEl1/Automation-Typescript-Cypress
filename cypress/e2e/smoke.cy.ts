import '@testing-library/cypress/add-commands';
import { HomeCoordinator } from '../../src/framework/pages/home/home-coordinator';
import { HomePage } from '../../src/framework/pages/home/home-page';

describe('React Automation Example — smoke', () => {
  it('Should show the home heading When the site loads', () => {
    new HomeCoordinator(new HomePage()).verifyHomeLoads();
  });
});
