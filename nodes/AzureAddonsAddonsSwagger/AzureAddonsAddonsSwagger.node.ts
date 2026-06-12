import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAddonsAddonsSwagger implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Addons Addons Swagger',
                name: 'N8nDevAzureAddonsAddonsSwagger',
                icon: { light: 'file:./azure-addons-addons-swagger.png', dark: 'file:./azure-addons-addons-swagger.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Third-party addon management service.',
                defaults: { name: 'Azure Addons Addons Swagger' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAddonsAddonsSwaggerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
