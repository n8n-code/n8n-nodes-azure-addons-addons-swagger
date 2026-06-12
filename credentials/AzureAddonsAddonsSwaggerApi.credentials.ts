import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAddonsAddonsSwaggerApi implements ICredentialType {
        name = 'N8nDevAzureAddonsAddonsSwaggerApi';

        displayName = 'Azure Addons Addons Swagger API';

        icon: Icon = { light: 'file:../nodes/AzureAddonsAddonsSwagger/azure-addons-addons-swagger.png', dark: 'file:../nodes/AzureAddonsAddonsSwagger/azure-addons-addons-swagger.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Addons Addons Swagger API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
