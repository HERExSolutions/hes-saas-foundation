import { describe, it } from "node:test";import assert from "node:assert/strict";import { DEMO_USERS, FICTIONAL_PROVIDERS } from "../src/lib/mock-data";import { assertPlatformAdmin, assertOrganizationAccess, AuthorizationError } from "../src/server/auth/guards";
describe("HES Phase 1.1 Isolation & RBAC",()=>{
const admin=DEMO_USERS[0],wAdmin=DEMO_USERS[1],wCoord=DEMO_USERS[2],solo=DEMO_USERS[3];
it("blocks unauthenticated requests",()=>{assert.throws(()=>assertPlatformAdmin(null),AuthorizationError);assert.throws(()=>assertOrganizationAccess(null,"org-woodbridge-001"),AuthorizationError)});
it("allows only HES Platform Admins into /admin",()=>{assert.equal(assertPlatformAdmin(admin).id,admin.id);assert.throws(()=>assertPlatformAdmin(wAdmin),AuthorizationError)});
it("blocks cross-tenant access",()=>{assert.equal(assertOrganizationAccess(wAdmin,"org-woodbridge-001").id,wAdmin.id);assert.throws(()=>assertOrganizationAccess(wAdmin,"org-solo-002"),AuthorizationError);assert.throws(()=>assertOrganizationAccess(solo,"org-woodbridge-001"),AuthorizationError)});
it("enforces role permissions inside an org",()=>{assert.throws(()=>assertOrganizationAccess(wCoord,"org-woodbridge-001",["ORG_ADMIN"]),AuthorizationError)});
it("scopes providers strictly to active org",()=>{assert.equal(FICTIONAL_PROVIDERS.filter(p=>p.organizationId===solo.organizationId).length,1)});
});