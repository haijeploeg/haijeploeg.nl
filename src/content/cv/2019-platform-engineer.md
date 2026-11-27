---
role: Platform Engineer
org: Warpnet
from: 2019
summary: "Kubernetes on Exoscale SKS, bare metal and Proxmox, and the private cloud architecture"
stack: [Kubernetes, Terraform, ArgoCD, Crossplane, Cilium, Ansible]
---
- Led the move from Azure to Exoscale for GDPR compliance: AKS to SKS, VMs and Blob Storage to S3, all provisioned with Terraform
- Designed a multi-location private cloud (VMs, Kubernetes, S3) with a self-service portal: Crossplane, Keycloak and ArgoCD on Apache CloudStack, KVM and Ceph, built for ISO 27001 and NIS2
- Hardened the Kubernetes platform with Pod Security Standards and Kyverno; Cilium with kube-proxy replacement, GitOps through ArgoCD
- Traced hardware instability on GPU-passthrough Proxmox hosts for the local AI platform down to the root cause (PCIe AER, APEI/GHES, IPMI SEL)
- Technical lead of an on-demand hacking education platform: starting a course provisions its lab, fully automated with Ansible and AWX
- Runs workshops on automation, Ansible, SaltStack, CI/CD and Git, and designed the evaluation of the SRE hiring challenge
