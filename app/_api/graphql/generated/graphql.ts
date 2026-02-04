/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
    ID: { input: string; output: string };
    String: { input: string; output: string };
    Boolean: { input: boolean; output: boolean };
    Int: { input: number; output: number };
    Float: { input: number; output: number };
    /** The `BigInt` scalar type represents non-fractional signed whole numeric values. */
    BigInt: { input: any; output: any };
    /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar.This scalar is serialized to a string in ISO 8601 format and parsed from a string in ISO 8601 format. */
    DateTimeISO: { input: any; output: any };
    /** Decimal custom scalar type */
    Decimal: { input: any; output: any };
    /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
    JSON: { input: any; output: any };
    /** The `JSONObject` scalar type represents JSON objects as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
    JSONObject: { input: any; output: any };
    /** Monetary decimal custom scalar type, we stored and operate the value in cents, and this scalar will convert the value to dollar when read and convert the value to cents when write. */
    MonetaryDecimal: { input: any; output: any };
};

export type AccessRole = {
    __typename?: 'AccessRole';
    assignments: AccessRoleAssignment;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    type: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type AccessRoleAssignment = {
    __typename?: 'AccessRoleAssignment';
    accessRole?: Maybe<AccessRole>;
    accessRoleId: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    emailAddress?: Maybe<Scalars['String']['output']>;
    expiresAt?: Maybe<Scalars['DateTimeISO']['output']>;
    id: Scalars['String']['output'];
    profile: Profile;
    status: AccessRoleStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type AccessRoleAssignmentCreateInput = {
    accessRole: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    expiresAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
    username: Scalars['String']['input'];
};

export type AccessRoleAssignmentRevokeInput = {
    accessRole: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    username: Scalars['String']['input'];
};

export type AccessRoleCreateInput = {
    description: Scalars['String']['input'];
    type: Scalars['String']['input'];
};

export type AccessRoleInput = {
    id?: InputMaybe<Scalars['String']['input']>;
    type?: InputMaybe<Scalars['String']['input']>;
};

export type AccessRoleListInput = {
    type?: InputMaybe<Scalars['String']['input']>;
};

/** The status of an access role for an account/profile */
export enum AccessRoleStatus {
    Active = 'Active',
    Expired = 'Expired',
    Revoked = 'Revoked',
}

export type AccessRoleUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
    type?: InputMaybe<Scalars['String']['input']>;
};

export type Account = {
    __typename?: 'Account';
    accessRoles: Array<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    defaultProfile: Profile;
    defaultProfileId: Scalars['String']['output'];
    emailAddress: Scalars['String']['output'];
    emails: Array<AccountEmail>;
    enrolledChallenges: Array<Scalars['String']['output']>;
    entitlements: Array<Scalars['String']['output']>;
    profile: Profile;
    profiles: Array<Profile>;
    session?: Maybe<AccountSession>;
    status: AccountStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type AccountDeleteInput = {
    emailAddress: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type AccountEmail = {
    __typename?: 'AccountEmail';
    createdAt: Scalars['DateTimeISO']['output'];
    emailAddress: Scalars['String']['output'];
    id: Scalars['String']['output'];
    isVerified: Scalars['Boolean']['output'];
    source: Scalars['String']['output'];
    type: AccountEmailType;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type AccountEmailAddressesResult = {
    __typename?: 'AccountEmailAddressesResult';
    count: Scalars['Float']['output'];
    emailAddresses: Array<AccountEmail>;
};

/** The type of an account email */
export enum AccountEmailType {
    Primary = 'Primary',
    Secondary = 'Secondary',
}

export type AccountEmailVerificationCompleteInput = {
    code: Scalars['String']['input'];
    makePrimary?: InputMaybe<Scalars['Boolean']['input']>;
};

export type AccountEmailVerificationSendInput = {
    emailAddress: Scalars['String']['input'];
};

export type AccountEmailVerificationVerifyInput = {
    code: Scalars['String']['input'];
};

export type AccountEncryptionConfiguration = {
    publicKey: Scalars['String']['input'];
    transitKeyId: Scalars['String']['input'];
};

export type AccountInput = {
    emailAddress: Scalars['String']['input'];
};

export type AccountPasswordUpdateInput = {
    newPassword: Scalars['String']['input'];
};

export type AccountPasswordVerifyInput = {
    password: Scalars['String']['input'];
};

export type AccountProfileUpdateInput = {
    birthday?: InputMaybe<Scalars['DateTimeISO']['input']>;
    displayName?: InputMaybe<Scalars['String']['input']>;
    familyName?: InputMaybe<Scalars['String']['input']>;
    gender?: InputMaybe<Scalars['String']['input']>;
    givenName?: InputMaybe<Scalars['String']['input']>;
    middleName?: InputMaybe<Scalars['String']['input']>;
    phoneNumber?: InputMaybe<Scalars['String']['input']>;
    preferredName?: InputMaybe<Scalars['String']['input']>;
    username?: InputMaybe<Scalars['String']['input']>;
};

export type AccountRegistrationCompleteInput = {
    displayName?: InputMaybe<Scalars['String']['input']>;
    encryptionConfiguration?: InputMaybe<AccountEncryptionConfiguration>;
    familyName?: InputMaybe<Scalars['String']['input']>;
    givenName?: InputMaybe<Scalars['String']['input']>;
    password?: InputMaybe<Scalars['String']['input']>;
    phoneNumber?: InputMaybe<Scalars['String']['input']>;
    socialMediaProfiles?: InputMaybe<Array<SocialMediaProfileInput>>;
    username?: InputMaybe<Scalars['String']['input']>;
};

export type AccountRegistrationOrSignInCreateInput = {
    emailAddress: Scalars['String']['input'];
};

export type AccountSession = {
    __typename?: 'AccountSession';
    accessRoles: Array<AccessRoleAssignment>;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    lastUsed?: Maybe<Scalars['DateTimeISO']['output']>;
    profile: Profile;
    profileId: Scalars['String']['output'];
    status: AccountSessionStatus;
    statusChangedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type AccountSessionDeleteInput = {
    sessionIds: Array<Scalars['String']['input']>;
};

/** The status of an account session */
export enum AccountSessionStatus {
    Active = 'Active',
    Expired = 'Expired',
    Revoked = 'Revoked',
}

/** The status of an account */
export enum AccountStatus {
    Active = 'Active',
    Archived = 'Archived',
    Locked = 'Locked',
}

export type AnalyticsOverviewInput = {
    endTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    startTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    timeInterval?: InputMaybe<DateInterval>;
};

export type AppleStoreTransactionOrderMapping = {
    __typename?: 'AppleStoreTransactionOrderMapping';
    commerceOrder: CommerceOrder;
    commerceOrderId: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    transactionId: Scalars['String']['output'];
};

export type AuthenticationChallenge = {
    __typename?: 'AuthenticationChallenge';
    challengeType: Scalars['String']['output'];
    status: AuthenticationChallengeStatus;
};

/** The status of an authentication challenge. */
export enum AuthenticationChallengeStatus {
    Failed = 'Failed',
    Open = 'Open',
    Success = 'Success',
}

export type AuthenticationEmailVerification = {
    __typename?: 'AuthenticationEmailVerification';
    authentication: AuthenticationSession;
    verification: EmailVerification;
};

export type AuthenticationOperationResult = {
    __typename?: 'AuthenticationOperationResult';
    authentication: AuthenticationSession;
    success: Scalars['Boolean']['output'];
};

export type AuthenticationRegistrationOrSignIn = {
    __typename?: 'AuthenticationRegistrationOrSignIn';
    authentication: AuthenticationSession;
    emailAddress: Scalars['String']['output'];
};

export type AuthenticationSession = {
    __typename?: 'AuthenticationSession';
    createdAt: Scalars['DateTimeISO']['output'];
    currentChallenge?: Maybe<AuthenticationChallenge>;
    scopeType: Scalars['String']['output'];
    status: AuthenticationSessionStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
};

/** The status of the authentication session. */
export enum AuthenticationSessionStatus {
    Authenticated = 'Authenticated',
    AuthenticationExpired = 'AuthenticationExpired',
    AuthenticationUsed = 'AuthenticationUsed',
    ChallengeExpired = 'ChallengeExpired',
    ChallengeFailed = 'ChallengeFailed',
    Challenged = 'Challenged',
    CanTransition = 'canTransition',
    IsChallengeFailure = 'isChallengeFailure',
    IsOpen = 'isOpen',
    OpenStatuses = 'openStatuses',
}

export type CampaignAudienceInput = {
    audienceType: CampaignAudienceType;
    contactListTarget?: InputMaybe<ContactListTargetInput>;
    directEmailTarget?: InputMaybe<Array<DirectEmailTargetInput>>;
};

/** Target audience type for email campaigns */
export enum CampaignAudienceType {
    ContactList = 'ContactList',
    DirectEmail = 'DirectEmail',
}

export type ChatAttachment = {
    __typename?: 'ChatAttachment';
    createdAt: Scalars['DateTimeISO']['output'];
    deleted?: Maybe<Scalars['Boolean']['output']>;
    fileName: Scalars['String']['output'];
    fileSize: Scalars['Float']['output'];
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    mimeType: Scalars['String']['output'];
    storedObjectGroupId: Scalars['String']['output'];
    storedObjectId: Scalars['String']['output'];
    type: MediaObjectType;
    url?: Maybe<Scalars['String']['output']>;
};

export type ChatCompanion = {
    __typename?: 'ChatCompanion';
    availableModels?: Maybe<Array<ChatCompanionModel>>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    defaultModelId: Scalars['String']['output'];
    defaultReasoningModelId?: Maybe<Scalars['String']['output']>;
    deleted: Scalars['Boolean']['output'];
    description?: Maybe<Scalars['String']['output']>;
    displayName: Scalars['String']['output'];
    id: Scalars['String']['output'];
    imageObjectGroupId?: Maybe<Scalars['String']['output']>;
    imageUrls?: Maybe<Array<GqlMediaObject>>;
    instructions?: Maybe<ChatInstructions>;
    instructionsHistory?: Maybe<Array<ChatInstructions>>;
    instructionsId?: Maybe<Scalars['String']['output']>;
    triggerType: ChatCompanionTriggerType;
    triggerWord?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
    visibility: ChatCompanionVisibility;
};

export type ChatCompanionCreateInput = {
    defaultModelId?: InputMaybe<Scalars['String']['input']>;
    defaultReasoningModelId?: InputMaybe<Scalars['String']['input']>;
    description?: InputMaybe<Scalars['String']['input']>;
    displayName: Scalars['String']['input'];
    id?: InputMaybe<Scalars['String']['input']>;
    instructions?: InputMaybe<Scalars['String']['input']>;
    selectedModelIds: Array<Scalars['String']['input']>;
    triggerType?: ChatCompanionTriggerType;
    triggerWord?: InputMaybe<Scalars['String']['input']>;
    visibility?: ChatCompanionVisibility;
};

export type ChatCompanionModel = {
    __typename?: 'ChatCompanionModel';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    deleted: Scalars['Boolean']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    model: Scalars['String']['output'];
    name: Scalars['String']['output'];
    priceInfo?: Maybe<ChatCompanionModelPriceInfoObject>;
    provider: ChatCompanionModelProvider;
    requireMembership: Scalars['Boolean']['output'];
    shortName?: Maybe<Scalars['String']['output']>;
    sortOrder?: Maybe<Scalars['Int']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type ChatCompanionModelCreateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    model: Scalars['String']['input'];
    name: Scalars['String']['input'];
    priceInfo?: InputMaybe<ChatCompanionModelPriceInfoInput>;
    provider: ChatCompanionModelProvider;
    requireMembership?: InputMaybe<Scalars['Boolean']['input']>;
    shortName?: InputMaybe<Scalars['String']['input']>;
    sortOrder?: InputMaybe<Scalars['Int']['input']>;
};

export type ChatCompanionModelPriceInfoInput = {
    cachePriceInfo?: InputMaybe<ChatCompanionModelTokenPriceInfoInput>;
    cachedInputPricePerToken?: InputMaybe<Scalars['Int']['input']>;
    inputPriceInfo?: InputMaybe<ChatCompanionModelTokenPriceInfoInput>;
    inputPricePerToken?: InputMaybe<Scalars['Int']['input']>;
    lowEnergyThreshold?: InputMaybe<Scalars['BigInt']['input']>;
    outputPriceInfo?: InputMaybe<ChatCompanionModelTokenPriceInfoInput>;
    outputPricePerToken?: InputMaybe<Scalars['Int']['input']>;
};

export type ChatCompanionModelPriceInfoObject = {
    __typename?: 'ChatCompanionModelPriceInfoObject';
    cachePriceInfo?: Maybe<ChatCompanionModelTokenPriceInfoObject>;
    cachedInputPricePerToken?: Maybe<Scalars['Int']['output']>;
    inputPriceInfo?: Maybe<ChatCompanionModelTokenPriceInfoObject>;
    inputPricePerToken?: Maybe<Scalars['Int']['output']>;
    lowEnergyThreshold?: Maybe<Scalars['BigInt']['output']>;
    outputPriceInfo?: Maybe<ChatCompanionModelTokenPriceInfoObject>;
    outputPricePerToken?: Maybe<Scalars['Int']['output']>;
};

/** The provider of the chat companion model */
export enum ChatCompanionModelProvider {
    Anthropic = 'Anthropic',
    Fireworks = 'Fireworks',
    Gemini = 'Gemini',
    Google = 'Google',
    Grok = 'Grok',
    Mock = 'Mock',
    OpenAi = 'OpenAI',
    X = 'X',
}

export type ChatCompanionModelStagedPriceInput = {
    energyPerToken: Scalars['Int']['input'];
    higherBound?: InputMaybe<Scalars['Int']['input']>;
    lowerBound?: InputMaybe<Scalars['Int']['input']>;
};

export type ChatCompanionModelStagedPriceObject = {
    __typename?: 'ChatCompanionModelStagedPriceObject';
    energyPerToken: Scalars['Int']['output'];
    higherBound?: Maybe<Scalars['Int']['output']>;
    lowerBound?: Maybe<Scalars['Int']['output']>;
};

export type ChatCompanionModelTokenPriceInfoInput = {
    energyPerToken?: InputMaybe<Scalars['Int']['input']>;
    stagedEnergyPerToken?: InputMaybe<Array<ChatCompanionModelStagedPriceInput>>;
};

export type ChatCompanionModelTokenPriceInfoObject = {
    __typename?: 'ChatCompanionModelTokenPriceInfoObject';
    energyPerToken?: Maybe<Scalars['Int']['output']>;
    stagedEnergyPerToken?: Maybe<Array<ChatCompanionModelStagedPriceObject>>;
};

export type ChatCompanionModelUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    model?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    priceInfo?: InputMaybe<ChatCompanionModelPriceInfoInput>;
    provider?: InputMaybe<ChatCompanionModelProvider>;
    requireMembership?: InputMaybe<Scalars['Boolean']['input']>;
    shortName?: InputMaybe<Scalars['String']['input']>;
    sortOrder?: InputMaybe<Scalars['Int']['input']>;
};

/** The trigger type of the chat companion */
export enum ChatCompanionTriggerType {
    Active = 'Active',
    Passive = 'Passive',
}

export type ChatCompanionUpdateInput = {
    defaultModelId?: InputMaybe<Scalars['String']['input']>;
    defaultReasoningModelId?: InputMaybe<Scalars['String']['input']>;
    description?: InputMaybe<Scalars['String']['input']>;
    displayName?: InputMaybe<Scalars['String']['input']>;
    instructions?: InputMaybe<Scalars['String']['input']>;
    modelIdsToAdd?: InputMaybe<Array<Scalars['String']['input']>>;
    modelIdsToRemove?: InputMaybe<Array<Scalars['String']['input']>>;
    triggerType?: InputMaybe<ChatCompanionTriggerType>;
    triggerWord?: InputMaybe<Scalars['String']['input']>;
    visibility?: InputMaybe<ChatCompanionVisibility>;
};

/** The visibility of the chat companion */
export enum ChatCompanionVisibility {
    Public = 'Public',
    Test = 'Test',
    Unlisted = 'Unlisted',
}

export type ChatCompanionsQueryResult = {
    __typename?: 'ChatCompanionsQueryResult';
    items: Array<ChatCompanion>;
    profileSettings: ChatProfileSettings;
};

export type ChatConversation = {
    __typename?: 'ChatConversation';
    createdAt: Scalars['DateTimeISO']['output'];
    deleted: Scalars['Boolean']['output'];
    id: Scalars['String']['output'];
    lastMessageAt?: Maybe<Scalars['DateTimeISO']['output']>;
    lastMessageId?: Maybe<Scalars['String']['output']>;
    participants?: Maybe<Array<ChatConversationParticipant>>;
    selectedBranchId: Scalars['String']['output'];
    streamingInProgress?: Maybe<Scalars['Boolean']['output']>;
    title?: Maybe<Scalars['String']['output']>;
    updatedAt?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type ChatConversationParticipant = {
    __typename?: 'ChatConversationParticipant';
    archived: Scalars['Boolean']['output'];
    chatConversation?: Maybe<ChatConversation>;
    chatConversationId: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    labels?: Maybe<Array<ChatConversationUserLabel>>;
    muted: Scalars['Boolean']['output'];
    nickname?: Maybe<Scalars['String']['output']>;
    participantType: ChatConversationParticipantType;
    referenceId?: Maybe<Scalars['String']['output']>;
};

export enum ChatConversationParticipantType {
    Companion = 'Companion',
    User = 'User',
}

export type ChatConversationUpdateInput = {
    title?: InputMaybe<Scalars['String']['input']>;
    userInstructionIds?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ChatConversationUserLabel = {
    __typename?: 'ChatConversationUserLabel';
    color?: Maybe<Scalars['String']['output']>;
    conversations?: Maybe<Array<ChatConversationParticipant>>;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
    nextSiblingId?: Maybe<Scalars['String']['output']>;
    parentId?: Maybe<Scalars['String']['output']>;
    previousSiblingId?: Maybe<Scalars['String']['output']>;
    updatedAt?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type ChatConversationUserLabelCreateInput = {
    color?: InputMaybe<Scalars['String']['input']>;
    conversationId?: InputMaybe<Scalars['String']['input']>;
    name: Scalars['String']['input'];
    parentId?: InputMaybe<Scalars['String']['input']>;
    position?: InputMaybe<Scalars['Float']['input']>;
};

export type ChatConversationUserLabelUpdateInput = {
    color?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
};

export type ChatConversationUserLabelUpdatePositionInput = {
    moveToRoot?: InputMaybe<Scalars['Boolean']['input']>;
    parentId?: InputMaybe<Scalars['String']['input']>;
    position?: InputMaybe<Scalars['Float']['input']>;
};

export type ChatInstructions = {
    __typename?: 'ChatInstructions';
    content: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    deactivatedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    id: Scalars['String']['output'];
    isActive: Scalars['Boolean']['output'];
    referenceId?: Maybe<Scalars['String']['output']>;
    type: ChatInstructionsType;
};

export enum ChatInstructionsType {
    Companion = 'Companion',
    Profile = 'Profile',
    System = 'System',
}

export type ChatMessage = {
    __typename?: 'ChatMessage';
    attachments?: Maybe<Array<ChatAttachment>>;
    chatConversation?: Maybe<ChatConversation>;
    chatConversationId: Scalars['String']['output'];
    companionModelId?: Maybe<Scalars['String']['output']>;
    consumedEnergy?: Maybe<Scalars['Float']['output']>;
    content: Scalars['String']['output'];
    contentType: ChatMessageContentType;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    inputTokens?: Maybe<Scalars['Float']['output']>;
    isBranchSplitPoint: Scalars['Boolean']['output'];
    messageRequestLogId?: Maybe<Scalars['String']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    outputTokens?: Maybe<Scalars['Float']['output']>;
    parentMessageId?: Maybe<Scalars['String']['output']>;
    path: Scalars['String']['output'];
    placeholderMessageId?: Maybe<Scalars['String']['output']>;
    selectedBranchId: Scalars['String']['output'];
    senderId: Scalars['String']['output'];
    senderType: ChatConversationParticipantType;
    status: ChatMessageStatus;
    tokenUsage?: Maybe<GqlChatTokenUsage>;
};

export enum ChatMessageContentType {
    Text = 'Text',
}

export enum ChatMessageStatus {
    Active = 'Active',
    HardDeleted = 'HardDeleted',
    SoftDeleted = 'SoftDeleted',
}

export type ChatMessageTokenEstimateResult = {
    __typename?: 'ChatMessageTokenEstimateResult';
    inputToken: Scalars['Int']['output'];
    outputToken: Scalars['Int']['output'];
};

export type ChatMessageUpdateInput = {
    content: Scalars['String']['input'];
    createNewBranch: Scalars['Boolean']['input'];
};

export type ChatModePreferences = {
    __typename?: 'ChatModePreferences';
    customModeModelId?: Maybe<Scalars['String']['output']>;
    customModeReasoningEffort?: Maybe<ChatReasoningEffort>;
    lastUsedMode?: Maybe<Scalars['String']['output']>;
    thinkingModeReasoningEffort?: Maybe<ChatReasoningEffort>;
};

export type ChatModePreferencesInput = {
    customModeModelId?: InputMaybe<Scalars['String']['input']>;
    customModeReasoningEffort?: InputMaybe<ChatReasoningEffort>;
    lastUsedMode?: InputMaybe<Scalars['String']['input']>;
    thinkingModeReasoningEffort?: InputMaybe<ChatReasoningEffort>;
};

export type ChatProfileSettings = {
    __typename?: 'ChatProfileSettings';
    activeUserInstructions?: Maybe<Array<Scalars['String']['output']>>;
    agreedToPhiChatTermsAt?: Maybe<Scalars['DateTimeISO']['output']>;
    autoCompressImageAssets?: Maybe<Scalars['Boolean']['output']>;
    companionsEnabled: Scalars['Boolean']['output'];
    lastChattedCompanionIds: Array<Scalars['String']['output']>;
    messageTimestampEnabled: Scalars['Boolean']['output'];
    modePreferences?: Maybe<ChatModePreferences>;
};

export type ChatProfileSettingsUpdateInput = {
    activeUserInstructions?: InputMaybe<Array<Scalars['String']['input']>>;
    agreeToPhiChatTerms?: InputMaybe<Scalars['Boolean']['input']>;
    autoCompressImageAssets?: InputMaybe<Scalars['Boolean']['input']>;
    enableCompanions?: InputMaybe<Scalars['Boolean']['input']>;
    enableMessageTimestamp?: InputMaybe<Scalars['Boolean']['input']>;
    modePreferences?: InputMaybe<ChatModePreferencesInput>;
};

export enum ChatReasoningEffort {
    High = 'High',
    Low = 'Low',
    Medium = 'Medium',
    None = 'None',
}

export type ChatUserInstructions = {
    __typename?: 'ChatUserInstructions';
    content: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
};

export type ChatUserInstructionsPagination = {
    __typename?: 'ChatUserInstructionsPagination';
    items: Array<ChatUserInstructions>;
    pagination: Pagination;
};

export type CheckoutSessionCreateDirectItemInput = {
    productVariantId: Scalars['String']['input'];
    quantity: Scalars['Int']['input'];
};

export enum ClientCategory {
    App = 'App',
    Unknown = 'Unknown',
    WebBrowser = 'WebBrowser',
}

export type ClientPropertiesInput = {
    environment?: InputMaybe<Scalars['String']['input']>;
};

/** The operator of a field filter */
export enum ColumnFilterConditionOperator {
    Equal = 'Equal',
    GreaterThan = 'GreaterThan',
    GreaterThanOrEqual = 'GreaterThanOrEqual',
    In = 'In',
    IsNotNull = 'IsNotNull',
    IsNull = 'IsNull',
    LessThan = 'LessThan',
    LessThanOrEqual = 'LessThanOrEqual',
    Like = 'Like',
    NotEqual = 'NotEqual',
    NotIn = 'NotIn',
    NotLike = 'NotLike',
}

export type ColumnFilterGroupInput = {
    conditions?: InputMaybe<Array<ColumnFilterInput>>;
    filters?: InputMaybe<Array<ColumnFilterGroupInput>>;
    operator?: InputMaybe<ColumnFilterGroupOperator>;
};

export enum ColumnFilterGroupOperator {
    And = 'And',
    Or = 'Or',
}

export type ColumnFilterInput = {
    caseSensitive?: InputMaybe<Scalars['Boolean']['input']>;
    column: Scalars['String']['input'];
    operator: ColumnFilterConditionOperator;
    value: Scalars['JSON']['input'];
};

export type CommerceCheckoutSession = {
    __typename?: 'CommerceCheckoutSession';
    appliedDiscounts?: Maybe<Array<CommerceOrderDiscount>>;
    closedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    completedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    externalMetadata?: Maybe<Scalars['JSON']['output']>;
    failedCount: Scalars['Float']['output'];
    id: Scalars['String']['output'];
    order?: Maybe<CommerceOrder>;
    orderMetadata?: Maybe<Scalars['JSON']['output']>;
    paymentProcessorType: PaymentProcessorType;
    priceInfo?: Maybe<CommerceOrderPrice>;
    sessionItems?: Maybe<Array<CommerceCheckoutSessionItem>>;
    status: CommerceCheckoutSessionStatus;
};

export type CommerceCheckoutSessionCreateDirectInput = {
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    items: Array<CheckoutSessionCreateDirectItemInput>;
    orderMetadata?: InputMaybe<Scalars['JSON']['input']>;
    paymentProcessorType?: PaymentProcessorType;
    returnBaseUrl: Scalars['String']['input'];
    shippingAddress?: InputMaybe<StreetAddressInput>;
};

export type CommerceCheckoutSessionItem = {
    __typename?: 'CommerceCheckoutSessionItem';
    id: Scalars['String']['output'];
    productVariantId?: Maybe<Scalars['String']['output']>;
    quantity: Scalars['Float']['output'];
};

export enum CommerceCheckoutSessionStatus {
    Closed = 'Closed',
    Complete = 'Complete',
    Expired = 'Expired',
    Failed = 'Failed',
    Pending = 'Pending',
}

export type CommerceOrder = {
    __typename?: 'CommerceOrder';
    appliedDiscounts?: Maybe<Array<CommerceOrderDiscount>>;
    createdAt: Scalars['DateTimeISO']['output'];
    emailAddress: Scalars['String']['output'];
    fulfillmentSource?: Maybe<Scalars['String']['output']>;
    fulfillmentStatus: CommerceOrderFulfillmentStatus;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    lineItems?: Maybe<Array<CommerceOrderLineItem>>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    payment?: Maybe<Payment>;
    paymentStatus?: Maybe<PaymentStatus>;
    priceInfo: CommerceOrderPrice;
    refunds?: Maybe<Array<Refund>>;
    shipments?: Maybe<Array<Shipment>>;
    shippingInfo?: Maybe<CommerceOrderShippingInfo>;
    source: Scalars['String']['output'];
    status: CommerceOrderStatus;
    statusRecords?: Maybe<Array<StatusRecord>>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type CommerceOrderDiscount = {
    __typename?: 'CommerceOrderDiscount';
    amount: Scalars['MonetaryDecimal']['output'];
    code?: Maybe<Scalars['String']['output']>;
    colorOption?: Maybe<LabelColorOption>;
    iconAlt?: Maybe<Scalars['String']['output']>;
    iconUrl?: Maybe<Scalars['String']['output']>;
    items?: Maybe<Array<CommerceOrderLineItemDiscount>>;
    label?: Maybe<Scalars['String']['output']>;
};

/** The fulfillment status of the order */
export enum CommerceOrderFulfillmentStatus {
    Cancelled = 'Cancelled',
    Fulfilled = 'Fulfilled',
    NotStart = 'NotStart',
    PartiallyFulfilled = 'PartiallyFulfilled',
    Shipped = 'Shipped',
    Unfulfilled = 'Unfulfilled',
}

export type CommerceOrderLineItem = {
    __typename?: 'CommerceOrderLineItem';
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    indexId: Scalars['Int']['output'];
    originalQuantity?: Maybe<Scalars['Int']['output']>;
    productVariantId: Scalars['String']['output'];
    quantity: Scalars['Int']['output'];
    status: CommerceOrderLineItemStatus;
    statusRecords?: Maybe<Array<StatusRecord>>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type CommerceOrderLineItemDiscount = {
    __typename?: 'CommerceOrderLineItemDiscount';
    amount: Scalars['MonetaryDecimal']['output'];
    indexId: Scalars['Int']['output'];
    unitAmount?: Maybe<Scalars['MonetaryDecimal']['output']>;
};

export type CommerceOrderLineItemPrice = {
    __typename?: 'CommerceOrderLineItemPrice';
    indexId: Scalars['Int']['output'];
    originalSubtotal: Scalars['MonetaryDecimal']['output'];
    originalUnitPrice?: Maybe<Scalars['MonetaryDecimal']['output']>;
    subtotal: Scalars['MonetaryDecimal']['output'];
    unitPrice?: Maybe<Scalars['MonetaryDecimal']['output']>;
};

/** The status of the order line item */
export enum CommerceOrderLineItemStatus {
    Cancelled = 'Cancelled',
    Pending = 'Pending',
    Shipped = 'Shipped',
}

export type CommerceOrderPrice = {
    __typename?: 'CommerceOrderPrice';
    amount: Scalars['MonetaryDecimal']['output'];
    currencyCode: Scalars['String']['output'];
    lineItemPrices: Array<CommerceOrderLineItemPrice>;
    originalSubtotal: Scalars['MonetaryDecimal']['output'];
    shippingRate: CommerceOrderShippingRate;
    subtotal: Scalars['MonetaryDecimal']['output'];
    tax: CommerceOrderTax;
};

export type CommerceOrderResult = CommerceOrder | PublicCommerceOrder;

export type CommerceOrderShippingInfo = {
    __typename?: 'CommerceOrderShippingInfo';
    shippingAddress: StreetAddressObject;
    shippingMethod?: Maybe<Scalars['String']['output']>;
};

export type CommerceOrderShippingRate = {
    __typename?: 'CommerceOrderShippingRate';
    amount: Scalars['MonetaryDecimal']['output'];
    originalAmount: Scalars['MonetaryDecimal']['output'];
};

/** The status of the order */
export enum CommerceOrderStatus {
    Cancelled = 'Cancelled',
    Complete = 'Complete',
    Discard = 'Discard',
    Open = 'Open',
    OutOfStock = 'OutOfStock',
    Pending = 'Pending',
    Refunded = 'Refunded',
    WaitPayment = 'WaitPayment',
}

export type CommerceOrderTax = {
    __typename?: 'CommerceOrderTax';
    shipping: Scalars['MonetaryDecimal']['output'];
    total: Scalars['MonetaryDecimal']['output'];
};

export type ContactList = {
    __typename?: 'ContactList';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    title: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
    userEnrolled?: Maybe<Scalars['Boolean']['output']>;
};

export type ContactListCreationInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    title: Scalars['String']['input'];
};

export type ContactListEntry = {
    __typename?: 'ContactListEntry';
    accountId?: Maybe<Scalars['String']['output']>;
    contactList?: Maybe<ContactList>;
    contactListId: Scalars['String']['output'];
    countryCode?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    emailAddress: Scalars['String']['output'];
    firstName?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    ipAddress?: Maybe<Scalars['String']['output']>;
    lastContactedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    lastName?: Maybe<Scalars['String']['output']>;
    name?: Maybe<Scalars['String']['output']>;
    profileId?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    userAgent?: Maybe<Scalars['String']['output']>;
    userUnsubscribed: Scalars['Boolean']['output'];
};

export type ContactListEntryCreatePrivilegedInput = {
    contactListId: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    name?: InputMaybe<Scalars['String']['input']>;
};

export type ContactListEntryInput = {
    contactListIdentifier: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    firstName?: InputMaybe<Scalars['String']['input']>;
    lastName?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
};

export type ContactListResult = {
    __typename?: 'ContactListResult';
    items: Array<ContactList>;
    pagination: Pagination;
};

export type ContactListTargetInput = {
    contactListIdentifier: Scalars['String']['input'];
};

export type ContactListUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    title?: InputMaybe<Scalars['String']['input']>;
};

export type ConversationsForLabelPagination = {
    __typename?: 'ConversationsForLabelPagination';
    items?: Maybe<Array<ChatConversation>>;
    pagination: Pagination;
};

export type CreateEmailCampaignInput = {
    audience: CampaignAudienceInput;
    campaignIdentifier: Scalars['String']['input'];
    description?: InputMaybe<Scalars['String']['input']>;
    genericEmail?: InputMaybe<ScheduleCampaignGenericEmailInput>;
    holdPendingSend?: InputMaybe<Scalars['Boolean']['input']>;
    scheduledSendTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    templateEmail?: InputMaybe<ScheduleCampaignEmailTemplateInput>;
};

export type CreateEngagementEventInput = {
    category?: InputMaybe<Scalars['String']['input']>;
    clientProperties?: InputMaybe<ClientPropertiesInput>;
    deviceProperties?: InputMaybe<DevicePropertiesInput>;
    eventContext?: InputMaybe<EngagementEventContextInput>;
    name: Scalars['String']['input'];
};

export type CreateFeedbackInput = {
    content?: InputMaybe<Scalars['String']['input']>;
    contentType?: InputMaybe<RichContentFormat>;
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    identifier: Scalars['String']['input'];
    reaction: Scalars['String']['input'];
    subject: Scalars['String']['input'];
};

export type CreateFulfillmentInput = {
    baseUrl: Scalars['String']['input'];
    items: Array<CreateFulfillmentItemInput>;
    orderIdentifier: Scalars['String']['input'];
    originAddress: StreetAddressInput;
    trackingInfo: CreateFulfillmentTrackingInfoInput;
};

export type CreateFulfillmentItemInput = {
    id: Scalars['Float']['input'];
    quantity: Scalars['Float']['input'];
};

export type CreateFulfillmentTrackingInfoInput = {
    company: Scalars['String']['input'];
    number: Scalars['String']['input'];
    serviceType: ShippingServiceType;
    url: Scalars['String']['input'];
};

export type CreateOrderRefundInput = {
    lineItems: Array<CreateOrderRefundLineItemInput>;
    orderId: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type CreateOrderRefundLineItemInput = {
    orderLineItemId: Scalars['Float']['input'];
    quantity: Scalars['Float']['input'];
};

export type CreateProductInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    name: Scalars['String']['input'];
    status?: InputMaybe<ProductStatus>;
    variants: Array<CreateProductVariantInput>;
    vendorId: Scalars['String']['input'];
};

export type CreateProductVariantInput = {
    attributes?: InputMaybe<Array<ProductVariantAttributeInput>>;
    barcode?: InputMaybe<Scalars['String']['input']>;
    description?: InputMaybe<Scalars['String']['input']>;
    gtin?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
    inventoryPolicy?: InputMaybe<ProductVariantInventoryPolicy>;
    isVirtual?: InputMaybe<Scalars['Boolean']['input']>;
    name: Scalars['String']['input'];
    position?: InputMaybe<Scalars['Float']['input']>;
    price: ProductVariantPriceInput;
    productId?: InputMaybe<Scalars['String']['input']>;
    setDefault?: InputMaybe<Scalars['Boolean']['input']>;
    sku?: InputMaybe<Scalars['String']['input']>;
    status?: InputMaybe<ProductVariantStatus>;
    taxCode?: InputMaybe<Scalars['String']['input']>;
};

export type CreateSocialMediaPlatformSettingsInput = {
    additionalSettings?: InputMaybe<Scalars['JSON']['input']>;
    platform: SocialMediaPlatform;
    responseBotEnabled: Scalars['Boolean']['input'];
    responseModel?: InputMaybe<Scalars['String']['input']>;
    responseSystemPrompt: Scalars['String']['input'];
    responseTemperature?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateVendorInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    name: Scalars['String']['input'];
};

export enum CreditCardType {
    Amex = 'Amex',
    Discover = 'Discover',
    Mastercard = 'Mastercard',
    Unknown = 'Unknown',
    Visa = 'Visa',
}

export type DataInteractionDatabaseMetrics = {
    __typename?: 'DataInteractionDatabaseMetrics';
    data: Array<Scalars['JSON']['output']>;
    timeInterval: TimeInterval;
};

export type DataInteractionDatabaseRelationInput = {
    data?: InputMaybe<Scalars['JSON']['input']>;
    fieldName: Scalars['String']['input'];
    id?: InputMaybe<Scalars['String']['input']>;
    inverseFieldName?: InputMaybe<Scalars['String']['input']>;
    inverseTableName?: InputMaybe<Scalars['String']['input']>;
    inverseType?: InputMaybe<Scalars['String']['input']>;
    tableName: Scalars['String']['input'];
    type: Scalars['String']['input'];
};

export type DataInteractionDatabaseTableMetricsQueryInput = {
    columnName: Scalars['String']['input'];
    databaseName: Scalars['String']['input'];
    distinctColumnName?: InputMaybe<Scalars['String']['input']>;
    endTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    filters?: InputMaybe<ColumnFilterGroupInput>;
    startTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    tableName: Scalars['String']['input'];
    timeInterval: TimeInterval;
    timeZone?: InputMaybe<Scalars['String']['input']>;
};

export type DataInteractionDatabaseTableRowCreateInput = {
    data: Scalars['JSON']['input'];
    databaseName: Scalars['String']['input'];
    relationData?: InputMaybe<Array<DataInteractionDatabaseRelationInput>>;
    tableName: Scalars['String']['input'];
};

export type DataInteractionDatabaseTableRowUpdateInput = {
    data?: InputMaybe<Scalars['JSON']['input']>;
    databaseName: Scalars['String']['input'];
    id?: InputMaybe<Scalars['String']['input']>;
    tableName: Scalars['String']['input'];
};

export type DatabaseMetadata = {
    __typename?: 'DatabaseMetadata';
    databaseName: Scalars['String']['output'];
};

export type DatabaseTableColumn = {
    __typename?: 'DatabaseTableColumn';
    isGenerated: Scalars['Boolean']['output'];
    isKey: Scalars['Boolean']['output'];
    isNullable: Scalars['Boolean']['output'];
    isPrimaryKey: Scalars['Boolean']['output'];
    keyTableName?: Maybe<Scalars['String']['output']>;
    length: Scalars['String']['output'];
    name: Scalars['String']['output'];
    possibleValues?: Maybe<Array<Scalars['String']['output']>>;
    type: Scalars['String']['output'];
};

export type DatabaseTableMetadata = {
    __typename?: 'DatabaseTableMetadata';
    columns?: Maybe<Array<DatabaseTableColumn>>;
    databaseName: Scalars['String']['output'];
    pagination: Pagination;
    relations?: Maybe<Array<DatabaseTableRelation>>;
    rowCount: Scalars['Int']['output'];
    tableName: Scalars['String']['output'];
};

export type DatabaseTableMetadataWithRows = {
    __typename?: 'DatabaseTableMetadataWithRows';
    columns?: Maybe<Array<DatabaseTableColumn>>;
    databaseName: Scalars['String']['output'];
    items: Array<Scalars['JSON']['output']>;
    pagination: Pagination;
    relations?: Maybe<Array<DatabaseTableRelation>>;
    rowCount: Scalars['Int']['output'];
    tableName: Scalars['String']['output'];
};

export type DatabaseTableRelation = {
    __typename?: 'DatabaseTableRelation';
    fieldName: Scalars['String']['output'];
    inverseFieldName?: Maybe<Scalars['String']['output']>;
    inverseTableName?: Maybe<Scalars['String']['output']>;
    inverseType?: Maybe<Scalars['String']['output']>;
    joinColumns?: Maybe<Array<Scalars['String']['output']>>;
    tableName: Scalars['String']['output'];
    type: Scalars['String']['output'];
};

export type DatabaseTableRowData = {
    __typename?: 'DatabaseTableRowData';
    columns?: Maybe<Array<DatabaseTableColumn>>;
    databaseName: Scalars['String']['output'];
    item?: Maybe<Scalars['JSON']['output']>;
    relations?: Maybe<Array<DatabaseTableRelation>>;
    tableName: Scalars['String']['output'];
};

export type DatabaseTablesResult = {
    __typename?: 'DatabaseTablesResult';
    items: Array<DatabaseTableMetadata>;
    pagination: Pagination;
};

export enum DateInterval {
    Day = 'Day',
    Hour = 'Hour',
    Minute = 'Minute',
    Month = 'Month',
    Quarter = 'Quarter',
    Second = 'Second',
    Week = 'Week',
    Year = 'Year',
}

/** The type of delivery service. */
export enum DeliveryServiceType {
    Ups = 'UPS',
    Usps = 'USPS',
}

/** The status of the delivery */
export enum DeliveryStatus {
    AttemptedDelivery = 'AttemptedDelivery',
    Delivered = 'Delivered',
    InTransit = 'InTransit',
    OutForDelivery = 'OutForDelivery',
    ReadyForPickup = 'ReadyForPickup',
}

export enum DeviceCategory {
    Desktop = 'Desktop',
    Mobile = 'Mobile',
    Tablet = 'Tablet',
    Unknown = 'Unknown',
}

export enum DeviceOrientation {
    Landscape = 'Landscape',
    NotAvailable = 'NotAvailable',
    Portrait = 'Portrait',
}

export type DevicePropertiesInput = {
    orientation?: InputMaybe<DeviceOrientation>;
};

export type DirectEmailTargetInput = {
    emailAddress: Scalars['String']['input'];
    templateProperties?: InputMaybe<Scalars['JSON']['input']>;
};

export type DurableWorkerStoredTaskGql = {
    __typename?: 'DurableWorkerStoredTaskGql';
    rpc: Scalars['JSON']['output'];
};

export type DurableWorkerTaskExecutionGql = {
    __typename?: 'DurableWorkerTaskExecutionGql';
    attempt: Scalars['Float']['output'];
    completedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    elapsedTime?: Maybe<Scalars['Float']['output']>;
    error?: Maybe<Scalars['JSONObject']['output']>;
    id: Scalars['String']['output'];
    outcome?: Maybe<Scalars['String']['output']>;
    result?: Maybe<Scalars['JSON']['output']>;
    startedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    state: DurableWorkerTaskState;
    task?: Maybe<DurableWorkerStoredTaskGql>;
    taskId: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
};

/** The state of the durable worker task execution. */
export enum DurableWorkerTaskState {
    Canceled = 'Canceled',
    Failed = 'Failed',
    NotStarted = 'NotStarted',
    Retry = 'Retry',
    Running = 'Running',
    Success = 'Success',
}

/** Format of the email content */
export enum EmailContentFormat {
    Html = 'HTML',
    Plain = 'Plain',
    FromHttpRequestContentType = 'fromHttpRequestContentType',
    ToHttpRequestContentType = 'toHttpRequestContentType',
}

export type EmailVerification = {
    __typename?: 'EmailVerification';
    emailAddress: Scalars['String']['output'];
    lastEmailSentAt?: Maybe<Scalars['DateTimeISO']['output']>;
    status: EmailVerificationStatus;
};

/** The verification status of an email address. */
export enum EmailVerificationStatus {
    Failed = 'Failed',
    Pending = 'Pending',
    Verified = 'Verified',
}

export type EnergyProfile = {
    __typename?: 'EnergyProfile';
    createdAt: Scalars['DateTimeISO']['output'];
    rollableCredits: Scalars['BigInt']['output'];
    unrollableCredits: Scalars['BigInt']['output'];
};

export type EnergyRecord = {
    __typename?: 'EnergyRecord';
    createdAt: Scalars['DateTimeISO']['output'];
    displaySourceName?: Maybe<Scalars['String']['output']>;
    rollableCredits: Scalars['BigInt']['output'];
    source: Scalars['String']['output'];
    sourceDetails?: Maybe<Scalars['JSON']['output']>;
    type: EnergyRecordType;
    unrollableCredits: Scalars['BigInt']['output'];
    updatedAt?: Maybe<Scalars['DateTimeISO']['output']>;
};

/** The type of the energy record */
export enum EnergyRecordType {
    Consume = 'Consume',
    Generate = 'Generate',
}

export type EngagementEvent = {
    __typename?: 'EngagementEvent';
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    loggedAt: Scalars['DateTimeISO']['output'];
    name: Scalars['String']['output'];
};

export type EngagementEventContextInput = {
    additionalData?: InputMaybe<Scalars['JSON']['input']>;
    loggedAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
    referrer?: InputMaybe<Scalars['String']['input']>;
    traceId?: InputMaybe<Scalars['String']['input']>;
    traceSequenceNumber?: InputMaybe<Scalars['Int']['input']>;
    viewIdentifier?: InputMaybe<Scalars['String']['input']>;
    viewTitle?: InputMaybe<Scalars['String']['input']>;
    visitId?: InputMaybe<Scalars['String']['input']>;
    visitStartAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
};

export type EngagementLocationOverview = {
    __typename?: 'EngagementLocationOverview';
    countryCode?: Maybe<Scalars['String']['output']>;
    latitude?: Maybe<Scalars['String']['output']>;
    longitude?: Maybe<Scalars['String']['output']>;
    uniqueDeviceCount: Scalars['Int']['output'];
};

export type EngagementOverview = {
    __typename?: 'EngagementOverview';
    deviceCategoryPercentages?: Maybe<Scalars['JSON']['output']>;
    locations: Array<EngagementLocationOverview>;
    referrers?: Maybe<Array<EngagementReferrerOverview>>;
    uniqueDeviceIds: Scalars['Int']['output'];
    views?: Maybe<Array<EngagementViewOverview>>;
};

export type EngagementOverviewInput = {
    endTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
    startTime?: InputMaybe<Scalars['DateTimeISO']['input']>;
};

export type EngagementReferrerOverview = {
    __typename?: 'EngagementReferrerOverview';
    referrer?: Maybe<Scalars['String']['output']>;
    uniqueDeviceCount: Scalars['Int']['output'];
};

export type EngagementViewOverview = {
    __typename?: 'EngagementViewOverview';
    uniqueDeviceCount: Scalars['Int']['output'];
    viewIdentifier?: Maybe<Scalars['String']['output']>;
};

export type Entitlement = {
    __typename?: 'Entitlement';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description: Scalars['String']['output'];
    featureKey: Scalars['String']['output'];
    id: Scalars['String']['output'];
    profiles: Array<ProfileEntitlement>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type EntitlementCreateInput = {
    description: Scalars['String']['input'];
    featureKey: Scalars['String']['input'];
};

export type EntitlementInput = {
    featureKey?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
};

export type EntitlementListInput = {
    featureKey?: InputMaybe<Scalars['String']['input']>;
};

export type EntitlementUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    featureKey?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
};

export type Feedback = {
    __typename?: 'Feedback';
    content?: Maybe<Scalars['String']['output']>;
    contentType: RichContentFormat;
    emailAddress?: Maybe<Scalars['String']['output']>;
    identifier: Scalars['String']['output'];
    reaction: Scalars['String']['output'];
    subject: Scalars['String']['output'];
};

export type FeedbackPaginationResult = {
    __typename?: 'FeedbackPaginationResult';
    items: Array<Feedback>;
    pagination: Pagination;
};

export type FontConfig = {
    __typename?: 'FontConfig';
    fontFamily: Scalars['String']['output'];
    fontSize: Scalars['Int']['output'];
};

export type FontConfigInput = {
    fontFamily: Scalars['String']['input'];
    fontSize: Scalars['Int']['input'];
};

export type Form = {
    __typename?: 'Form';
    archivedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    components?: Maybe<Array<FormComponent>>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    metadata?: Maybe<FormMetadata>;
    originalFormId?: Maybe<Scalars['String']['output']>;
    publishedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    status: FormStatus;
    title?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type FormComponent =
    | FormComponentDataCheckbox
    | FormComponentDataCheckboxGrid
    | FormComponentDataDate
    | FormComponentDataDropdown
    | FormComponentDataHeight
    | FormComponentDataLinearScale
    | FormComponentDataMultipleChoice
    | FormComponentDataMultipleChoiceGrid
    | FormComponentDataNumber
    | FormComponentDataParagraph
    | FormComponentDataRating
    | FormComponentDataSectionHeader
    | FormComponentDataShortAnswer
    | FormComponentDataTime
    | FormComponentDataTitleAndDescription
    | FormComponentDataWeight;

export type FormComponentCreateInput = {
    data?: InputMaybe<Scalars['JSON']['input']>;
    description?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    required: Scalars['Boolean']['input'];
    section: Scalars['Int']['input'];
    title?: InputMaybe<Scalars['String']['input']>;
    type: FormComponentType;
};

export type FormComponentDataCheckbox = {
    __typename?: 'FormComponentDataCheckbox';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    maxSelections?: Maybe<Scalars['Int']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    options: Array<Scalars['String']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataCheckboxGrid = {
    __typename?: 'FormComponentDataCheckboxGrid';
    allowEmpty?: Maybe<Scalars['Boolean']['output']>;
    columns: Array<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    maxSelectionsPerRow?: Maybe<Scalars['Int']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    rows: Array<Scalars['String']['output']>;
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataDate = {
    __typename?: 'FormComponentDataDate';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    initialDate?: Maybe<Scalars['DateTimeISO']['output']>;
    maxDate?: Maybe<Scalars['DateTimeISO']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    minDate?: Maybe<Scalars['DateTimeISO']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataDropdown = {
    __typename?: 'FormComponentDataDropdown';
    defaultOption?: Maybe<Scalars['Int']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    options: Array<Scalars['String']['output']>;
    placeholder?: Maybe<Scalars['String']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataHeight = {
    __typename?: 'FormComponentDataHeight';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataLinearScale = {
    __typename?: 'FormComponentDataLinearScale';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    leftLabel?: Maybe<Scalars['String']['output']>;
    max: Scalars['Int']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    min: Scalars['Int']['output'];
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    rightLabel?: Maybe<Scalars['String']['output']>;
    section: Scalars['Int']['output'];
    step: Scalars['Decimal']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataMultipleChoice = {
    __typename?: 'FormComponentDataMultipleChoice';
    defaultOption?: Maybe<Scalars['Int']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    options: Array<Scalars['String']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataMultipleChoiceGrid = {
    __typename?: 'FormComponentDataMultipleChoiceGrid';
    columns: Array<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    rows: Array<Scalars['String']['output']>;
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataNumber = {
    __typename?: 'FormComponentDataNumber';
    allowFloat?: Maybe<Scalars['Boolean']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    max?: Maybe<Scalars['Decimal']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    min?: Maybe<Scalars['Decimal']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataParagraph = {
    __typename?: 'FormComponentDataParagraph';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    placeholder?: Maybe<Scalars['String']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataRating = {
    __typename?: 'FormComponentDataRating';
    allowHalf?: Maybe<Scalars['Boolean']['output']>;
    allowZero?: Maybe<Scalars['Boolean']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    icon: Scalars['String']['output'];
    id: Scalars['String']['output'];
    max: Scalars['Int']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataSectionHeader = {
    __typename?: 'FormComponentDataSectionHeader';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataShortAnswer = {
    __typename?: 'FormComponentDataShortAnswer';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    placeholder?: Maybe<Scalars['String']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataTime = {
    __typename?: 'FormComponentDataTime';
    allowSeconds?: Maybe<Scalars['Boolean']['output']>;
    ampm?: Maybe<Scalars['Boolean']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    initialTime?: Maybe<Scalars['DateTimeISO']['output']>;
    maxTime?: Maybe<Scalars['DateTimeISO']['output']>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    minTime?: Maybe<Scalars['DateTimeISO']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataTitleAndDescription = {
    __typename?: 'FormComponentDataTitleAndDescription';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

export type FormComponentDataWeight = {
    __typename?: 'FormComponentDataWeight';
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    position: Scalars['Int']['output'];
    required: Scalars['Boolean']['output'];
    section: Scalars['Int']['output'];
    title?: Maybe<Scalars['String']['output']>;
    type: FormComponentType;
};

/** The type of component in a form */
export enum FormComponentType {
    Checkbox = 'Checkbox',
    CheckboxGrid = 'CheckboxGrid',
    Date = 'Date',
    Dropdown = 'Dropdown',
    Height = 'Height',
    LinearScale = 'LinearScale',
    MultipleChoice = 'MultipleChoice',
    MultipleChoiceGrid = 'MultipleChoiceGrid',
    Number = 'Number',
    Paragraph = 'Paragraph',
    Rating = 'Rating',
    SectionHeader = 'SectionHeader',
    ShortAnswer = 'ShortAnswer',
    Time = 'Time',
    TitleAndDescription = 'TitleAndDescription',
    Weight = 'Weight',
}

export type FormCreateInput = {
    components?: InputMaybe<Array<FormComponentCreateInput>>;
    description?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<FormMetadataInput>;
    title?: InputMaybe<Scalars['String']['input']>;
};

export type FormMetadata = {
    __typename?: 'FormMetadata';
    theme?: Maybe<FormThemeMetadata>;
};

export type FormMetadataInput = {
    theme?: InputMaybe<FormThemeMetadataInput>;
};

export enum FormStatus {
    Archived = 'Archived',
    Draft = 'Draft',
    Published = 'Published',
}

export type FormThemeMetadata = {
    __typename?: 'FormThemeMetadata';
    backgroundColor?: Maybe<Scalars['String']['output']>;
    header?: Maybe<FontConfig>;
    primaryColor?: Maybe<Scalars['String']['output']>;
    question?: Maybe<FontConfig>;
    text?: Maybe<FontConfig>;
};

export type FormThemeMetadataInput = {
    backgroundColor?: InputMaybe<Scalars['String']['input']>;
    header?: InputMaybe<FontConfigInput>;
    primaryColor?: InputMaybe<Scalars['String']['input']>;
    question?: InputMaybe<FontConfigInput>;
    text?: InputMaybe<FontConfigInput>;
};

export type FormUpdateInput = {
    components?: InputMaybe<Array<FormComponentCreateInput>>;
    description?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<FormMetadataInput>;
    title?: InputMaybe<Scalars['String']['input']>;
};

export type FormUserData = {
    __typename?: 'FormUserData';
    accountId?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    data: Scalars['JSON']['output'];
    emailAddress?: Maybe<Scalars['String']['output']>;
    formId: Scalars['String']['output'];
    id: Scalars['String']['output'];
    profileId?: Maybe<Scalars['String']['output']>;
    userIdentifier?: Maybe<Scalars['String']['output']>;
};

export type FulfillmentOrder = {
    __typename?: 'FulfillmentOrder';
    createdAt: Scalars['DateTimeISO']['output'];
    emailAddress: Scalars['String']['output'];
    holdOnShipping: Scalars['Boolean']['output'];
    identifier: Scalars['String']['output'];
    lineItems: Array<FulfillmentOrderLineItem>;
    shipments: Array<Shipment>;
    shippingAddress: StreetAddressObject;
};

export type FulfillmentOrderLineItem = {
    __typename?: 'FulfillmentOrderLineItem';
    orderLineItemId: Scalars['String']['output'];
    productVariant: FulfillmentProductVariant;
    productVariantId: Scalars['String']['output'];
    quantity: Scalars['Int']['output'];
};

export type FulfillmentProductVariant = {
    __typename?: 'FulfillmentProductVariant';
    barcode?: Maybe<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    gtin?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
    sku?: Maybe<Scalars['String']['output']>;
};

export type GqlAssetMetadata = {
    __typename?: 'GqlAssetMetadata';
    altText?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    fileHash?: Maybe<Scalars['String']['output']>;
    name?: Maybe<Scalars['String']['output']>;
    path?: Maybe<Scalars['String']['output']>;
    tags?: Maybe<Array<Scalars['String']['output']>>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type GqlAssetVariant = {
    __typename?: 'GqlAssetVariant';
    extension: Scalars['String']['output'];
    name: Scalars['String']['output'];
    size?: Maybe<Scalars['Float']['output']>;
    uploadedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    url?: Maybe<Scalars['String']['output']>;
};

export type GqlBulkOperationResult = {
    __typename?: 'GqlBulkOperationResult';
    failedAssetIds: Array<Scalars['String']['output']>;
    failureCount: Scalars['Float']['output'];
    message?: Maybe<Scalars['String']['output']>;
    successCount: Scalars['Float']['output'];
};

export type GqlCampaignEmailEntry = {
    __typename?: 'GqlCampaignEmailEntry';
    fromAddress?: Maybe<Scalars['String']['output']>;
    status: Scalars['String']['output'];
    subject: Scalars['String']['output'];
    toAddress: Scalars['String']['output'];
    topic: Scalars['String']['output'];
};

export type GqlCampaignEmailEntryResult = {
    __typename?: 'GqlCampaignEmailEntryResult';
    items: Array<GqlCampaignEmailEntry>;
    pagination: Pagination;
};

export type GqlCampaignLastSentEmail = {
    __typename?: 'GqlCampaignLastSentEmail';
    content: Scalars['String']['output'];
    contentFormat: Scalars['String']['output'];
    subject: Scalars['String']['output'];
    toAddress: Scalars['String']['output'];
};

export type GqlCampaignStatus = {
    __typename?: 'GqlCampaignStatus';
    campaignIdentifier: Scalars['String']['output'];
    failed: Scalars['Float']['output'];
    holding: Scalars['Float']['output'];
    lastActivity?: Maybe<Scalars['DateTimeISO']['output']>;
    scheduled: Scalars['Float']['output'];
    sending: Scalars['Float']['output'];
    sent: Scalars['Float']['output'];
    totalEmails: Scalars['Float']['output'];
    waitingInQueue: Scalars['Float']['output'];
};

export type GqlCampaignStatusResult = {
    __typename?: 'GqlCampaignStatusResult';
    items: Array<GqlCampaignStatus>;
    pagination: Pagination;
};

export type GqlChatConversationModelRequestLog = {
    __typename?: 'GqlChatConversationModelRequestLog';
    apiKeyIdentifier?: Maybe<Scalars['String']['output']>;
    companionId?: Maybe<Scalars['String']['output']>;
    conversationId?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    errorMessage?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    instructionsIds?: Maybe<Array<Scalars['String']['output']>>;
    modelId?: Maybe<Scalars['String']['output']>;
    requestMessageTokenCount?: Maybe<Scalars['Float']['output']>;
    requestMessages?: Maybe<Scalars['JSON']['output']>;
    requestMetadata: Scalars['JSON']['output'];
    responseMessage?: Maybe<Scalars['String']['output']>;
    responseMessageTokenCount?: Maybe<Scalars['Float']['output']>;
    tokenUsage?: Maybe<GqlChatTokenUsage>;
    triggerMessageId?: Maybe<Scalars['String']['output']>;
    type: Scalars['String']['output'];
};

export type GqlChatTokenInputDetail = {
    __typename?: 'GqlChatTokenInputDetail';
    cacheReadTokens?: Maybe<Scalars['Float']['output']>;
    cacheWriteTokens?: Maybe<Scalars['Float']['output']>;
    noCacheTokens?: Maybe<Scalars['Float']['output']>;
};

export type GqlChatTokenOutputDetail = {
    __typename?: 'GqlChatTokenOutputDetail';
    reasoningTokens?: Maybe<Scalars['Float']['output']>;
    textTokens?: Maybe<Scalars['Float']['output']>;
};

export type GqlChatTokenUsage = {
    __typename?: 'GqlChatTokenUsage';
    cachedInputTokens?: Maybe<Scalars['Float']['output']>;
    inputTokenDetails?: Maybe<GqlChatTokenInputDetail>;
    inputTokens?: Maybe<Scalars['Float']['output']>;
    outputTokenDetails?: Maybe<GqlChatTokenOutputDetail>;
    outputTokens?: Maybe<Scalars['Float']['output']>;
    reasoningTokens?: Maybe<Scalars['Float']['output']>;
    totalTokens?: Maybe<Scalars['Float']['output']>;
};

export type GqlDurableWorkerAvailableMigration = {
    __typename?: 'GqlDurableWorkerAvailableMigration';
    /** The migration index. */
    idx: Scalars['Float']['output'];
    /** The migration tag/name (e.g., "0001_initial_setup"). */
    tag: Scalars['String']['output'];
    /** The timestamp when the migration was created. */
    when: Scalars['Float']['output'];
};

export type GqlDurableWorkerColumn = {
    __typename?: 'GqlDurableWorkerColumn';
    /** The default value for the column. */
    defaultValue?: Maybe<Scalars['String']['output']>;
    /** The column name. */
    name: Scalars['String']['output'];
    /** Whether the column is nullable. */
    nullable: Scalars['Boolean']['output'];
    /** Whether the column is a primary key. */
    primaryKey: Scalars['Boolean']['output'];
    /** The column type. */
    type: Scalars['String']['output'];
};

export type GqlDurableWorkerDatabaseSizeResult = {
    __typename?: 'GqlDurableWorkerDatabaseSizeResult';
    /** The database size in bytes. */
    databaseSize: Scalars['Float']['output'];
};

export type GqlDurableWorkerInput = {
    /** The durable object ID. Either durableObjectId or durableObjectName must be provided. */
    durableObjectId?: InputMaybe<Scalars['String']['input']>;
    /** The durable object name. Either durableObjectId or durableObjectName must be provided. */
    durableObjectName?: InputMaybe<Scalars['String']['input']>;
    /** The namespace of the durable object. If not provided and only one namespace is configured, that namespace will be used as default. */
    namespace?: InputMaybe<Scalars['String']['input']>;
};

export type GqlDurableWorkerMigration = {
    __typename?: 'GqlDurableWorkerMigration';
    /** The timestamp when the migration was applied. */
    createdAt: Scalars['Float']['output'];
    /** The migration ID. */
    id: Scalars['Float']['output'];
    /** The migration tag/name (e.g., "0001_initial_setup"). */
    tag: Scalars['String']['output'];
};

export type GqlDurableWorkerMigrationsResult = {
    __typename?: 'GqlDurableWorkerMigrationsResult';
    /** The list of migrations that have been applied. */
    appliedMigrations: Array<GqlDurableWorkerMigration>;
    /** The list of all available migrations in the system. */
    availableMigrations: Array<GqlDurableWorkerAvailableMigration>;
};

export type GqlDurableWorkerReasonInput = {
    /** The durable object ID. Either durableObjectId or durableObjectName must be provided. */
    durableObjectId?: InputMaybe<Scalars['String']['input']>;
    /** The durable object name. Either durableObjectId or durableObjectName must be provided. */
    durableObjectName?: InputMaybe<Scalars['String']['input']>;
    /** The namespace of the durable object. If not provided and only one namespace is configured, that namespace will be used as default. */
    namespace?: InputMaybe<Scalars['String']['input']>;
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type GqlDurableWorkerSchemaResult = {
    __typename?: 'GqlDurableWorkerSchemaResult';
    /** The tables in the database schema. */
    tables: Array<GqlDurableWorkerTable>;
};

export type GqlDurableWorkerStatusResult = {
    __typename?: 'GqlDurableWorkerStatusResult';
    /** The tasks currently being processed. */
    activeTasks: Array<Scalars['JSON']['output']>;
    /** The timestamp of the last task processed. */
    lastTaskResult?: Maybe<Scalars['JSON']['output']>;
    /** The tasks currently scheduled for future execution. */
    scheduledTasks: Array<Scalars['JSON']['output']>;
    /** The current status of the durable worker. */
    state: Scalars['String']['output'];
    /** The tasks currently stored in the durable worker. */
    storedTasks: Array<Scalars['JSON']['output']>;
    /** The total number of tasks processed since the worker started. */
    totalTasksProcessed: Scalars['Float']['output'];
};

export type GqlDurableWorkerTable = {
    __typename?: 'GqlDurableWorkerTable';
    /** The columns in the table. */
    columns: Array<GqlDurableWorkerColumn>;
    /** The table name. */
    name: Scalars['String']['output'];
};

export type GqlDurableWorkerTaskHistoryResult = {
    __typename?: 'GqlDurableWorkerTaskHistoryResult';
    /** The task execution history items. */
    items: Array<DurableWorkerTaskExecutionGql>;
    pagination: Pagination;
};

export type GqlDurableWorkerTaskInput = {
    /** The durable object ID. Either durableObjectId or durableObjectName must be provided. */
    durableObjectId?: InputMaybe<Scalars['String']['input']>;
    /** The durable object name. Either durableObjectId or durableObjectName must be provided. */
    durableObjectName?: InputMaybe<Scalars['String']['input']>;
    /** The namespace of the durable object. If not provided and only one namespace is configured, that namespace will be used as default. */
    namespace?: InputMaybe<Scalars['String']['input']>;
    /** Optional task ID to filter execution history. */
    taskId?: InputMaybe<Scalars['String']['input']>;
};

export type GqlManagedAsset = {
    __typename?: 'GqlManagedAsset';
    groupPath: Scalars['String']['output'];
    id: Scalars['String']['output'];
    metadata: GqlAssetMetadata;
    variants: Array<GqlAssetVariant>;
};

export type GqlMediaObject = {
    __typename?: 'GqlMediaObject';
    type: MediaObjectType;
    url: Scalars['String']['output'];
    variant?: Maybe<Scalars['String']['output']>;
};

export type GqlPagedManagedAssets = {
    __typename?: 'GqlPagedManagedAssets';
    items: Array<GqlManagedAsset>;
    pagination: Pagination;
};

export type GqlPostReaction = {
    __typename?: 'GqlPostReaction';
    content: Scalars['String']['output'];
    count: Scalars['Int']['output'];
    reacted: Scalars['Boolean']['output'];
};

/** The label color to be used for display */
export enum LabelColorOption {
    Blue = 'Blue',
    Green = 'Green',
}

export enum MediaObjectType {
    File = 'File',
    Image = 'Image',
    Video = 'Video',
}

export type Mutation = {
    __typename?: 'Mutation';
    /** Grant an access role to an account. */
    accountAccessRoleAssignmentCreatePrivileged: AccessRoleAssignment;
    /** Revoke an access role from an account. */
    accountAccessRoleAssignmentRevokePrivileged: OperationResult;
    /** Create a new access role. */
    accountAccessRoleCreatePrivileged: AccessRole;
    /** Delete an access role. */
    accountAccessRoleDeletePrivileged: OperationResult;
    /** Update an access role. */
    accountAccessRoleUpdatePrivileged: AccessRole;
    accountAdministratorSessionCreate: AuthenticationSession;
    accountAuthenticationEmailVerificationSend: AuthenticationEmailVerification;
    accountAuthenticationEmailVerificationVerify: AuthenticationEmailVerification;
    accountAuthenticationPasswordVerify: AuthenticationOperationResult;
    accountAuthenticationRegistrationComplete: AuthenticationOperationResult;
    accountAuthenticationRegistrationOrSignInCreate: AuthenticationRegistrationOrSignIn;
    accountAuthenticationSignInComplete: AuthenticationOperationResult;
    accountDelete: OperationResult;
    accountDeletePrivileged: OperationResult;
    accountEmailDelete: OperationResult;
    accountEmailMakePrimary: AccountEmail;
    accountEmailVerificationComplete: AccountEmail;
    accountEmailVerificationSend: EmailVerification;
    /** Create a new entitlement. */
    accountEntitlementCreatePrivileged: Entitlement;
    /** Delete an entitlement. */
    accountEntitlementDeletePrivileged: OperationResult;
    /** Update an entitlement. */
    accountEntitlementUpdatePrivileged: Entitlement;
    accountMaintenanceSessionCreate: AuthenticationSession;
    accountPasswordUpdate: OperationResult;
    /** Manually grant an entitlement to a profile. */
    accountProfileEntitlementCreatePrivileged: ProfileEntitlement;
    /** Revoke a profile entitlement. */
    accountProfileEntitlementRevokePrivileged: OperationResult;
    accountProfileImageRemove: Profile;
    accountProfileUpdate: Profile;
    accountSessionDelete: OperationResult;
    accountSignOut: OperationResult;
    assetManagementBulkDelete: GqlBulkOperationResult;
    assetManagementChangePath: GqlManagedAsset;
    assetManagementRemove: OperationResult;
    assetManagementRemoveVariant: OperationResult;
    assetManagementUpdateMetadata: GqlManagedAsset;
    campaignScheduleNowPrivileged: ScheduleCampaignResult;
    chatCompanionCreate: ChatCompanion;
    chatCompanionDelete: OperationResult;
    chatCompanionModelCreate: ChatCompanionModel;
    chatCompanionModelDelete: OperationResult;
    chatCompanionModelUpdate: ChatCompanionModel;
    chatCompanionUpdate: ChatCompanion;
    chatConversationDelete: OperationResult;
    chatConversationLabelAssignConversation: OperationResult;
    chatConversationLabelCreate: ChatConversationUserLabel;
    chatConversationLabelDelete: OperationResult;
    chatConversationLabelUpdate: ChatConversationUserLabel;
    chatConversationLabelUpdatePosition: ChatConversationUserLabel;
    chatConversationStopStreaming?: Maybe<ChatConversation>;
    chatConversationUpdate: ChatConversation;
    chatMessageDelete: OperationResult;
    chatMessageSwitchBranch: PagedChatMessages;
    chatMessageUpdate: ChatMessage;
    chatProfileInstructionsCreate: ChatInstructions;
    chatProfileInstructionsDelete: OperationResult;
    chatProfileInstructionsGenerate: ChatInstructions;
    chatProfileSettingsUpdate: ChatProfileSettings;
    chatSystemInstructionsCreate: ChatInstructions;
    chatSystemInstructionsDelete: OperationResult;
    chatUserInstructionsCreate: ChatUserInstructions;
    chatUserInstructionsDelete: OperationResult;
    chatUserInstructionsMigrate: OperationResult;
    chatUserInstructionsUpdate: ChatUserInstructions;
    chatUserProfileInstructionsGenerate: ChatUserInstructions;
    commerceCheckoutSessionCreateDirect: CommerceCheckoutSession;
    commerceCreateFulfillment: Shipment;
    commerceOrderCancel: OperationResult;
    commerceOrderRefund: Refund;
    commerceProductCreate: Product;
    commerceProductUpdate: Product;
    commerceRefundRequestRejectPrivileged: Refund;
    commerceVendorCreate: Vendor;
    commerceVendorUpdate: Vendor;
    contactListCreatePrivileged: ContactList;
    contactListDeletePrivileged: OperationResult;
    contactListEntryCreate: ContactListEntry;
    contactListEntryCreatePrivileged: ContactListEntry;
    contactListEntryUnsubscribe: OperationResult;
    contactListUpdatePrivileged: ContactList;
    createCampaignPrivileged: ScheduleCampaignResult;
    dataInteractionDatabaseTableRowCreate: Scalars['JSON']['output'];
    dataInteractionDatabaseTableRowDelete: OperationResult;
    dataInteractionDatabaseTableRowUpdate: Scalars['JSON']['output'];
    dataInteractionDatabaseTableRowsDelete: Scalars['Int']['output'];
    deleteChatAttachment: OperationResult;
    durableWorkerAbortPrivileged: OperationResult;
    durableWorkerDisposePrivileged: OperationResult;
    durableWorkerScheduleNextAlarmPrivileged: OperationResult;
    durableWorkerShutdownPrivileged: OperationResult;
    energyRechargePrivileged: OperationResult;
    engagementEventCreate: OperationResult;
    engagementEventsCreate: OperationResult;
    feedbackCreate: Feedback;
    feedbackDeletePrivileged: OperationResult;
    formArchive: Form;
    formCreate: Form;
    formFork: Form;
    formPublish: Form;
    formUpdate: Form;
    notificationBindingCreate: NotificationBinding;
    notificationBindingDelete: OperationResult;
    notificationDestinationDelete: OperationResult;
    notificationDestinationEmailCreate: NotificationDestination;
    notificationDestinationEmailUpdate: NotificationDestination;
    notificationDestinationEmailVerificationComplete: NotificationDestination;
    notificationDestinationEmailVerificationSend: EmailVerification;
    phiCheckoutSessionCreate: CommerceCheckoutSession;
    postCommentCreate: PostComment;
    postCommentDelete: OperationResult;
    postCreatePrivileged: Post;
    postDelete: OperationResult;
    postDeletePrivileged: OperationResult;
    postDraft: Post;
    postPublish: Post;
    postPublishPrivileged: Post;
    postReactionCreate: OperationResult;
    postReactionDelete: OperationResult;
    postReportCreate: PostReport;
    postReportModerate: Post;
    postTopicAssignPost: OperationResult;
    postTopicCreate: PostTopic;
    postTopicDelete: OperationResult;
    postTopicUpdate: PostTopic;
    postTopicUpdatePosition: PostTopic;
    postUnvote: OperationResult;
    postUpdate: Post;
    postUpdatePrivileged: Post;
    postVote: OperationResult;
    principleReviewCreate: Post;
    productReviewDeletePrivilged: OperationResult;
    productVariantRemoveGalleryAsset: ProductVariant;
    productVariantReorderGallery: ProductVariant;
    socialMediaPlatformSettingsCreate: OperationResult;
    socialMediaPlatformSettingsUpdate: OperationResult;
    socialResponseApprove: SocialResponse;
    socialResponseReject: SocialResponse;
    socialResponseUpdate: SocialResponse;
    stackAffiliateProgramEnrollmentAddCodePrivileged: StackAffiliateProgramCode;
    stackAffiliateProgramEnrollmentCreate: StackAffiliateProgramEnrollment;
    stackAffiliateProgramEnrollmentDeleteCodePrivileged: OperationResult;
    stackAffiliateProgramEnrollmentUpdate: StackAffiliateProgramEnrollment;
    stackSubscriptionCancel: StackSubscription;
    stackSubscriptionCancelPrivileged: StackSubscription;
    stackSubscriptionSchedule: StackSubscription;
    stackSubscriptionSchedulePrivileged: StackSubscription;
    stackSubscriptionSendAnotherBox?: Maybe<CommerceOrder>;
    stackSubscriptionSwitchProduct: StackSubscription;
    stackSubscriptionSwitchProductPrivileged: StackSubscription;
    stackSubscriptionTogglePause: StackSubscription;
    stackSubscriptionTogglePausePrivileged: StackSubscription;
    stackSubscriptionUpdateBillingInfo: StackSubscription;
    stackSubscriptionUpdateShippingInfo: StackSubscription;
    stackSubscriptionUpdateShippingInfoPrivileged: StackSubscription;
    stackSubscriptionUpdateTitle: StackSubscription;
    stripePaymentCreateSetupIntent: StripeSetupIntentCreateResult;
    submitForm: FormUserData;
    supportTicketAssign: SupportTicket;
    supportTicketCommentCreate: SupportTicketComment;
    supportTicketCommentCreatePrivileged: SupportTicketComment;
    supportTicketCreate: SupportTicket;
    supportTicketCreatePrivileged: SupportTicket;
    supportTicketUpdatePrivileged: SupportTicket;
    supportTicketUpdateStatusPrivileged: SupportTicket;
    systemLogCreate: OperationResult;
    upsTrackingAlertSubscribeByTrackingNumber: OperationResult;
    warehouseCreate: Warehouse;
    warehouseDelete: OperationResult;
    warehouseInventoryCreate: WarehouseInventory;
    warehouseInventoryDelete: OperationResult;
    warehouseInventoryUpdate: WarehouseInventory;
    warehouseUpdate: Warehouse;
};

export type MutationAccountAccessRoleAssignmentCreatePrivilegedArgs = {
    input: AccessRoleAssignmentCreateInput;
};

export type MutationAccountAccessRoleAssignmentRevokePrivilegedArgs = {
    input: AccessRoleAssignmentRevokeInput;
};

export type MutationAccountAccessRoleCreatePrivilegedArgs = {
    input: AccessRoleCreateInput;
};

export type MutationAccountAccessRoleDeletePrivilegedArgs = {
    input: AccessRoleInput;
};

export type MutationAccountAccessRoleUpdatePrivilegedArgs = {
    input: AccessRoleUpdateInput;
};

export type MutationAccountAuthenticationEmailVerificationVerifyArgs = {
    input: AccountEmailVerificationVerifyInput;
};

export type MutationAccountAuthenticationPasswordVerifyArgs = {
    input: AccountPasswordVerifyInput;
};

export type MutationAccountAuthenticationRegistrationCompleteArgs = {
    input: AccountRegistrationCompleteInput;
};

export type MutationAccountAuthenticationRegistrationOrSignInCreateArgs = {
    input: AccountRegistrationOrSignInCreateInput;
};

export type MutationAccountDeleteArgs = {
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type MutationAccountDeletePrivilegedArgs = {
    input: AccountDeleteInput;
};

export type MutationAccountEmailDeleteArgs = {
    accountEmailId: Scalars['String']['input'];
};

export type MutationAccountEmailMakePrimaryArgs = {
    accountEmailId: Scalars['String']['input'];
};

export type MutationAccountEmailVerificationCompleteArgs = {
    input: AccountEmailVerificationCompleteInput;
};

export type MutationAccountEmailVerificationSendArgs = {
    input: AccountEmailVerificationSendInput;
};

export type MutationAccountEntitlementCreatePrivilegedArgs = {
    input: EntitlementCreateInput;
};

export type MutationAccountEntitlementDeletePrivilegedArgs = {
    input: EntitlementInput;
};

export type MutationAccountEntitlementUpdatePrivilegedArgs = {
    input: EntitlementUpdateInput;
};

export type MutationAccountPasswordUpdateArgs = {
    input: AccountPasswordUpdateInput;
};

export type MutationAccountProfileEntitlementCreatePrivilegedArgs = {
    input: ProfileEntitlementCreateInput;
};

export type MutationAccountProfileEntitlementRevokePrivilegedArgs = {
    input: ProfileEntitlementInput;
};

export type MutationAccountProfileUpdateArgs = {
    input: AccountProfileUpdateInput;
};

export type MutationAccountSessionDeleteArgs = {
    input: AccountSessionDeleteInput;
};

export type MutationAssetManagementBulkDeleteArgs = {
    assetIds: Array<Scalars['String']['input']>;
    purge?: InputMaybe<Scalars['Boolean']['input']>;
};

export type MutationAssetManagementChangePathArgs = {
    assetId: Scalars['String']['input'];
    newPath: Scalars['String']['input'];
};

export type MutationAssetManagementRemoveArgs = {
    assetId: Scalars['String']['input'];
};

export type MutationAssetManagementRemoveVariantArgs = {
    assetId: Scalars['String']['input'];
    variantName: Scalars['String']['input'];
};

export type MutationAssetManagementUpdateMetadataArgs = {
    input: UpdateAssetMetadataInput;
};

export type MutationCampaignScheduleNowPrivilegedArgs = {
    input: ScheduleEmailCampaignNowInput;
};

export type MutationChatCompanionCreateArgs = {
    input: ChatCompanionCreateInput;
};

export type MutationChatCompanionDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatCompanionModelCreateArgs = {
    input: ChatCompanionModelCreateInput;
};

export type MutationChatCompanionModelDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatCompanionModelUpdateArgs = {
    id: Scalars['String']['input'];
    input: ChatCompanionModelUpdateInput;
};

export type MutationChatCompanionUpdateArgs = {
    id: Scalars['String']['input'];
    input: ChatCompanionUpdateInput;
};

export type MutationChatConversationDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatConversationLabelAssignConversationArgs = {
    assign: Scalars['Boolean']['input'];
    conversationId: Scalars['String']['input'];
    labelId: Scalars['String']['input'];
};

export type MutationChatConversationLabelCreateArgs = {
    input: ChatConversationUserLabelCreateInput;
};

export type MutationChatConversationLabelDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatConversationLabelUpdateArgs = {
    id: Scalars['String']['input'];
    input: ChatConversationUserLabelUpdateInput;
};

export type MutationChatConversationLabelUpdatePositionArgs = {
    id: Scalars['String']['input'];
    input: ChatConversationUserLabelUpdatePositionInput;
};

export type MutationChatConversationStopStreamingArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatConversationUpdateArgs = {
    id: Scalars['String']['input'];
    input: ChatConversationUpdateInput;
};

export type MutationChatMessageDeleteArgs = {
    deleteBranch?: Scalars['Boolean']['input'];
    id: Scalars['String']['input'];
};

export type MutationChatMessageSwitchBranchArgs = {
    currentMessageId: Scalars['String']['input'];
    targetMessageId: Scalars['String']['input'];
};

export type MutationChatMessageUpdateArgs = {
    conversationId: Scalars['String']['input'];
    id: Scalars['String']['input'];
    input: ChatMessageUpdateInput;
};

export type MutationChatProfileInstructionsCreateArgs = {
    content: Scalars['String']['input'];
};

export type MutationChatProfileInstructionsDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatProfileSettingsUpdateArgs = {
    input: ChatProfileSettingsUpdateInput;
};

export type MutationChatSystemInstructionsCreateArgs = {
    content: Scalars['String']['input'];
};

export type MutationChatSystemInstructionsDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatUserInstructionsCreateArgs = {
    activate: Scalars['Boolean']['input'];
    content: Scalars['String']['input'];
};

export type MutationChatUserInstructionsDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationChatUserInstructionsMigrateArgs = {
    userProfileId: Scalars['String']['input'];
};

export type MutationChatUserInstructionsUpdateArgs = {
    content: Scalars['String']['input'];
    id: Scalars['String']['input'];
};

export type MutationChatUserProfileInstructionsGenerateArgs = {
    skipIfExists?: InputMaybe<Scalars['Boolean']['input']>;
};

export type MutationCommerceCheckoutSessionCreateDirectArgs = {
    input: CommerceCheckoutSessionCreateDirectInput;
};

export type MutationCommerceCreateFulfillmentArgs = {
    input: CreateFulfillmentInput;
};

export type MutationCommerceOrderCancelArgs = {
    orderId: Scalars['String']['input'];
};

export type MutationCommerceOrderRefundArgs = {
    input: CreateOrderRefundInput;
};

export type MutationCommerceProductCreateArgs = {
    input: CreateProductInput;
};

export type MutationCommerceProductUpdateArgs = {
    input: UpdateProductInput;
};

export type MutationCommerceRefundRequestRejectPrivilegedArgs = {
    id: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCommerceVendorCreateArgs = {
    input: CreateVendorInput;
};

export type MutationCommerceVendorUpdateArgs = {
    input: UpdateVendorInput;
};

export type MutationContactListCreatePrivilegedArgs = {
    data: ContactListCreationInput;
};

export type MutationContactListDeletePrivilegedArgs = {
    forceDelete?: InputMaybe<Scalars['Boolean']['input']>;
    id: Scalars['String']['input'];
};

export type MutationContactListEntryCreateArgs = {
    data: ContactListEntryInput;
};

export type MutationContactListEntryCreatePrivilegedArgs = {
    data: ContactListEntryCreatePrivilegedInput;
};

export type MutationContactListEntryUnsubscribeArgs = {
    contactListIdentifier: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type MutationContactListUpdatePrivilegedArgs = {
    input: ContactListUpdateInput;
};

export type MutationCreateCampaignPrivilegedArgs = {
    input: CreateEmailCampaignInput;
};

export type MutationDataInteractionDatabaseTableRowCreateArgs = {
    input: DataInteractionDatabaseTableRowCreateInput;
};

export type MutationDataInteractionDatabaseTableRowDeleteArgs = {
    databaseName: Scalars['String']['input'];
    id: Scalars['String']['input'];
    ignoreOrphantCheck?: InputMaybe<Scalars['Boolean']['input']>;
    tableName: Scalars['String']['input'];
};

export type MutationDataInteractionDatabaseTableRowUpdateArgs = {
    input: DataInteractionDatabaseTableRowUpdateInput;
};

export type MutationDataInteractionDatabaseTableRowsDeleteArgs = {
    databaseName: Scalars['String']['input'];
    ids: Array<Scalars['String']['input']>;
    ignoreOrphantCheck?: InputMaybe<Scalars['Boolean']['input']>;
    tableName: Scalars['String']['input'];
};

export type MutationDeleteChatAttachmentArgs = {
    identifier: Scalars['String']['input'];
};

export type MutationDurableWorkerAbortPrivilegedArgs = {
    input: GqlDurableWorkerReasonInput;
};

export type MutationDurableWorkerDisposePrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type MutationDurableWorkerScheduleNextAlarmPrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type MutationDurableWorkerShutdownPrivilegedArgs = {
    input: GqlDurableWorkerReasonInput;
};

export type MutationEnergyRechargePrivilegedArgs = {
    emailAddress: Scalars['String']['input'];
    rollableEnergy: Scalars['BigInt']['input'];
    unrollableEnergy: Scalars['BigInt']['input'];
};

export type MutationEngagementEventCreateArgs = {
    input: CreateEngagementEventInput;
};

export type MutationEngagementEventsCreateArgs = {
    inputs: Array<CreateEngagementEventInput>;
};

export type MutationFeedbackCreateArgs = {
    input: CreateFeedbackInput;
};

export type MutationFeedbackDeletePrivilegedArgs = {
    id: Scalars['String']['input'];
};

export type MutationFormArchiveArgs = {
    id: Scalars['String']['input'];
};

export type MutationFormCreateArgs = {
    input: FormCreateInput;
};

export type MutationFormForkArgs = {
    id: Scalars['String']['input'];
};

export type MutationFormPublishArgs = {
    id: Scalars['String']['input'];
};

export type MutationFormUpdateArgs = {
    id: Scalars['String']['input'];
    input: FormUpdateInput;
};

export type MutationNotificationBindingCreateArgs = {
    input: NotificationBindingCreateInput;
};

export type MutationNotificationBindingDeleteArgs = {
    input: NotificationBindingInput;
};

export type MutationNotificationDestinationDeleteArgs = {
    input: NotificationDestinationDeleteInput;
};

export type MutationNotificationDestinationEmailCreateArgs = {
    input: NotificationDestinationEmailCreateInput;
};

export type MutationNotificationDestinationEmailUpdateArgs = {
    input: NotificationDestinationEmailUpdateInput;
};

export type MutationNotificationDestinationEmailVerificationCompleteArgs = {
    input: NotificationDestinationEmailVerificationCompleteInput;
};

export type MutationNotificationDestinationEmailVerificationSendArgs = {
    input: NotificationDestinationEmailVerificationSendInput;
};

export type MutationPhiCheckoutSessionCreateArgs = {
    input: CommerceCheckoutSessionCreateDirectInput;
};

export type MutationPostCommentCreateArgs = {
    input: PostCommentCreateInput;
};

export type MutationPostCommentDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationPostCreatePrivilegedArgs = {
    input: PostCreateInput;
};

export type MutationPostDeleteArgs = {
    id: Scalars['String']['input'];
    note?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPostDeletePrivilegedArgs = {
    id: Scalars['String']['input'];
    note?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPostDraftArgs = {
    id: Scalars['String']['input'];
};

export type MutationPostPublishArgs = {
    id: Scalars['String']['input'];
};

export type MutationPostPublishPrivilegedArgs = {
    id: Scalars['String']['input'];
};

export type MutationPostReactionCreateArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    content: Scalars['String']['input'];
    postId?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPostReactionDeleteArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    content: Scalars['String']['input'];
    postId?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPostReportCreateArgs = {
    input: PostReportInput;
};

export type MutationPostReportModerateArgs = {
    approval: Scalars['Boolean']['input'];
    id: Scalars['String']['input'];
    note?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPostTopicAssignPostArgs = {
    assign: Scalars['Boolean']['input'];
    postId: Scalars['String']['input'];
    topicId: Scalars['String']['input'];
};

export type MutationPostTopicCreateArgs = {
    input: PostTopicCreateInput;
};

export type MutationPostTopicDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationPostTopicUpdateArgs = {
    input: PostTopicUpdateInput;
};

export type MutationPostTopicUpdatePositionArgs = {
    id: Scalars['String']['input'];
    input: PostTopicUpdatePositionInput;
};

export type MutationPostUnvoteArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    postId?: InputMaybe<Scalars['String']['input']>;
    type?: InputMaybe<PostVoteType>;
};

export type MutationPostUpdateArgs = {
    id: Scalars['String']['input'];
    input: PostUpdateInput;
};

export type MutationPostUpdatePrivilegedArgs = {
    id: Scalars['String']['input'];
    input: PostUpdateInput;
};

export type MutationPostVoteArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    postId?: InputMaybe<Scalars['String']['input']>;
    type?: InputMaybe<PostVoteType>;
};

export type MutationPrincipleReviewCreateArgs = {
    id: Scalars['String']['input'];
};

export type MutationProductReviewDeletePrivilgedArgs = {
    reviewIdentifier: Scalars['String']['input'];
};

export type MutationProductVariantRemoveGalleryAssetArgs = {
    assetId: Scalars['String']['input'];
    id: Scalars['String']['input'];
};

export type MutationProductVariantReorderGalleryArgs = {
    assetIds: Array<Scalars['String']['input']>;
    id: Scalars['String']['input'];
};

export type MutationSocialMediaPlatformSettingsCreateArgs = {
    input: CreateSocialMediaPlatformSettingsInput;
};

export type MutationSocialMediaPlatformSettingsUpdateArgs = {
    input: UpdateSocialMediaPlatformSettingsInput;
};

export type MutationSocialResponseApproveArgs = {
    id: Scalars['String']['input'];
};

export type MutationSocialResponseRejectArgs = {
    id: Scalars['String']['input'];
};

export type MutationSocialResponseUpdateArgs = {
    input: UpdateSocialResponseInput;
};

export type MutationStackAffiliateProgramEnrollmentAddCodePrivilegedArgs = {
    input: StackAffiliateProgramCodeCreateInput;
};

export type MutationStackAffiliateProgramEnrollmentDeleteCodePrivilegedArgs = {
    code: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type MutationStackAffiliateProgramEnrollmentUpdateArgs = {
    notificationSettings: StackAffiliateProgramNotificationSettingsInput;
};

export type MutationStackSubscriptionCancelArgs = {
    input: StackSubscriptionCancelInput;
};

export type MutationStackSubscriptionCancelPrivilegedArgs = {
    input: StackSubscriptionCancelInput;
};

export type MutationStackSubscriptionScheduleArgs = {
    input: StackSubscriptionScheduleInput;
};

export type MutationStackSubscriptionSchedulePrivilegedArgs = {
    input: StackSubscriptionScheduleInput;
};

export type MutationStackSubscriptionSendAnotherBoxArgs = {
    identifier: Scalars['String']['input'];
};

export type MutationStackSubscriptionSwitchProductArgs = {
    input: StackSubscriptionSwitchProductInput;
};

export type MutationStackSubscriptionSwitchProductPrivilegedArgs = {
    input: StackSubscriptionSwitchProductInput;
};

export type MutationStackSubscriptionTogglePauseArgs = {
    input: StackSubscriptionTogglePauseInput;
};

export type MutationStackSubscriptionTogglePausePrivilegedArgs = {
    input: StackSubscriptionTogglePauseInput;
};

export type MutationStackSubscriptionUpdateBillingInfoArgs = {
    input: StackSubscriptionUpdateBillingInfoInput;
};

export type MutationStackSubscriptionUpdateShippingInfoArgs = {
    input: StackSubscriptionUpdateShippingInfoInput;
};

export type MutationStackSubscriptionUpdateShippingInfoPrivilegedArgs = {
    input: StackSubscriptionUpdateShippingInfoInput;
};

export type MutationStackSubscriptionUpdateTitleArgs = {
    identifier: Scalars['String']['input'];
    title: Scalars['String']['input'];
};

export type MutationSubmitFormArgs = {
    data: Scalars['JSON']['input'];
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    identifier: Scalars['String']['input'];
    userIdentifier?: InputMaybe<Scalars['String']['input']>;
};

export type MutationSupportTicketAssignArgs = {
    ticketId: Scalars['String']['input'];
    username?: InputMaybe<Scalars['String']['input']>;
};

export type MutationSupportTicketCommentCreateArgs = {
    input: SupportTicketCommentCreateInput;
};

export type MutationSupportTicketCommentCreatePrivilegedArgs = {
    input: SupportTicketCommentCreateInput;
};

export type MutationSupportTicketCreateArgs = {
    input: SupportTicketCreateInput;
};

export type MutationSupportTicketCreatePrivilegedArgs = {
    input: SupportTicketCreateInput;
};

export type MutationSupportTicketUpdatePrivilegedArgs = {
    input: SupportTicketUpdateInput;
};

export type MutationSupportTicketUpdateStatusPrivilegedArgs = {
    id: Scalars['String']['input'];
    status: SupportTicketStatus;
};

export type MutationSystemLogCreateArgs = {
    input: SystemLogClientInput;
};

export type MutationUpsTrackingAlertSubscribeByTrackingNumberArgs = {
    orderId: Scalars['String']['input'];
    serviceType: DeliveryServiceType;
    trackingNumber: Scalars['String']['input'];
};

export type MutationWarehouseCreateArgs = {
    input: WarehouseCreateInput;
};

export type MutationWarehouseDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationWarehouseInventoryCreateArgs = {
    input: WarehouseInventoryCreateInput;
};

export type MutationWarehouseInventoryDeleteArgs = {
    id: Scalars['String']['input'];
};

export type MutationWarehouseInventoryUpdateArgs = {
    input: WarehouseInventoryUpdateInput;
};

export type MutationWarehouseUpdateArgs = {
    input: WarehouseUpdateInput;
};

export type NotificationBinding = {
    __typename?: 'NotificationBinding';
    accountId: Scalars['String']['output'];
    bindingId: Scalars['String']['output'];
    bindingType: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    destination?: Maybe<NotificationDestination>;
    destinationId?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    name?: Maybe<Scalars['String']['output']>;
    systemDestinationType?: Maybe<SystemNotificationDestination>;
};

export type NotificationBindingCreateInput = {
    bindingId: Scalars['String']['input'];
    bindingType: Scalars['String']['input'];
    destinationId?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    systemDestinationType?: InputMaybe<SystemNotificationDestination>;
};

export type NotificationBindingInput = {
    id: Scalars['String']['input'];
};

export type NotificationBindingListInput = {
    bindingId?: InputMaybe<Scalars['String']['input']>;
    bindingType?: InputMaybe<Scalars['String']['input']>;
};

export type NotificationDestination = {
    __typename?: 'NotificationDestination';
    accountId: Scalars['String']['output'];
    bindings?: Maybe<Array<NotificationBinding>>;
    channelType: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    isEnabled: Scalars['Boolean']['output'];
    name: Scalars['String']['output'];
    settings?: Maybe<Scalars['JSON']['output']>;
    systemDestinationType?: Maybe<SystemNotificationDestination>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type NotificationDestinationDeleteInput = {
    id: Scalars['String']['input'];
};

export type NotificationDestinationEmailCreateInput = {
    emailAddress: Scalars['String']['input'];
    isEnabled: Scalars['Boolean']['input'];
    name: Scalars['String']['input'];
};

export type NotificationDestinationEmailUpdateInput = {
    id: Scalars['String']['input'];
    isEnabled?: InputMaybe<Scalars['Boolean']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
};

export type NotificationDestinationEmailVerificationCompleteInput = {
    code: Scalars['String']['input'];
    destinationId: Scalars['String']['input'];
};

export type NotificationDestinationEmailVerificationSendInput = {
    emailAddress: Scalars['String']['input'];
};

export type NotificationDestinationInput = {
    id: Scalars['String']['input'];
};

export type NotificationDestinationListInput = {
    channelType?: InputMaybe<Scalars['String']['input']>;
    isEnabled?: InputMaybe<Scalars['Boolean']['input']>;
};

export type OperationResult = {
    __typename?: 'OperationResult';
    success: Scalars['Boolean']['output'];
};

/** The order direction of a query */
export enum OrderByDirection {
    Ascending = 'Ascending',
    Descending = 'Descending',
}

export type OrderByInput = {
    direction?: InputMaybe<OrderByDirection>;
    key: Scalars['String']['input'];
};

export type OrderLineItemInput = {
    indexId: Scalars['Int']['input'];
    productVariantId: Scalars['String']['input'];
    quantity: Scalars['Int']['input'];
};

export type PagedAccessRoleAssignments = {
    __typename?: 'PagedAccessRoleAssignments';
    items: Array<AccessRoleAssignment>;
    pagination: Pagination;
};

export type PagedAccounts = {
    __typename?: 'PagedAccounts';
    items: Array<Account>;
    pagination: Pagination;
};

export type PagedChatAttachments = {
    __typename?: 'PagedChatAttachments';
    items: Array<ChatAttachment>;
    pagination: Pagination;
};

export type PagedChatConversationModelRequestLogs = {
    __typename?: 'PagedChatConversationModelRequestLogs';
    items: Array<GqlChatConversationModelRequestLog>;
    pagination: Pagination;
};

export type PagedChatConversations = {
    __typename?: 'PagedChatConversations';
    items: Array<ChatConversation>;
    pagination: Pagination;
};

export type PagedChatMessages = {
    __typename?: 'PagedChatMessages';
    items: Array<ChatMessage>;
    pagination: Pagination;
};

export type PagedDatabasesResult = {
    __typename?: 'PagedDatabasesResult';
    items: Array<DatabaseMetadata>;
    pagination: Pagination;
};

export type PagedEnergyRecords = {
    __typename?: 'PagedEnergyRecords';
    items: Array<EnergyRecord>;
    pagination: Pagination;
};

export type PagedPostComments = {
    __typename?: 'PagedPostComments';
    items: Array<PostComment>;
    pagination: Pagination;
};

export type PagedPostReactionProfile = {
    __typename?: 'PagedPostReactionProfile';
    items: Array<PostReactionProfile>;
    pagination: Pagination;
};

export type PagedPostReports = {
    __typename?: 'PagedPostReports';
    items: Array<PostReport>;
    pagination: Pagination;
};

export type PagedPostRevisions = {
    __typename?: 'PagedPostRevisions';
    items: Array<PostRevision>;
    pagination: Pagination;
};

export type PagedPosts = {
    __typename?: 'PagedPosts';
    items: Array<Post>;
    pagination: Pagination;
};

export type PagedProductReview = {
    __typename?: 'PagedProductReview';
    items: Array<ProductReview>;
    pagination: Pagination;
};

export type PagedSocialResponses = {
    __typename?: 'PagedSocialResponses';
    items: Array<SocialResponse>;
    pagination: Pagination;
};

export type PagedStackAffiliateCredits = {
    __typename?: 'PagedStackAffiliateCredits';
    items: Array<StackAffiliateProgramCredit>;
    pagination: Pagination;
};

export type PagedStackAffiliateEnrollments = {
    __typename?: 'PagedStackAffiliateEnrollments';
    items: Array<StackAffiliateProgramEnrollment>;
    pagination: Pagination;
};

export type PagedStackAffiliateProgramCodes = {
    __typename?: 'PagedStackAffiliateProgramCodes';
    items: Array<StackAffiliateProgramCode>;
    pagination: Pagination;
};

export type PagedStackSubscriptionOrders = {
    __typename?: 'PagedStackSubscriptionOrders';
    items: Array<CommerceOrder>;
    pagination: Pagination;
};

export type PagedStackSubscriptions = {
    __typename?: 'PagedStackSubscriptions';
    items: Array<StackSubscription>;
    pagination: Pagination;
};

export type Pagination = {
    __typename?: 'Pagination';
    itemIndex: Scalars['Int']['output'];
    itemIndexForNextPage?: Maybe<Scalars['Int']['output']>;
    itemIndexForPreviousPage?: Maybe<Scalars['Int']['output']>;
    itemsPerPage: Scalars['Int']['output'];
    itemsTotal: Scalars['Int']['output'];
    page: Scalars['Int']['output'];
    pagesTotal: Scalars['Int']['output'];
};

export type PaginationFormResult = {
    __typename?: 'PaginationFormResult';
    items: Array<Form>;
    pagination: Pagination;
};

export type PaginationFulfillmentOrderResult = {
    __typename?: 'PaginationFulfillmentOrderResult';
    items: Array<FulfillmentOrder>;
    pagination: Pagination;
};

export type PaginationInput = {
    filters?: InputMaybe<Array<ColumnFilterInput>>;
    itemIndex?: InputMaybe<Scalars['Int']['input']>;
    itemsPerPage: Scalars['Int']['input'];
    orderBy?: InputMaybe<Array<OrderByInput>>;
};

export type PaginationOrderResult = {
    __typename?: 'PaginationOrderResult';
    items: Array<CommerceOrder>;
    pagination: Pagination;
};

export type PaginationRefundResult = {
    __typename?: 'PaginationRefundResult';
    items: Array<Refund>;
    pagination: Pagination;
};

export type PaginationSupportTicketResult = {
    __typename?: 'PaginationSupportTicketResult';
    items: Array<SupportTicket>;
    pagination: Pagination;
};

export type PaginationSystemLogResult = {
    __typename?: 'PaginationSystemLogResult';
    items: Array<SystemLog>;
    pagination: Pagination;
};

export type Payment = {
    __typename?: 'Payment';
    amount: Scalars['MonetaryDecimal']['output'];
    authorizedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    cancelledAt?: Maybe<Scalars['DateTimeISO']['output']>;
    capturedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    confirmedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    currencyCode: Scalars['String']['output'];
    externalReferenceId?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    paymentMethod?: Maybe<PaymentMethod>;
    paymentProcessorType: PaymentProcessorType;
    status: PaymentStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type PaymentMethod = {
    __typename?: 'PaymentMethod';
    billingAddress?: Maybe<StreetAddressObject>;
    cardType?: Maybe<CreditCardType>;
    expirationMonth?: Maybe<Scalars['Int']['output']>;
    expirationYear?: Maybe<Scalars['Int']['output']>;
    externalResourceId?: Maybe<Scalars['String']['output']>;
    last4?: Maybe<Scalars['String']['output']>;
    paymentProcessorType: PaymentProcessorType;
    type: Scalars['String']['output'];
};

export enum PaymentProcessorType {
    AppleInAppPurchase = 'AppleInAppPurchase',
    Stripe = 'Stripe',
    StripeEmbedded = 'StripeEmbedded',
    Test = 'Test',
    WithFlex = 'WithFlex',
}

/** The status of the payment */
export enum PaymentStatus {
    Authorized = 'Authorized',
    Cancelled = 'Cancelled',
    Captured = 'Captured',
    Confirmed = 'Confirmed',
    FailToAuthorize = 'FailToAuthorize',
    Pending = 'Pending',
}

export type Post = {
    __typename?: 'Post';
    content?: Maybe<Scalars['String']['output']>;
    contentType: RichContentFormat;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfile?: Maybe<PublicProfile>;
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    downvoteCount: Scalars['Int']['output'];
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    note?: Maybe<Scalars['String']['output']>;
    publishedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    reactions?: Maybe<Array<GqlPostReaction>>;
    reportStatus?: Maybe<PostReportStatus>;
    reportedCount: Scalars['Int']['output'];
    revisionsPaged: PagedPostRevisions;
    settings?: Maybe<Scalars['JSON']['output']>;
    slug: Scalars['String']['output'];
    status: PostStatus;
    title: Scalars['String']['output'];
    topics?: Maybe<Array<PostTopic>>;
    type: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
    upvoteCount: Scalars['Int']['output'];
    voteType?: Maybe<PostVoteType>;
};

export type PostRevisionsPagedArgs = {
    pagination: PaginationInput;
};

export type PostComment = {
    __typename?: 'PostComment';
    content: Scalars['String']['output'];
    contentType: RichContentFormat;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    deleted: Scalars['Boolean']['output'];
    downvoteCount: Scalars['Int']['output'];
    id: Scalars['String']['output'];
    replyToCommentId?: Maybe<Scalars['String']['output']>;
    reportStatus?: Maybe<PostReportStatus>;
    reportedCount: Scalars['Int']['output'];
    threadId?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
    upvoteCount: Scalars['Int']['output'];
};

export type PostCommentCreateInput = {
    content: Scalars['String']['input'];
    contentType?: InputMaybe<RichContentFormat>;
    postId: Scalars['String']['input'];
    replyToCommentId?: InputMaybe<Scalars['String']['input']>;
};

export type PostCreateInput = {
    allowComment?: InputMaybe<Scalars['Boolean']['input']>;
    allowDownvote?: InputMaybe<Scalars['Boolean']['input']>;
    allowReaction?: InputMaybe<Scalars['Boolean']['input']>;
    allowVote?: InputMaybe<Scalars['Boolean']['input']>;
    content?: InputMaybe<Scalars['String']['input']>;
    contentType?: InputMaybe<RichContentFormat>;
    description?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    slug: Scalars['String']['input'];
    status?: InputMaybe<PostStatus>;
    title: Scalars['String']['input'];
    topicIds?: InputMaybe<Array<Scalars['String']['input']>>;
    type: Scalars['String']['input'];
};

export type PostReactionProfile = {
    __typename?: 'PostReactionProfile';
    displayName?: Maybe<Scalars['String']['output']>;
    profileId: Scalars['String']['output'];
    username: Scalars['String']['output'];
};

export type PostReport = {
    __typename?: 'PostReport';
    commentId?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    id: Scalars['String']['output'];
    note?: Maybe<Scalars['String']['output']>;
    postId?: Maybe<Scalars['String']['output']>;
    reason: Scalars['String']['output'];
};

export type PostReportInput = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    note?: InputMaybe<Scalars['String']['input']>;
    postId?: InputMaybe<Scalars['String']['input']>;
    reason: Scalars['String']['input'];
};

export enum PostReportStatus {
    Approved = 'Approved',
    HoldForReview = 'HoldForReview',
    Rejected = 'Rejected',
}

export type PostRevision = {
    __typename?: 'PostRevision';
    content?: Maybe<Scalars['String']['output']>;
    contentType?: Maybe<RichContentFormat>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    note?: Maybe<Scalars['String']['output']>;
    postId: Scalars['String']['output'];
    slug?: Maybe<Scalars['String']['output']>;
    status?: Maybe<PostStatus>;
    title?: Maybe<Scalars['String']['output']>;
    topicId?: Maybe<Scalars['String']['output']>;
    type?: Maybe<Scalars['String']['output']>;
};

export enum PostStatus {
    Deleted = 'Deleted',
    Draft = 'Draft',
    Published = 'Published',
}

export type PostTopic = {
    __typename?: 'PostTopic';
    createdAt: Scalars['DateTimeISO']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    nextSiblingId?: Maybe<Scalars['String']['output']>;
    parentId?: Maybe<Scalars['String']['output']>;
    postCount: Scalars['Float']['output'];
    previousSiblingId?: Maybe<Scalars['String']['output']>;
    slug: Scalars['String']['output'];
    title: Scalars['String']['output'];
    type: Scalars['String']['output'];
};

export type PostTopicCreateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    parentId?: InputMaybe<Scalars['String']['input']>;
    position?: InputMaybe<Scalars['Float']['input']>;
    slug: Scalars['String']['input'];
    title: Scalars['String']['input'];
    type: Scalars['String']['input'];
};

export type PostTopicQueryResult = {
    __typename?: 'PostTopicQueryResult';
    pagedPosts: PagedPosts;
    subTopics?: Maybe<Array<PostTopic>>;
    topic: PostTopic;
};

export type PostTopicUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
    slug?: InputMaybe<Scalars['String']['input']>;
    title?: InputMaybe<Scalars['String']['input']>;
};

export type PostTopicUpdatePositionInput = {
    moveToRoot?: InputMaybe<Scalars['Boolean']['input']>;
    parentId?: InputMaybe<Scalars['String']['input']>;
    position?: InputMaybe<Scalars['Float']['input']>;
};

export type PostUpdateInput = {
    allowComment?: InputMaybe<Scalars['Boolean']['input']>;
    allowDownvote?: InputMaybe<Scalars['Boolean']['input']>;
    allowReaction?: InputMaybe<Scalars['Boolean']['input']>;
    allowVote?: InputMaybe<Scalars['Boolean']['input']>;
    content?: InputMaybe<Scalars['String']['input']>;
    contentType?: InputMaybe<RichContentFormat>;
    description?: InputMaybe<Scalars['String']['input']>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    publishedAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
    slug?: InputMaybe<Scalars['String']['input']>;
    title?: InputMaybe<Scalars['String']['input']>;
    type?: InputMaybe<Scalars['String']['input']>;
};

export enum PostVoteType {
    Downvote = 'Downvote',
    Upvote = 'Upvote',
}

export type PrincipleReviewHistory = {
    __typename?: 'PrincipleReviewHistory';
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    principle?: Maybe<Post>;
    principleNumber: Scalars['Int']['output'];
};

export type Product = {
    __typename?: 'Product';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    defaultVariantId?: Maybe<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    name: Scalars['String']['output'];
    status: ProductStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
    variants?: Maybe<Array<ProductVariant>>;
    vendor?: Maybe<Vendor>;
    vendorId?: Maybe<Scalars['String']['output']>;
};

export type ProductReview = {
    __typename?: 'ProductReview';
    activities?: Maybe<Array<ProductReviewActivityLog>>;
    attachments?: Maybe<Array<ProductReviewAttachment>>;
    content: Scalars['String']['output'];
    contentType: RichContentFormat;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    instagramUsername?: Maybe<Scalars['String']['output']>;
    location?: Maybe<Scalars['String']['output']>;
    productId: Scalars['String']['output'];
    profileImageUseAllowed: Scalars['Boolean']['output'];
    rate: Scalars['Float']['output'];
    reviewerEmailAddress: Scalars['String']['output'];
    reviewerName: Scalars['String']['output'];
    reviewerProfileId?: Maybe<Scalars['String']['output']>;
    title: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    visibility: ProductReviewVisibility;
};

export type ProductReviewActivityLog = {
    __typename?: 'ProductReviewActivityLog';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId?: Maybe<Scalars['String']['output']>;
    createdByProfileId?: Maybe<Scalars['String']['output']>;
    note?: Maybe<Scalars['String']['output']>;
};

export type ProductReviewAttachment = {
    __typename?: 'ProductReviewAttachment';
    storedObjectId: Scalars['String']['output'];
    type: MediaObjectType;
    url: Scalars['String']['output'];
};

/** Visibility of a product review */
export enum ProductReviewVisibility {
    Approved = 'Approved',
    ToBeDetermined = 'ToBeDetermined',
    Unlisted = 'Unlisted',
}

export enum ProductStatus {
    Active = 'Active',
    Archived = 'Archived',
    Draft = 'Draft',
}

export type ProductVariant = {
    __typename?: 'ProductVariant';
    attributes?: Maybe<Array<ProductVariantAttributeObject>>;
    barcode?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    galleryUrls?: Maybe<Array<ProductVariantGalleryUrl>>;
    gtin?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    inventoryPolicy: ProductVariantInventoryPolicy;
    isVirtual: Scalars['Boolean']['output'];
    name: Scalars['String']['output'];
    position?: Maybe<Scalars['Float']['output']>;
    price: ProductVariantPriceObject;
    sku?: Maybe<Scalars['String']['output']>;
    status: ProductVariantStatus;
    taxCode?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type ProductVariantAttributeInput = {
    displayName: Scalars['String']['input'];
    key: ProductVariantAttributeKey;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    value: Scalars['String']['input'];
};

export enum ProductVariantAttributeKey {
    AppStore = 'AppStore',
    Color = 'Color',
    Credits = 'Credits',
    Size = 'Size',
    SubscriptionPlan = 'SubscriptionPlan',
}

export type ProductVariantAttributeObject = {
    __typename?: 'ProductVariantAttributeObject';
    createdAt: Scalars['DateTimeISO']['output'];
    displayName: Scalars['String']['output'];
    id: Scalars['String']['output'];
    key: ProductVariantAttributeKey;
    metadata?: Maybe<Scalars['JSON']['output']>;
    value: Scalars['String']['output'];
};

export type ProductVariantGalleryUrl = {
    __typename?: 'ProductVariantGalleryURL';
    variants: Array<GqlMediaObject>;
};

/** Whether customers are allowed to place an order for the product variant when it's out of stock. */
export enum ProductVariantInventoryPolicy {
    AllowBackorder = 'AllowBackorder',
    AllowWaitlist = 'AllowWaitlist',
    Deny = 'Deny',
}

export type ProductVariantPriceInput = {
    amount: Scalars['MonetaryDecimal']['input'];
    currencyCode: Scalars['String']['input'];
};

export type ProductVariantPriceObject = {
    __typename?: 'ProductVariantPriceObject';
    amount: Scalars['MonetaryDecimal']['output'];
    currencyCode: Scalars['String']['output'];
};

/** The status of the product variant. */
export enum ProductVariantStatus {
    Active = 'Active',
    Archived = 'Archived',
    Draft = 'Draft',
}

export type ProductsPaginationResult = {
    __typename?: 'ProductsPaginationResult';
    items: Array<Product>;
    pagination: Pagination;
};

export type Profile = {
    __typename?: 'Profile';
    birthday?: Maybe<Scalars['DateTimeISO']['output']>;
    countryCode?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    displayName?: Maybe<Scalars['String']['output']>;
    entitlements?: Maybe<Array<ProfileEntitlement>>;
    familyName?: Maybe<Scalars['String']['output']>;
    gender?: Maybe<Scalars['String']['output']>;
    givenName?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    /** Profile asset URL */
    images?: Maybe<Array<GqlMediaObject>>;
    locale?: Maybe<Scalars['String']['output']>;
    middleName?: Maybe<Scalars['String']['output']>;
    preferredName?: Maybe<Scalars['String']['output']>;
    socialMediaProfiles?: Maybe<Array<SocialMediaProfile>>;
    timezone?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    username: Scalars['String']['output'];
};

export type ProfileEntitlement = {
    __typename?: 'ProfileEntitlement';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    entitlement: Entitlement;
    entitlementId: Scalars['String']['output'];
    expiresAt?: Maybe<Scalars['DateTimeISO']['output']>;
    id: Scalars['String']['output'];
    profile: Profile;
    profileId: Scalars['String']['output'];
    status: ProfileEntitlementStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type ProfileEntitlementCreateInput = {
    entitlementId: Scalars['String']['input'];
    expiresAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
    profileId: Scalars['String']['input'];
};

export type ProfileEntitlementInput = {
    id: Scalars['String']['input'];
};

export type ProfileEntitlementListInput = {
    entitlementId?: InputMaybe<Scalars['String']['input']>;
    profileId?: InputMaybe<Scalars['String']['input']>;
};

/** The status of a ProfileEntitlement feature key for an account/profile */
export enum ProfileEntitlementStatus {
    Active = 'Active',
    Expired = 'Expired',
    Revoked = 'Revoked',
}

export type PublicCommerceOrder = {
    __typename?: 'PublicCommerceOrder';
    appliedDiscounts?: Maybe<Array<CommerceOrderDiscount>>;
    createdAt: Scalars['DateTimeISO']['output'];
    fulfillmentStatus: CommerceOrderFulfillmentStatus;
    identifier: Scalars['String']['output'];
    lineItems?: Maybe<Array<PublicCommerceOrderLineItem>>;
    paymentStatus?: Maybe<PaymentStatus>;
    priceInfo: CommerceOrderPrice;
    shipments?: Maybe<Array<PublicShipment>>;
    source: Scalars['String']['output'];
    status: CommerceOrderStatus;
};

export type PublicCommerceOrderLineItem = {
    __typename?: 'PublicCommerceOrderLineItem';
    id: Scalars['String']['output'];
    indexId: Scalars['Int']['output'];
    productVariantId: Scalars['String']['output'];
    quantity: Scalars['Int']['output'];
    status: CommerceOrderLineItemStatus;
};

export type PublicProfile = {
    __typename?: 'PublicProfile';
    createdAt?: Maybe<Scalars['DateTimeISO']['output']>;
    displayName?: Maybe<Scalars['String']['output']>;
    images?: Maybe<Array<GqlMediaObject>>;
    username: Scalars['String']['output'];
};

export type PublicShipment = {
    __typename?: 'PublicShipment';
    cancelledAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    deliveredAt?: Maybe<Scalars['DateTimeISO']['output']>;
    deliveryStatus: DeliveryStatus;
    label?: Maybe<ShippingLabel>;
    orderIndexId: Scalars['Int']['output'];
    packageInfo: ShippingPackageInfo;
    shippedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    status: ShipmentStatus;
};

export type Query = {
    __typename?: 'Query';
    account: Account;
    /** Get all access roles assigned to an account. */
    accountAccessRoleAssignmentsPrivileged: PagedAccessRoleAssignments;
    /** Get a single access role by ID or type. */
    accountAccessRolePrivileged?: Maybe<AccessRole>;
    /** Get all access roles. */
    accountAccessRolesPrivileged: Array<AccessRole>;
    accountAuthentication?: Maybe<AuthenticationSession>;
    accountAuthenticationEmailVerification?: Maybe<AuthenticationEmailVerification>;
    accountEmailAddresses: AccountEmailAddressesResult;
    accountEmailVerification: EmailVerification;
    /** Get a single entitlement by ID or featureKey. */
    accountEntitlementPrivileged?: Maybe<Entitlement>;
    /** Get all entitlements. */
    accountEntitlementsPrivileged: Array<Entitlement>;
    accountPrivileged?: Maybe<Account>;
    /** Get a single profile entitlement by ID. */
    accountProfileEntitlementPrivileged?: Maybe<ProfileEntitlement>;
    /** Get all profile entitlements. */
    accountProfileEntitlementsPrivileged: Array<ProfileEntitlement>;
    accountProfilePublic?: Maybe<PublicProfile>;
    accountProfileUsernameValidate: UniqueFieldValidationResult;
    accountSessions: Array<AccountSession>;
    accountsPrivileged: PagedAccounts;
    analyticsCommerceOverview: Scalars['JSON']['output'];
    analyticsEngagementOverview: Scalars['JSON']['output'];
    analyticsSubscriptionOverview: Scalars['JSON']['output'];
    analyticsTopTierOverview: Scalars['JSON']['output'];
    analyticsTrackUser: Scalars['JSON']['output'];
    appleStoreTransactionWithOrderInfo?: Maybe<AppleStoreTransactionOrderMapping>;
    assetManagementGet: GqlManagedAsset;
    assetManagementList: GqlPagedManagedAssets;
    campaignEmailEntries?: Maybe<GqlCampaignEmailEntryResult>;
    campaignLastSentEmail?: Maybe<GqlCampaignLastSentEmail>;
    campaignStatusPrivileged?: Maybe<GqlCampaignStatus>;
    campaignStatusesPaginatedPrivileged: GqlCampaignStatusResult;
    campaignStatusesPrivileged: Array<GqlCampaignStatus>;
    chatBranchMessages: PagedChatMessages;
    chatCompanion: ChatCompanion;
    chatCompanionModel?: Maybe<ChatCompanionModel>;
    chatCompanionModels: Array<ChatCompanionModel>;
    chatCompanions: ChatCompanionsQueryResult;
    chatConversation: ChatConversation;
    chatConversationAttachments: PagedChatAttachments;
    chatConversationLabels: Array<ChatConversationUserLabel>;
    chatConversationTitleAutoGen: Scalars['String']['output'];
    chatConversationUserInstructions: ChatUserInstructionsPagination;
    chatConversations: PagedChatConversations;
    chatConversationsForLabel: ConversationsForLabelPagination;
    chatMessageEnergyEstimate: Scalars['BigInt']['output'];
    chatMessageTokenEstimate: ChatMessageTokenEstimateResult;
    chatMessages: PagedChatMessages;
    chatModelRequestLogsPrivileged: PagedChatConversationModelRequestLogs;
    chatProfileInstructions: Array<ChatInstructions>;
    chatProfileSettings: ChatProfileSettings;
    chatSystemInstructions: Array<ChatInstructions>;
    chatUserInstructionConversations: PagedChatConversations;
    chatUserInstructions: ChatUserInstructionsPagination;
    commerceCheckoutSession: CommerceCheckoutSession;
    commerceCheckoutSessionLatest: CommerceCheckoutSession;
    commerceOrder: CommerceOrderResult;
    commerceOrderPrivileged: CommerceOrder;
    commerceOrders: PaginationOrderResult;
    commerceOrdersByCheckoutSession: Array<CommerceOrderResult>;
    commerceOrdersPrivileged: PaginationOrderResult;
    commerceOrdersReadyToFulfill: PaginationFulfillmentOrderResult;
    commerceProduct: Product;
    commerceProductPrivileged: Product;
    commerceProducts: ProductsPaginationResult;
    commerceProductsPrivileged: ProductsPaginationResult;
    commerceRefundRequestsPrivileged: PaginationRefundResult;
    commerceVendor: Vendor;
    commerceVendors: VendorsResult;
    contactLists: ContactListResult;
    contactListsPrivileged: ContactListResult;
    dataInteractionDatabaseTable: DatabaseTableMetadata;
    dataInteractionDatabaseTableMetrics: DataInteractionDatabaseMetrics;
    dataInteractionDatabaseTableRow: DatabaseTableRowData;
    dataInteractionDatabaseTableRows: DatabaseTableMetadataWithRows;
    dataInteractionDatabaseTables: DatabaseTablesResult;
    dataInteractionDatabases: PagedDatabasesResult;
    deviceId: OperationResult;
    durableWorkerDatabaseSizePrivileged: GqlDurableWorkerDatabaseSizeResult;
    durableWorkerMigrationsPrivileged: GqlDurableWorkerMigrationsResult;
    durableWorkerNamespacesPrivileged: Array<Scalars['String']['output']>;
    durableWorkerSchemaPrivileged: GqlDurableWorkerSchemaResult;
    durableWorkerStatusPrivileged: GqlDurableWorkerStatusResult;
    durableWorkerTaskHistoryPrivileged: GqlDurableWorkerTaskHistoryResult;
    energy: EnergyProfile;
    energyRechargeProducts: Array<Product>;
    energyRecords: PagedEnergyRecords;
    energySubscriptionProducts: Array<Product>;
    engagementEvents: Array<EngagementEvent>;
    engagementOverview: EngagementOverview;
    feedbackListPrivileged: FeedbackPaginationResult;
    flexArchivePrice: OperationResult;
    flexArchiveProdct: OperationResult;
    flexCreatePrice: OperationResult;
    flexListPrices: OperationResult;
    flexListProducts: OperationResult;
    flexUpdatePrice: OperationResult;
    flexUpdateProdct: OperationResult;
    form: Form;
    formPrivileged: Form;
    formsPrivileged: PaginationFormResult;
    notificationBinding?: Maybe<NotificationBinding>;
    notificationBindings: Array<NotificationBinding>;
    notificationDestination?: Maybe<NotificationDestination>;
    notificationDestinations: Array<NotificationDestination>;
    post: Post;
    postCommentCreatedByProfile?: Maybe<PublicProfile>;
    postCommentReactions?: Maybe<Array<GqlPostReaction>>;
    postCommentVoteType?: Maybe<PostVoteType>;
    postComments: PagedPostComments;
    postPrivileged: Post;
    postReactionProfiles: PagedPostReactionProfile;
    postReports: PagedPostReports;
    postTopic: PostTopicQueryResult;
    postTopicById: PostTopic;
    postTopics: Array<PostTopic>;
    posts: PagedPosts;
    postsByTopic: PagedPosts;
    postsMine: PagedPosts;
    postsPrivileged: PagedPosts;
    principle: Post;
    principleLastReviewed: Post;
    principleMagicDice: Post;
    principleReviews: ReviewHistoryPaginationResult;
    queryOrderPrice: QueryCommerceOrderPriceResult;
    reviewPrivileged: ProductReview;
    reviewsPrivileged: PagedProductReview;
    siblingMessages: Array<ChatMessage>;
    socialMediaPlatformSettings: SocialMediaPlatformSettings;
    socialResponse: SocialResponse;
    socialResponses: PagedSocialResponses;
    stackAffiliateProgramCode: StackAffiliateProgramCodeAccessResult;
    stackAffiliateProgramCodeInvite: OperationResult;
    stackAffiliateProgramCodeRemove: OperationResult;
    stackAffiliateProgramCodeRemoveProfileImage: OperationResult;
    stackAffiliateProgramCreditReportsForDashboard: Array<StackAffiliateProgramDashboardDataPoint>;
    stackAffiliateProgramCredits: PagedStackAffiliateCredits;
    stackAffiliateProgramEnrollment: StackAffiliateProgramEnrollment;
    stackAffiliateProgramEnrollmentsCountPrivileged: Scalars['Int']['output'];
    stackAffiliateProgramEnrollmentsPrivileged: PagedStackAffiliateEnrollments;
    stackAffiliateProgramPartnerLinkCodesPrivileged: PagedStackAffiliateProgramCodes;
    stackSubscription: StackSubscription;
    stackSubscriptionByOrderIdentifier: Array<StackSubscription>;
    stackSubscriptionOrderHistory: PagedStackSubscriptionOrders;
    stackSubscriptionOrderHistoryPrivileged: PagedStackSubscriptionOrders;
    stackSubscriptionPrivileged: Array<StackSubscription>;
    stackSubscriptions: PagedStackSubscriptions;
    supportAllSupportProfiles: Array<PublicProfile>;
    supportTicket: SupportTicket;
    supportTickets: PaginationSupportTicketResult;
    supportTicketsPrivileged: PaginationSupportTicketResult;
    systemLogsPrivileged: PaginationSystemLogResult;
    trackingNumberUPSSubscriptionCount: Scalars['Int']['output'];
    triggerBusEvent: OperationResult;
    warehouse: Warehouse;
    warehouses: Array<Warehouse>;
};

export type QueryAccountAccessRoleAssignmentsPrivilegedArgs = {
    pagination: PaginationInput;
    statuses?: InputMaybe<Array<AccessRoleStatus>>;
};

export type QueryAccountAccessRolePrivilegedArgs = {
    input: AccessRoleInput;
};

export type QueryAccountAccessRolesPrivilegedArgs = {
    input?: InputMaybe<AccessRoleListInput>;
};

export type QueryAccountEntitlementPrivilegedArgs = {
    input: EntitlementInput;
};

export type QueryAccountEntitlementsPrivilegedArgs = {
    input?: InputMaybe<EntitlementListInput>;
};

export type QueryAccountPrivilegedArgs = {
    input: AccountInput;
};

export type QueryAccountProfileEntitlementPrivilegedArgs = {
    input: ProfileEntitlementInput;
};

export type QueryAccountProfileEntitlementsPrivilegedArgs = {
    input?: InputMaybe<ProfileEntitlementListInput>;
};

export type QueryAccountProfilePublicArgs = {
    username: Scalars['String']['input'];
};

export type QueryAccountProfileUsernameValidateArgs = {
    username: Scalars['String']['input'];
};

export type QueryAccountsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryAnalyticsCommerceOverviewArgs = {
    input: AnalyticsOverviewInput;
};

export type QueryAnalyticsEngagementOverviewArgs = {
    input: AnalyticsOverviewInput;
};

export type QueryAnalyticsSubscriptionOverviewArgs = {
    input: AnalyticsOverviewInput;
};

export type QueryAnalyticsTrackUserArgs = {
    emailAddress: Scalars['String']['input'];
};

export type QueryAppleStoreTransactionWithOrderInfoArgs = {
    originalTransactionId?: InputMaybe<Scalars['String']['input']>;
    transactionId: Scalars['String']['input'];
};

export type QueryAssetManagementGetArgs = {
    assetId: Scalars['String']['input'];
};

export type QueryAssetManagementListArgs = {
    pagination: PaginationInput;
};

export type QueryCampaignEmailEntriesArgs = {
    campaignIdentifier: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryCampaignLastSentEmailArgs = {
    campaignIdentifier: Scalars['String']['input'];
};

export type QueryCampaignStatusPrivilegedArgs = {
    campaignIdentifier: Scalars['String']['input'];
};

export type QueryCampaignStatusesPaginatedPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryChatBranchMessagesArgs = {
    chatConversationId: Scalars['String']['input'];
    pagination: PaginationInput;
    startMessageId: Scalars['String']['input'];
};

export type QueryChatCompanionArgs = {
    id: Scalars['String']['input'];
};

export type QueryChatCompanionModelArgs = {
    id: Scalars['String']['input'];
};

export type QueryChatConversationArgs = {
    id: Scalars['String']['input'];
};

export type QueryChatConversationAttachmentsArgs = {
    chatConversationId?: InputMaybe<Scalars['String']['input']>;
    pagination: PaginationInput;
};

export type QueryChatConversationTitleAutoGenArgs = {
    id: Scalars['String']['input'];
    modelId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryChatConversationUserInstructionsArgs = {
    conversationId: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryChatConversationsArgs = {
    labelIds?: InputMaybe<Array<Scalars['String']['input']>>;
    pagination: PaginationInput;
};

export type QueryChatConversationsForLabelArgs = {
    labelId: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryChatMessageEnergyEstimateArgs = {
    companionId?: InputMaybe<Scalars['String']['input']>;
    companionModelId: Scalars['String']['input'];
    messages: Array<Scalars['String']['input']>;
};

export type QueryChatMessageTokenEstimateArgs = {
    messages: Array<Scalars['String']['input']>;
};

export type QueryChatMessagesArgs = {
    chatConversationId: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryChatModelRequestLogsPrivilegedArgs = {
    emailAddress: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryChatUserInstructionConversationsArgs = {
    instructionId: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryChatUserInstructionsArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceCheckoutSessionArgs = {
    id: Scalars['String']['input'];
};

export type QueryCommerceOrderArgs = {
    identifier: Scalars['String']['input'];
};

export type QueryCommerceOrderPrivilegedArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
};

export type QueryCommerceOrdersArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceOrdersByCheckoutSessionArgs = {
    checkoutSessionId: Scalars['String']['input'];
};

export type QueryCommerceOrdersPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceOrdersReadyToFulfillArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceProductArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
};

export type QueryCommerceProductPrivilegedArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
};

export type QueryCommerceProductsArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceProductsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceRefundRequestsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryCommerceVendorArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
};

export type QueryCommerceVendorsArgs = {
    pagination: PaginationInput;
};

export type QueryContactListsArgs = {
    pagination: PaginationInput;
};

export type QueryContactListsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryDataInteractionDatabaseTableArgs = {
    databaseName: Scalars['String']['input'];
    tableName: Scalars['String']['input'];
};

export type QueryDataInteractionDatabaseTableMetricsArgs = {
    input: DataInteractionDatabaseTableMetricsQueryInput;
};

export type QueryDataInteractionDatabaseTableRowArgs = {
    databaseName: Scalars['String']['input'];
    id: Scalars['String']['input'];
    tableName: Scalars['String']['input'];
};

export type QueryDataInteractionDatabaseTableRowsArgs = {
    databaseName: Scalars['String']['input'];
    filters?: InputMaybe<ColumnFilterGroupInput>;
    pagination: PaginationInput;
    tableName: Scalars['String']['input'];
};

export type QueryDataInteractionDatabaseTablesArgs = {
    databaseName: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryDataInteractionDatabasesArgs = {
    pagination: PaginationInput;
};

export type QueryDurableWorkerDatabaseSizePrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type QueryDurableWorkerMigrationsPrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type QueryDurableWorkerSchemaPrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type QueryDurableWorkerStatusPrivilegedArgs = {
    input: GqlDurableWorkerInput;
};

export type QueryDurableWorkerTaskHistoryPrivilegedArgs = {
    input: GqlDurableWorkerTaskInput;
    pagination: PaginationInput;
};

export type QueryEnergyRechargeProductsArgs = {
    bundleId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryEnergyRecordsArgs = {
    pagination: PaginationInput;
};

export type QueryEnergySubscriptionProductsArgs = {
    bundleId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryEngagementOverviewArgs = {
    input?: InputMaybe<EngagementOverviewInput>;
};

export type QueryFeedbackListPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryFlexArchivePriceArgs = {
    priceId: Scalars['String']['input'];
};

export type QueryFlexArchiveProdctArgs = {
    productId: Scalars['String']['input'];
};

export type QueryFlexCreatePriceArgs = {
    description: Scalars['String']['input'];
    priceAmount: Scalars['Float']['input'];
    productId: Scalars['String']['input'];
};

export type QueryFlexUpdatePriceArgs = {
    priceId: Scalars['String']['input'];
};

export type QueryFlexUpdateProdctArgs = {
    productId: Scalars['String']['input'];
};

export type QueryFormArgs = {
    identifier: Scalars['String']['input'];
};

export type QueryFormPrivilegedArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
};

export type QueryFormsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryNotificationBindingArgs = {
    input: NotificationBindingInput;
};

export type QueryNotificationBindingsArgs = {
    input?: InputMaybe<NotificationBindingListInput>;
};

export type QueryNotificationDestinationArgs = {
    input: NotificationDestinationInput;
};

export type QueryNotificationDestinationsArgs = {
    input?: InputMaybe<NotificationDestinationListInput>;
};

export type QueryPostArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    slug?: InputMaybe<Scalars['String']['input']>;
};

export type QueryPostCommentCreatedByProfileArgs = {
    commentId: Scalars['String']['input'];
};

export type QueryPostCommentReactionsArgs = {
    commentId: Scalars['String']['input'];
};

export type QueryPostCommentVoteTypeArgs = {
    commentId: Scalars['String']['input'];
};

export type QueryPostCommentsArgs = {
    pagination: PaginationInput;
    postId: Scalars['String']['input'];
    threadId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryPostPrivilegedArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
};

export type QueryPostReactionProfilesArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    content: Scalars['String']['input'];
    pagination: PaginationInput;
    postId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryPostReportsArgs = {
    commentId?: InputMaybe<Scalars['String']['input']>;
    pagination: PaginationInput;
    postId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryPostTopicArgs = {
    pagination: PaginationInput;
    path?: InputMaybe<Scalars['String']['input']>;
    slug: Scalars['String']['input'];
    type: Scalars['String']['input'];
};

export type QueryPostTopicByIdArgs = {
    id: Scalars['String']['input'];
};

export type QueryPostTopicsArgs = {
    ids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type QueryPostsArgs = {
    pagination: PaginationInput;
};

export type QueryPostsByTopicArgs = {
    id: Scalars['String']['input'];
    pagination: PaginationInput;
};

export type QueryPostsMineArgs = {
    pagination: PaginationInput;
};

export type QueryPostsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryPrincipleArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    principleNumber?: InputMaybe<Scalars['Int']['input']>;
};

export type QueryPrincipleReviewsArgs = {
    id?: InputMaybe<Scalars['String']['input']>;
    pagination: PaginationInput;
};

export type QueryQueryOrderPriceArgs = {
    input: QueryCommerceOrderPriceInput;
};

export type QueryReviewPrivilegedArgs = {
    reviewIdentifier: Scalars['String']['input'];
};

export type QueryReviewsPrivilegedArgs = {
    pagination: PaginationInput;
    productNames?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type QuerySiblingMessagesArgs = {
    id: Scalars['String']['input'];
};

export type QuerySocialMediaPlatformSettingsArgs = {
    platform: SocialMediaPlatform;
};

export type QuerySocialResponseArgs = {
    id: Scalars['String']['input'];
};

export type QuerySocialResponsesArgs = {
    pagination: PaginationInput;
};

export type QueryStackAffiliateProgramCodeArgs = {
    code: Scalars['String']['input'];
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    isPartnerLink: Scalars['Boolean']['input'];
};

export type QueryStackAffiliateProgramCodeInviteArgs = {
    code: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
};

export type QueryStackAffiliateProgramCodeRemoveProfileImageArgs = {
    code: Scalars['String']['input'];
};

export type QueryStackAffiliateProgramCreditReportsForDashboardArgs = {
    input: StackAffiliateProgramDashboardDataPointsInput;
};

export type QueryStackAffiliateProgramCreditsArgs = {
    pagination: PaginationInput;
};

export type QueryStackAffiliateProgramEnrollmentsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryStackAffiliateProgramPartnerLinkCodesPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QueryStackSubscriptionArgs = {
    identifier: Scalars['String']['input'];
};

export type QueryStackSubscriptionByOrderIdentifierArgs = {
    identifier: Scalars['String']['input'];
};

export type QueryStackSubscriptionOrderHistoryArgs = {
    pagination: PaginationInput;
    subscriptionIdentifier: Scalars['String']['input'];
};

export type QueryStackSubscriptionOrderHistoryPrivilegedArgs = {
    pagination: PaginationInput;
    subscriptionIdentifier: Scalars['String']['input'];
};

export type QueryStackSubscriptionPrivilegedArgs = {
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    orderId?: InputMaybe<Scalars['String']['input']>;
};

export type QueryStackSubscriptionsArgs = {
    pagination: PaginationInput;
};

export type QuerySupportTicketArgs = {
    identifier: Scalars['String']['input'];
};

export type QuerySupportTicketsArgs = {
    pagination: PaginationInput;
};

export type QuerySupportTicketsPrivilegedArgs = {
    pagination: PaginationInput;
};

export type QuerySystemLogsPrivilegedArgs = {
    filters?: InputMaybe<SystemLogQueryFilters>;
    pagination: PaginationInput;
};

export type QueryTrackingNumberUpsSubscriptionCountArgs = {
    trackingNumber: Scalars['String']['input'];
};

export type QueryTriggerBusEventArgs = {
    input: TriggerBusEventInput;
};

export type QueryWarehouseArgs = {
    id: Scalars['String']['input'];
};

export type QueryCommerceOrderPriceInput = {
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    lineItems: Array<OrderLineItemInput>;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    shippingAddress?: InputMaybe<StreetAddressInput>;
};

export type QueryCommerceOrderPriceResult = {
    __typename?: 'QueryCommerceOrderPriceResult';
    appliedDiscounts: Array<CommerceOrderDiscount>;
    orderPrice: CommerceOrderPrice;
};

export type Refund = {
    __typename?: 'Refund';
    amount?: Maybe<Scalars['MonetaryDecimal']['output']>;
    commerceOrder?: Maybe<CommerceOrder>;
    commerceOrderId: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    items: Array<RefundItem>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    reason?: Maybe<Scalars['String']['output']>;
    status: RefundStatus;
    statusRecords?: Maybe<Array<StatusRecord>>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type RefundItem = {
    __typename?: 'RefundItem';
    lineItemId: Scalars['Float']['output'];
    quantity: Scalars['Float']['output'];
};

/** The status of a refund. */
export enum RefundStatus {
    Cancelled = 'Cancelled',
    Created = 'Created',
    Failed = 'Failed',
    Issued = 'Issued',
    Pending = 'Pending',
    Rejected = 'Rejected',
    RequiresAction = 'RequiresAction',
}

export type ReviewHistoryPaginationResult = {
    __typename?: 'ReviewHistoryPaginationResult';
    items: Array<PrincipleReviewHistory>;
    pagination: Pagination;
};

/** The format of the string rich-content */
export enum RichContentFormat {
    Html = 'Html',
    Markdown = 'Markdown',
    PlainText = 'PlainText',
}

export type ScheduleCampaignEmailTemplateInput = {
    templateName: Scalars['String']['input'];
};

export type ScheduleCampaignGenericEmailInput = {
    content: Scalars['String']['input'];
    contentFormat: EmailContentFormat;
    subject: Scalars['String']['input'];
    title: Scalars['String']['input'];
};

export type ScheduleCampaignResult = {
    __typename?: 'ScheduleCampaignResult';
    campaignIdentifier: Scalars['String']['output'];
    message?: Maybe<Scalars['String']['output']>;
    success: Scalars['Boolean']['output'];
    totalEmailsScheduled: Scalars['Float']['output'];
};

export type ScheduleEmailCampaignNowInput = {
    campaignIdentifier: Scalars['String']['input'];
    genericEmail?: InputMaybe<ScheduleCampaignGenericEmailInput>;
    numberToSendNow?: InputMaybe<Scalars['Int']['input']>;
    percentageToSendNow?: InputMaybe<Scalars['Int']['input']>;
};

export type Shipment = {
    __typename?: 'Shipment';
    cancelledAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId?: Maybe<Scalars['String']['output']>;
    createdByProfileId?: Maybe<Scalars['String']['output']>;
    deliveredAt?: Maybe<Scalars['DateTimeISO']['output']>;
    deliveryStatus: DeliveryStatus;
    id: Scalars['String']['output'];
    label?: Maybe<ShippingLabel>;
    orderIndexId: Scalars['Int']['output'];
    packageInfo: ShippingPackageInfo;
    shippedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    source: Scalars['String']['output'];
    status: ShipmentStatus;
    toAddress: StreetAddressObject;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

/** The status of the shipping */
export enum ShipmentStatus {
    Cancelled = 'Cancelled',
    Delivered = 'Delivered',
    LabelPrinted = 'LabelPrinted',
    LabelPurchased = 'LabelPurchased',
    Pending = 'Pending',
    Shipped = 'Shipped',
}

export type ShippingLabel = {
    __typename?: 'ShippingLabel';
    carrier: Scalars['String']['output'];
    serviceType: ShippingServiceType;
    trackingNumber: Scalars['String']['output'];
    trackingUrl?: Maybe<Scalars['String']['output']>;
};

export type ShippingPackageInfo = {
    __typename?: 'ShippingPackageInfo';
    items: Array<ShippingPackageItem>;
    packageIndexId: Scalars['Float']['output'];
};

export type ShippingPackageItem = {
    __typename?: 'ShippingPackageItem';
    indexId: Scalars['Float']['output'];
    quantity: Scalars['Float']['output'];
};

export enum ShippingServiceType {
    UpsGround = 'UPSGround',
    UspsStandard = 'USPSStandard',
}

/** The social platform */
export enum SocialMediaPlatform {
    Reddit = 'Reddit',
    XTwitter = 'XTwitter',
}

export type SocialMediaPlatformSettings = {
    __typename?: 'SocialMediaPlatformSettings';
    additionalSettings?: Maybe<Scalars['JSON']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    id: Scalars['String']['output'];
    lastPullAt?: Maybe<Scalars['DateTimeISO']['output']>;
    platform: SocialMediaPlatform;
    responseBotEnabled: Scalars['Boolean']['output'];
    responseModel?: Maybe<Scalars['String']['output']>;
    responseSystemPrompt: Scalars['String']['output'];
    responseTemperature?: Maybe<Scalars['Float']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type SocialMediaProfile = {
    __typename?: 'SocialMediaProfile';
    handlerUrl: Scalars['String']['output'];
    platform: Scalars['String']['output'];
    username?: Maybe<Scalars['String']['output']>;
};

export type SocialMediaProfileInput = {
    handlerUrl: Scalars['String']['input'];
    platform: Scalars['String']['input'];
    username?: InputMaybe<Scalars['String']['input']>;
};

export type SocialMention = {
    __typename?: 'SocialMention';
    context?: Maybe<Scalars['JSON']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    /** The post that mentioned us */
    mentionPost?: Maybe<SocialPost>;
    metadata?: Maybe<Scalars['JSON']['output']>;
    platform: SocialMediaPlatform;
    platformMentionPostId: Scalars['String']['output'];
    posts: Array<SocialPost>;
    status: SocialMentionStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
};

/** Status of a social mention */
export enum SocialMentionStatus {
    Failed = 'Failed',
    New = 'New',
    Processing = 'Processing',
    Responded = 'Responded',
    Skipped = 'Skipped',
}

export type SocialPost = {
    __typename?: 'SocialPost';
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    metadata?: Maybe<Scalars['JSON']['output']>;
    platform: SocialMediaPlatform;
    platformParentPostId?: Maybe<Scalars['String']['output']>;
    platformPostId: Scalars['String']['output'];
    platformThreadId: Scalars['String']['output'];
    platformUserId: Scalars['String']['output'];
    postUrl: Scalars['String']['output'];
    postedAt: Scalars['DateTimeISO']['output'];
    text: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type SocialResponse = {
    __typename?: 'SocialResponse';
    createdAt: Scalars['DateTimeISO']['output'];
    error?: Maybe<Scalars['String']['output']>;
    generatedAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    mention?: Maybe<SocialMention>;
    mentionId: Scalars['String']['output'];
    metadata: Scalars['JSON']['output'];
    model: Scalars['String']['output'];
    modelProvider: SocialResponseAiModelProvider;
    platformPostId?: Maybe<Scalars['String']['output']>;
    postUrl?: Maybe<Scalars['String']['output']>;
    postedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    status: SocialResponseStatus;
    text: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

/** Provider of the AI model */
export enum SocialResponseAiModelProvider {
    OpenAi = 'OpenAI',
}

/** Status of a social response */
export enum SocialResponseStatus {
    Approved = 'Approved',
    Failed = 'Failed',
    Pending = 'Pending',
    Posted = 'Posted',
    Rejected = 'Rejected',
}

export type StackAffiliateProgramCode = {
    __typename?: 'StackAffiliateProgramCode';
    code: Scalars['String']['output'];
    codeUrl: Scalars['String']['output'];
    createdAt: Scalars['DateTimeISO']['output'];
    creditReports?: Maybe<Array<StackAffiliateProgramCreditReport>>;
    enablePartnerLink: Scalars['Boolean']['output'];
    firstName?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    images?: Maybe<Array<GqlMediaObject>>;
    internalNote?: Maybe<Scalars['String']['output']>;
    lastName?: Maybe<Scalars['String']['output']>;
    lastUsedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    partnerLinkUrl?: Maybe<Scalars['String']['output']>;
    settings?: Maybe<StackAffiliateProgramCodeSettings>;
    totalActiveEarnings: Scalars['Int']['output'];
};

export type StackAffiliateProgramCodeAccessResult = {
    __typename?: 'StackAffiliateProgramCodeAccessResult';
    code: Scalars['String']['output'];
    codeImageUrl?: Maybe<Scalars['String']['output']>;
    codeUsed: Scalars['Boolean']['output'];
    discountEligible: Scalars['Boolean']['output'];
    firstName?: Maybe<Scalars['String']['output']>;
    lastName?: Maybe<Scalars['String']['output']>;
};

export type StackAffiliateProgramCodeCreateInput = {
    code: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
    enablePartnerLink?: Scalars['Boolean']['input'];
    firstName?: InputMaybe<Scalars['String']['input']>;
    internalNote?: InputMaybe<Scalars['String']['input']>;
    lastName?: InputMaybe<Scalars['String']['input']>;
    notifyUser?: Scalars['Boolean']['input'];
    settings?: InputMaybe<StackAffiliateProgramCodeSettingsInput>;
};

export type StackAffiliateProgramCodeSettings = {
    __typename?: 'StackAffiliateProgramCodeSettings';
    disableCredit?: Maybe<Scalars['Boolean']['output']>;
    hideReferralHero?: Maybe<Scalars['Boolean']['output']>;
};

export type StackAffiliateProgramCodeSettingsInput = {
    disableCredit?: InputMaybe<Scalars['Boolean']['input']>;
    hideReferralHero?: InputMaybe<Scalars['Boolean']['input']>;
};

export type StackAffiliateProgramCredit = {
    __typename?: 'StackAffiliateProgramCredit';
    amount: Scalars['MonetaryDecimal']['output'];
    code: Scalars['String']['output'];
    codeId?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    newUser: Scalars['Boolean']['output'];
    orderEmailAddress?: Maybe<Scalars['String']['output']>;
    status: StackAffiliateProgramCreditStatus;
    statusRecords?: Maybe<Array<StatusRecord>>;
    targetQuantity: Scalars['Boolean']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type StackAffiliateProgramCreditReport = {
    __typename?: 'StackAffiliateProgramCreditReport';
    amount: Scalars['MonetaryDecimal']['output'];
    lastRefreshed: Scalars['DateTimeISO']['output'];
    status: StackAffiliateProgramCreditStatus;
};

export enum StackAffiliateProgramCreditReportTimeInterval {
    Day = 'Day',
    Month = 'Month',
    Week = 'Week',
}

export enum StackAffiliateProgramCreditStatus {
    Available = 'Available',
    Cancelled = 'Cancelled',
    Locked = 'Locked',
    Redeemed = 'Redeemed',
}

export type StackAffiliateProgramDashboardDataPoint = {
    __typename?: 'StackAffiliateProgramDashboardDataPoint';
    amount: Scalars['MonetaryDecimal']['output'];
    dateLabel: Scalars['String']['output'];
    newUser: Scalars['Boolean']['output'];
};

export type StackAffiliateProgramDashboardDataPointsInput = {
    endsAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
    interval?: InputMaybe<StackAffiliateProgramCreditReportTimeInterval>;
    startsAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
};

export type StackAffiliateProgramEnrollment = {
    __typename?: 'StackAffiliateProgramEnrollment';
    codes?: Maybe<Array<StackAffiliateProgramCode>>;
    createdAt: Scalars['DateTimeISO']['output'];
    creditReports: Array<StackAffiliateProgramCreditReport>;
    emailAddress: Scalars['String']['output'];
    id: Scalars['String']['output'];
    notificationSettings?: Maybe<StackAffiliateProgramNotificationSettings>;
};

export type StackAffiliateProgramNotificationSettings = {
    __typename?: 'StackAffiliateProgramNotificationSettings';
    enableDailySummaryEmail?: Maybe<Scalars['Boolean']['output']>;
    enableMonthlySummaryEmail?: Maybe<Scalars['Boolean']['output']>;
    enablePaymentEmail?: Maybe<Scalars['Boolean']['output']>;
    enableWeeklySummaryEmail?: Maybe<Scalars['Boolean']['output']>;
};

export type StackAffiliateProgramNotificationSettingsInput = {
    enableDailySummaryEmail?: InputMaybe<Scalars['Boolean']['input']>;
    enableMonthlySummaryEmail?: InputMaybe<Scalars['Boolean']['input']>;
    enablePaymentEmail?: InputMaybe<Scalars['Boolean']['input']>;
    enableWeeklySummaryEmail?: InputMaybe<Scalars['Boolean']['input']>;
};

export type StackSubscription = {
    __typename?: 'StackSubscription';
    cancelledAt?: Maybe<Scalars['DateTimeISO']['output']>;
    createdAt: Scalars['DateTimeISO']['output'];
    currentOrderIds?: Maybe<Array<Scalars['String']['output']>>;
    emailAddress: Scalars['String']['output'];
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    nextBillingAt?: Maybe<Scalars['DateTimeISO']['output']>;
    pausedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    paymentMethod: PaymentMethod;
    paymentMethodExpiresAt?: Maybe<Scalars['BigInt']['output']>;
    paymentMethodExpiringDays?: Maybe<Scalars['Int']['output']>;
    productVariantId: Scalars['String']['output'];
    quantity: Scalars['Int']['output'];
    scheduleSource?: Maybe<StackSubscriptionScheduleSource>;
    shippingAddress: StreetAddressObject;
    status: StackSubscriptionStatus;
    statusRecords: Array<StatusRecord>;
    title?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type StackSubscriptionCancelInput = {
    identifier: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
};

export type StackSubscriptionScheduleInput = {
    identifier: Scalars['String']['input'];
    rebillNow?: InputMaybe<Scalars['Boolean']['input']>;
    scheduleNextBillingAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
};

export enum StackSubscriptionScheduleSource {
    System = 'System',
    User = 'User',
}

/** The status of the Stack Subscription */
export enum StackSubscriptionStatus {
    Active = 'Active',
    Cancelled = 'Cancelled',
    Failed = 'Failed',
    Paused = 'Paused',
}

export type StackSubscriptionSwitchProductInput = {
    identifier: Scalars['String']['input'];
    /** allowed values: full-stack, day-only, night-only */
    targetStackName: Scalars['String']['input'];
};

export type StackSubscriptionTogglePauseInput = {
    identifier: Scalars['String']['input'];
    pause: Scalars['Boolean']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
    rebillNow?: InputMaybe<Scalars['Boolean']['input']>;
    targetNextBillingAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
};

export type StackSubscriptionUpdateBillingInfoInput = {
    cardExternalReferenceId: Scalars['String']['input'];
    identifier: Scalars['String']['input'];
};

export type StackSubscriptionUpdateShippingInfoInput = {
    identifier: Scalars['String']['input'];
    shippingAddress: StreetAddressInput;
};

export type StatusRecord = {
    __typename?: 'StatusRecord';
    description?: Maybe<Scalars['String']['output']>;
    status: Scalars['String']['output'];
    timestamp: Scalars['DateTimeISO']['output'];
};

export type StreetAddressInput = {
    city: Scalars['String']['input'];
    company?: InputMaybe<Scalars['String']['input']>;
    country: Scalars['String']['input'];
    firstName: Scalars['String']['input'];
    lastName: Scalars['String']['input'];
    line1: Scalars['String']['input'];
    line2?: InputMaybe<Scalars['String']['input']>;
    phoneNumber?: InputMaybe<Scalars['String']['input']>;
    postalCode: Scalars['String']['input'];
    state: Scalars['String']['input'];
};

export type StreetAddressObject = {
    __typename?: 'StreetAddressObject';
    city: Scalars['String']['output'];
    company?: Maybe<Scalars['String']['output']>;
    country: Scalars['String']['output'];
    firstName: Scalars['String']['output'];
    lastName: Scalars['String']['output'];
    line1: Scalars['String']['output'];
    line2?: Maybe<Scalars['String']['output']>;
    phoneNumber?: Maybe<Scalars['String']['output']>;
    postalCode: Scalars['String']['output'];
    state: Scalars['String']['output'];
};

export type StripeSetupIntentCreateResult = {
    __typename?: 'StripeSetupIntentCreateResult';
    clientSecret: Scalars['String']['output'];
    setupIntentId: Scalars['String']['output'];
    stripeCustomerId: Scalars['String']['output'];
};

export type SupportTicket = {
    __typename?: 'SupportTicket';
    answered: Scalars['Boolean']['output'];
    answeredAt?: Maybe<Scalars['DateTimeISO']['output']>;
    assignedToProfile?: Maybe<PublicProfile>;
    assignedToProfileId?: Maybe<Scalars['String']['output']>;
    attachments?: Maybe<Array<GqlMediaObject>>;
    comments: Array<SupportTicketComment>;
    createdAt: Scalars['DateTimeISO']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    lastUserCommentedAt?: Maybe<Scalars['DateTimeISO']['output']>;
    status: SupportTicketStatus;
    title: Scalars['String']['output'];
    type: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    userEmailAddress: Scalars['String']['output'];
};

export type SupportTicketComment = {
    __typename?: 'SupportTicketComment';
    attachments?: Maybe<Array<GqlMediaObject>>;
    content: Scalars['String']['output'];
    contentType: RichContentFormat;
    createdAt: Scalars['DateTimeISO']['output'];
    emailMessageId?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    replyToCommentId?: Maybe<Scalars['String']['output']>;
    source: SupportTicketCommentSource;
    visibility: SupportTicketCommentVisibility;
};

export type SupportTicketCommentCreateInput = {
    content: Scalars['String']['input'];
    contentType?: InputMaybe<RichContentFormat>;
    replyToCommentId?: InputMaybe<Scalars['String']['input']>;
    ticketIdentifier: Scalars['String']['input'];
    visibility?: InputMaybe<SupportTicketCommentVisibility>;
};

export enum SupportTicketCommentSource {
    Agent = 'Agent',
    User = 'User',
}

export enum SupportTicketCommentVisibility {
    Internal = 'Internal',
    Public = 'Public',
}

export type SupportTicketCreateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    emailAddress: Scalars['String']['input'];
    initialComment?: InputMaybe<SupportTicketCommentCreateInput>;
    notifyUser?: InputMaybe<Scalars['Boolean']['input']>;
    title: Scalars['String']['input'];
    type: Scalars['String']['input'];
};

/** The status of a support ticket */
export enum SupportTicketStatus {
    Closed = 'Closed',
    Deleted = 'Deleted',
    Open = 'Open',
}

export type SupportTicketUpdateInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
    title?: InputMaybe<Scalars['String']['input']>;
};

export type SystemLog = {
    __typename?: 'SystemLog';
    accountId?: Maybe<Scalars['String']['output']>;
    category?: Maybe<Scalars['String']['output']>;
    client?: Maybe<Scalars['String']['output']>;
    clientCategory?: Maybe<ClientCategory>;
    clientVersion?: Maybe<Scalars['String']['output']>;
    data?: Maybe<Scalars['JSONObject']['output']>;
    deviceCategory?: Maybe<DeviceCategory>;
    deviceId?: Maybe<Scalars['String']['output']>;
    environment?: Maybe<Scalars['String']['output']>;
    event: Scalars['String']['output'];
    ipAddress?: Maybe<Scalars['String']['output']>;
    level: SystemLogLevel;
    locale?: Maybe<Scalars['String']['output']>;
    message?: Maybe<Scalars['String']['output']>;
    operatingSystem?: Maybe<Scalars['String']['output']>;
    operatingSystemVersion?: Maybe<Scalars['String']['output']>;
    requestId?: Maybe<Scalars['String']['output']>;
    sessionId?: Maybe<Scalars['String']['output']>;
    source?: Maybe<Scalars['String']['output']>;
    sourceType?: Maybe<SystemLogSourceType>;
    stackTrace?: Maybe<Scalars['String']['output']>;
    traceId?: Maybe<Scalars['String']['output']>;
    traceSequence?: Maybe<Scalars['Float']['output']>;
    userAgent?: Maybe<Scalars['String']['output']>;
};

export type SystemLogClientInput = {
    category?: InputMaybe<Scalars['String']['input']>;
    data?: InputMaybe<Scalars['JSONObject']['input']>;
    event: Scalars['String']['input'];
    level: Scalars['String']['input'];
    message?: InputMaybe<Scalars['String']['input']>;
    source?: InputMaybe<Scalars['String']['input']>;
    stackTrace?: InputMaybe<Scalars['String']['input']>;
    traceId?: InputMaybe<Scalars['String']['input']>;
    traceSequence?: InputMaybe<Scalars['Float']['input']>;
};

/** The level of the system log message. */
export enum SystemLogLevel {
    Critical = 'Critical',
    Debug = 'Debug',
    Error = 'Error',
    Info = 'Info',
    Warning = 'Warning',
}

export type SystemLogQueryFilters = {
    accountId?: InputMaybe<Scalars['String']['input']>;
    category?: InputMaybe<Scalars['String']['input']>;
    deviceId?: InputMaybe<Scalars['String']['input']>;
    event?: InputMaybe<Scalars['String']['input']>;
    level?: InputMaybe<SystemLogLevel>;
    sessionId?: InputMaybe<Scalars['String']['input']>;
    source?: InputMaybe<Scalars['String']['input']>;
    sourceType?: InputMaybe<SystemLogSourceType>;
    traceId?: InputMaybe<Scalars['String']['input']>;
};

/** The source type of the system log message. */
export enum SystemLogSourceType {
    Client = 'Client',
    Server = 'Server',
}

/** An enum of system provided notification destinations. These do not require any configuration by the user. */
export enum SystemNotificationDestination {
    PrimaryAccountEmail = 'PrimaryAccountEmail',
}

/** Possible time intervals used to group time series data. */
export enum TimeInterval {
    Day = 'Day',
    DayOfMonth = 'DayOfMonth',
    DayOfWeek = 'DayOfWeek',
    Hour = 'Hour',
    HourOfDay = 'HourOfDay',
    Minute = 'Minute',
    Month = 'Month',
    MonthOfYear = 'MonthOfYear',
    Quarter = 'Quarter',
    Week = 'Week',
    WeekOfYear = 'WeekOfYear',
    Year = 'Year',
}

export type TriggerBusEventInput = {
    deferredEvent?: InputMaybe<Scalars['Boolean']['input']>;
    eventData?: InputMaybe<Scalars['JSON']['input']>;
    eventName: Scalars['String']['input'];
};

export enum UniqueFieldValidationResult {
    Available = 'Available',
    Forbidden = 'Forbidden',
    Invalid = 'Invalid',
    Taken = 'Taken',
}

export type UpdateAssetMetadataInput = {
    altText?: InputMaybe<Scalars['String']['input']>;
    assetId: Scalars['String']['input'];
    name?: InputMaybe<Scalars['String']['input']>;
    tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UpdateProductInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    newVariants?: InputMaybe<Array<CreateProductVariantInput>>;
    removedVariantIds?: InputMaybe<Array<Scalars['String']['input']>>;
    status?: InputMaybe<ProductStatus>;
    updatedVariants?: InputMaybe<Array<UpdateProductVariantInput>>;
};

export type UpdateProductVariantAttributeInput = {
    attributeToUpsert?: InputMaybe<ProductVariantAttributeInput>;
    idToDelete?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateProductVariantInput = {
    attributes?: InputMaybe<Array<UpdateProductVariantAttributeInput>>;
    barcode?: InputMaybe<Scalars['String']['input']>;
    description?: InputMaybe<Scalars['String']['input']>;
    gtin?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
    inventoryPolicy?: InputMaybe<ProductVariantInventoryPolicy>;
    isVirtual?: InputMaybe<Scalars['Boolean']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    position?: InputMaybe<Scalars['Float']['input']>;
    price?: InputMaybe<ProductVariantPriceInput>;
    setDefault?: InputMaybe<Scalars['Boolean']['input']>;
    sku?: InputMaybe<Scalars['String']['input']>;
    status?: InputMaybe<ProductVariantStatus>;
    taxCode?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSocialMediaPlatformSettingsInput = {
    additionalSettings?: InputMaybe<Scalars['JSON']['input']>;
    platform: SocialMediaPlatform;
    responseBotEnabled?: InputMaybe<Scalars['Boolean']['input']>;
    responseModel?: InputMaybe<Scalars['String']['input']>;
    responseSystemPrompt?: InputMaybe<Scalars['String']['input']>;
    responseTemperature?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateSocialResponseInput = {
    id: Scalars['String']['input'];
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    text?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateVendorInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    id: Scalars['String']['input'];
    identifier?: InputMaybe<Scalars['String']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    status?: InputMaybe<VendorStatus>;
};

export type Vendor = {
    __typename?: 'Vendor';
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    identifier: Scalars['String']['output'];
    name: Scalars['String']['output'];
    pagedProducts?: Maybe<ProductsPaginationResult>;
    products: ProductsPaginationResult;
    status: VendorStatus;
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type VendorProductsArgs = {
    pagination: PaginationInput;
};

export enum VendorStatus {
    Active = 'Active',
    Archived = 'Archived',
    Inactive = 'Inactive',
}

export type VendorsResult = {
    __typename?: 'VendorsResult';
    items: Array<Vendor>;
    pagination: Pagination;
};

export type Warehouse = {
    __typename?: 'Warehouse';
    address: StreetAddressObject;
    createdAt: Scalars['DateTimeISO']['output'];
    createdByAccountId: Scalars['String']['output'];
    createdByProfileId: Scalars['String']['output'];
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
    updatedByAccountId?: Maybe<Scalars['String']['output']>;
    updatedByProfileId?: Maybe<Scalars['String']['output']>;
};

export type WarehouseCreateInput = {
    address: StreetAddressInput;
    id?: InputMaybe<Scalars['String']['input']>;
    name: Scalars['String']['input'];
};

export type WarehouseInventory = {
    __typename?: 'WarehouseInventory';
    createdAt: Scalars['DateTimeISO']['output'];
    id: Scalars['String']['output'];
    lowInventoryThreshold?: Maybe<Scalars['Int']['output']>;
    quantity: Scalars['Int']['output'];
    updatedAt: Scalars['DateTimeISO']['output'];
};

export type WarehouseInventoryCreateInput = {
    lowInventoryThreshold?: InputMaybe<Scalars['Int']['input']>;
    productVariantId: Scalars['String']['input'];
    quantity: Scalars['Int']['input'];
    warehouseId: Scalars['String']['input'];
};

export type WarehouseInventoryUpdateInput = {
    id: Scalars['String']['input'];
    lowInventoryThreshold?: InputMaybe<Scalars['Int']['input']>;
    quantity?: InputMaybe<Scalars['Int']['input']>;
    quantityUpdateType?: InputMaybe<WarehouseInventoryUpdateType>;
};

export enum WarehouseInventoryUpdateType {
    Add = 'Add',
    Set = 'Set',
    Subtract = 'Subtract',
}

export type WarehouseUpdateInput = {
    address?: InputMaybe<StreetAddressInput>;
    id: Scalars['String']['input'];
    name?: InputMaybe<Scalars['String']['input']>;
};

export type QueryOrderPriceForProductDiscountQueryVariables = Exact<{
    input: QueryCommerceOrderPriceInput;
}>;

export type QueryOrderPriceForProductDiscountQuery = {
    __typename?: 'Query';
    queryOrderPrice: {
        __typename?: 'QueryCommerceOrderPriceResult';
        appliedDiscounts: Array<{
            __typename?: 'CommerceOrderDiscount';
            items?: Array<{ __typename?: 'CommerceOrderLineItemDiscount'; amount: any }> | null;
        }>;
        orderPrice: {
            __typename?: 'CommerceOrderPrice';
            amount: any;
            originalSubtotal: any;
            subtotal: any;
            lineItemPrices: Array<{ __typename?: 'CommerceOrderLineItemPrice'; originalSubtotal: any; subtotal: any }>;
        };
    };
};

export type QueryOrderPriceQueryVariables = Exact<{
    lineItems: Array<OrderLineItemInput> | OrderLineItemInput;
    metadata?: InputMaybe<Scalars['JSON']['input']>;
    emailAddress?: InputMaybe<Scalars['String']['input']>;
}>;

export type QueryOrderPriceQuery = {
    __typename?: 'Query';
    queryOrderPrice: {
        __typename?: 'QueryCommerceOrderPriceResult';
        appliedDiscounts: Array<{ __typename?: 'CommerceOrderDiscount'; amount: any; code?: string | null }>;
        orderPrice: { __typename?: 'CommerceOrderPrice'; amount: any; originalSubtotal: any; subtotal: any };
    };
};

export type StackAffiliateProgramCodeRemoveQueryQueryVariables = Exact<{ [key: string]: never }>;

export type StackAffiliateProgramCodeRemoveQueryQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCodeRemove: { __typename?: 'OperationResult'; success: boolean };
};

export type StackSubscriptionByOrderIdentifierQueryVariables = Exact<{
    identifier: Scalars['String']['input'];
}>;

export type StackSubscriptionByOrderIdentifierQuery = {
    __typename?: 'Query';
    stackSubscriptionByOrderIdentifier: Array<{
        __typename?: 'StackSubscription';
        identifier: string;
        status: StackSubscriptionStatus;
        title?: string | null;
        nextBillingAt?: any | null;
        productVariantId: string;
        quantity: number;
        paymentMethodExpiresAt?: any | null;
        paymentMethodExpiringDays?: number | null;
        scheduleSource?: StackSubscriptionScheduleSource | null;
        shippingAddress: { __typename?: 'StreetAddressObject'; firstName: string; lastName: string };
    }>;
};

export type StackAffiliateProgramCreditReportQueryVariables = Exact<{
    input: StackAffiliateProgramDashboardDataPointsInput;
}>;

export type StackAffiliateProgramCreditReportQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCreditReportsForDashboard: Array<{
        __typename?: 'StackAffiliateProgramDashboardDataPoint';
        amount: any;
        dateLabel: string;
        newUser: boolean;
    }>;
};

export type GetAffiliateCreditReportsQueryVariables = Exact<{ [key: string]: never }>;

export type GetAffiliateCreditReportsQuery = {
    __typename?: 'Query';
    stackAffiliateProgramEnrollment: {
        __typename?: 'StackAffiliateProgramEnrollment';
        creditReports: Array<{
            __typename?: 'StackAffiliateProgramCreditReport';
            amount: any;
            status: StackAffiliateProgramCreditStatus;
        }>;
    };
};

export type GetAffiliateTransactionsQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetAffiliateTransactionsQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCredits: {
        __typename?: 'PagedStackAffiliateCredits';
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsTotal: number;
        };
        items: Array<{
            __typename?: 'StackAffiliateProgramCredit';
            code: string;
            amount: any;
            status: StackAffiliateProgramCreditStatus;
            newUser: boolean;
            updatedAt: any;
            createdAt: any;
        }>;
    };
};

export type AffiliateNotificationSettingsQueryVariables = Exact<{ [key: string]: never }>;

export type AffiliateNotificationSettingsQuery = {
    __typename?: 'Query';
    stackAffiliateProgramEnrollment: {
        __typename?: 'StackAffiliateProgramEnrollment';
        notificationSettings?: {
            __typename?: 'StackAffiliateProgramNotificationSettings';
            enableDailySummaryEmail?: boolean | null;
            enableMonthlySummaryEmail?: boolean | null;
            enableWeeklySummaryEmail?: boolean | null;
            enablePaymentEmail?: boolean | null;
        } | null;
    };
};

export type UpdateAffiliateNotificationsMutationVariables = Exact<{
    notificationSettings?: InputMaybe<StackAffiliateProgramNotificationSettingsInput>;
}>;

export type UpdateAffiliateNotificationsMutation = {
    __typename?: 'Mutation';
    stackAffiliateProgramEnrollmentUpdate: {
        __typename?: 'StackAffiliateProgramEnrollment';
        notificationSettings?: {
            __typename?: 'StackAffiliateProgramNotificationSettings';
            enableDailySummaryEmail?: boolean | null;
            enableMonthlySummaryEmail?: boolean | null;
            enableWeeklySummaryEmail?: boolean | null;
        } | null;
    };
};

export type SendAffiliateCodeViaEmailQueryVariables = Exact<{
    code: Scalars['String']['input'];
    emailAddress: Scalars['String']['input'];
}>;

export type SendAffiliateCodeViaEmailQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCodeInvite: { __typename?: 'OperationResult'; success: boolean };
};

export type StackAffiliateProgramEnrollmentCodesQueryVariables = Exact<{ [key: string]: never }>;

export type StackAffiliateProgramEnrollmentCodesQuery = {
    __typename?: 'Query';
    stackAffiliateProgramEnrollment: {
        __typename?: 'StackAffiliateProgramEnrollment';
        codes?: Array<{ __typename?: 'StackAffiliateProgramCode'; code: string; enablePartnerLink: boolean }> | null;
    };
};

export type ContactListsQueryVariables = Exact<{
    pagination?: PaginationInput;
}>;

export type ContactListsQuery = {
    __typename?: 'Query';
    contactLists: {
        __typename?: 'ContactListResult';
        items: Array<{
            __typename?: 'ContactList';
            id: string;
            identifier: string;
            title: string;
            description?: string | null;
            userEnrolled?: boolean | null;
        }>;
    };
};

export type GetActiveSubscriptionListQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetActiveSubscriptionListQuery = {
    __typename?: 'Query';
    stackSubscriptions: {
        __typename?: 'PagedStackSubscriptions';
        items: Array<{
            __typename?: 'StackSubscription';
            identifier: string;
            status: StackSubscriptionStatus;
            title?: string | null;
            nextBillingAt?: any | null;
            productVariantId: string;
            quantity: number;
            paymentMethodExpiresAt?: any | null;
            paymentMethodExpiringDays?: number | null;
            shippingAddress: { __typename?: 'StreetAddressObject'; firstName: string; lastName: string };
        }>;
    };
};

export type GetCancelledSubscriptionListQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetCancelledSubscriptionListQuery = {
    __typename?: 'Query';
    stackSubscriptions: {
        __typename?: 'PagedStackSubscriptions';
        items: Array<{
            __typename?: 'StackSubscription';
            identifier: string;
            status: StackSubscriptionStatus;
            title?: string | null;
            nextBillingAt?: any | null;
            productVariantId: string;
            quantity: number;
            shippingAddress: { __typename?: 'StreetAddressObject'; firstName: string; lastName: string };
        }>;
    };
};

export type GetPausedSubscriptionListQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetPausedSubscriptionListQuery = {
    __typename?: 'Query';
    stackSubscriptions: {
        __typename?: 'PagedStackSubscriptions';
        items: Array<{
            __typename?: 'StackSubscription';
            identifier: string;
            status: StackSubscriptionStatus;
            title?: string | null;
            nextBillingAt?: any | null;
            productVariantId: string;
            quantity: number;
            shippingAddress: { __typename?: 'StreetAddressObject'; firstName: string; lastName: string };
        }>;
    };
};

export type GetSubscriptionByIdQueryVariables = Exact<{
    identifier: Scalars['String']['input'];
}>;

export type GetSubscriptionByIdQuery = {
    __typename?: 'Query';
    stackSubscription: {
        __typename?: 'StackSubscription';
        title?: string | null;
        identifier: string;
        status: StackSubscriptionStatus;
        cancelledAt?: any | null;
        pausedAt?: any | null;
        nextBillingAt?: any | null;
        scheduleSource?: StackSubscriptionScheduleSource | null;
        quantity: number;
        productVariantId: string;
        paymentMethod: {
            __typename?: 'PaymentMethod';
            last4?: string | null;
            cardType?: CreditCardType | null;
            expirationMonth?: number | null;
            expirationYear?: number | null;
        };
        shippingAddress: {
            __typename?: 'StreetAddressObject';
            firstName: string;
            lastName: string;
            line1: string;
            line2?: string | null;
            city: string;
            state: string;
            postalCode: string;
            phoneNumber?: string | null;
        };
    };
};

export type CancelSubscriptionMutationVariables = Exact<{
    identifier: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
}>;

export type CancelSubscriptionMutation = {
    __typename?: 'Mutation';
    stackSubscriptionCancel: { __typename?: 'StackSubscription'; status: StackSubscriptionStatus };
};

export type StackSubscriptionSendAnotherBoxMutationVariables = Exact<{
    identifier: Scalars['String']['input'];
}>;

export type StackSubscriptionSendAnotherBoxMutation = {
    __typename?: 'Mutation';
    stackSubscriptionSendAnotherBox?: {
        __typename?: 'CommerceOrder';
        id: string;
        identifier: string;
        status: CommerceOrderStatus;
    } | null;
};

export type StackSubscriptionOrderHistoryQueryVariables = Exact<{
    subscriptionIdentifier: Scalars['String']['input'];
    pagination: PaginationInput;
}>;

export type StackSubscriptionOrderHistoryQuery = {
    __typename?: 'Query';
    stackSubscriptionOrderHistory: {
        __typename?: 'PagedStackSubscriptionOrders';
        items: Array<{
            __typename?: 'CommerceOrder';
            identifier: string;
            status: CommerceOrderStatus;
            fulfillmentStatus: CommerceOrderFulfillmentStatus;
            createdAt: any;
            payment?: { __typename?: 'Payment'; amount: any } | null;
        }>;
        pagination: { __typename?: 'Pagination'; itemIndex: number; itemsTotal: number };
    };
};

export type PauseSubscriptionMutationVariables = Exact<{
    input: StackSubscriptionTogglePauseInput;
}>;

export type PauseSubscriptionMutation = {
    __typename?: 'Mutation';
    stackSubscriptionTogglePause: { __typename?: 'StackSubscription'; status: StackSubscriptionStatus };
};

export type UpdateSubscriptionScheduleMutationVariables = Exact<{
    input: StackSubscriptionScheduleInput;
}>;

export type UpdateSubscriptionScheduleMutation = {
    __typename?: 'Mutation';
    stackSubscriptionSchedule: { __typename?: 'StackSubscription'; nextBillingAt?: any | null };
};

export type StripePaymentCreateSetupIntentMutationVariables = Exact<{ [key: string]: never }>;

export type StripePaymentCreateSetupIntentMutation = {
    __typename?: 'Mutation';
    stripePaymentCreateSetupIntent: { __typename?: 'StripeSetupIntentCreateResult'; clientSecret: string };
};

export type StackSubscriptionUpdateBillingInfoMutationVariables = Exact<{
    input: StackSubscriptionUpdateBillingInfoInput;
}>;

export type StackSubscriptionUpdateBillingInfoMutation = {
    __typename?: 'Mutation';
    stackSubscriptionUpdateBillingInfo: { __typename?: 'StackSubscription'; identifier: string };
};

export type StackSubscriptionUpdateShippingInfoMutationVariables = Exact<{
    shippingAddress: StreetAddressInput;
    identifier: Scalars['String']['input'];
}>;

export type StackSubscriptionUpdateShippingInfoMutation = {
    __typename?: 'Mutation';
    stackSubscriptionUpdateShippingInfo: {
        __typename?: 'StackSubscription';
        shippingAddress: {
            __typename?: 'StreetAddressObject';
            city: string;
            country: string;
            firstName: string;
            lastName: string;
            line1: string;
            line2?: string | null;
            phoneNumber?: string | null;
            postalCode: string;
            state: string;
        };
    };
};

export type UpdateSubscriptionNameMutationVariables = Exact<{
    identifier: Scalars['String']['input'];
    title: Scalars['String']['input'];
}>;

export type UpdateSubscriptionNameMutation = {
    __typename?: 'Mutation';
    stackSubscriptionUpdateTitle: { __typename?: 'StackSubscription'; identifier: string };
};

export type ProfileSupportTicketsQueryVariables = Exact<{
    openTicketsIndex: Scalars['Int']['input'];
    closedTicketsIndex: Scalars['Int']['input'];
}>;

export type ProfileSupportTicketsQuery = {
    __typename?: 'Query';
    openTickets: {
        __typename?: 'PaginationSupportTicketResult';
        items: Array<{
            __typename?: 'SupportTicket';
            id: string;
            identifier: string;
            status: SupportTicketStatus;
            type: string;
            title: string;
            description?: string | null;
            userEmailAddress: string;
            createdAt: any;
            updatedAt: any;
            comments: Array<{
                __typename?: 'SupportTicketComment';
                id: string;
                source: SupportTicketCommentSource;
                visibility: SupportTicketCommentVisibility;
                content: string;
                contentType: RichContentFormat;
                createdAt: any;
            }>;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            page: number;
            pagesTotal: number;
        };
    };
    closedTickets: {
        __typename?: 'PaginationSupportTicketResult';
        items: Array<{
            __typename?: 'SupportTicket';
            id: string;
            identifier: string;
            status: SupportTicketStatus;
            type: string;
            title: string;
            description?: string | null;
            userEmailAddress: string;
            createdAt: any;
            updatedAt: any;
            comments: Array<{
                __typename?: 'SupportTicketComment';
                id: string;
                source: SupportTicketCommentSource;
                visibility: SupportTicketCommentVisibility;
                content: string;
                contentType: RichContentFormat;
                createdAt: any;
            }>;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            page: number;
            pagesTotal: number;
        };
    };
};

export type StackAffiliateProgramEnrollmentQueryVariables = Exact<{ [key: string]: never }>;

export type StackAffiliateProgramEnrollmentQuery = {
    __typename?: 'Query';
    stackAffiliateProgramEnrollment: {
        __typename?: 'StackAffiliateProgramEnrollment';
        creditReports: Array<{
            __typename?: 'StackAffiliateProgramCreditReport';
            amount: any;
            status: StackAffiliateProgramCreditStatus;
        }>;
    };
};

export type FormQueryVariables = Exact<{
    identifier: Scalars['String']['input'];
}>;

export type FormQuery = {
    __typename?: 'Query';
    form: {
        __typename?: 'Form';
        identifier: string;
        title?: string | null;
        description?: string | null;
        status: FormStatus;
        components?: Array<
            | {
                  __typename?: 'FormComponentDataCheckbox';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  options: Array<string>;
                  maxSelections?: number | null;
              }
            | {
                  __typename?: 'FormComponentDataCheckboxGrid';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  columns: Array<string>;
                  rows: Array<string>;
                  maxSelectionsPerRow?: number | null;
                  allowEmpty?: boolean | null;
              }
            | {
                  __typename?: 'FormComponentDataDate';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  initialDate?: any | null;
                  minDate?: any | null;
                  maxDate?: any | null;
              }
            | {
                  __typename?: 'FormComponentDataDropdown';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  options: Array<string>;
                  placeholder?: string | null;
                  defaultOption?: number | null;
              }
            | {
                  __typename?: 'FormComponentDataHeight';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
              }
            | {
                  __typename?: 'FormComponentDataLinearScale';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  step: any;
                  leftLabel?: string | null;
                  rightLabel?: string | null;
                  scaleMin: number;
                  scaleMax: number;
              }
            | {
                  __typename?: 'FormComponentDataMultipleChoice';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  options: Array<string>;
                  defaultOption?: number | null;
              }
            | {
                  __typename?: 'FormComponentDataMultipleChoiceGrid';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  columns: Array<string>;
                  rows: Array<string>;
              }
            | {
                  __typename?: 'FormComponentDataNumber';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  allowFloat?: boolean | null;
                  numberMin?: any | null;
                  numberMax?: any | null;
              }
            | {
                  __typename?: 'FormComponentDataParagraph';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  placeholder?: string | null;
              }
            | {
                  __typename?: 'FormComponentDataRating';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  icon: string;
                  max: number;
                  allowHalf?: boolean | null;
                  allowZero?: boolean | null;
              }
            | {
                  __typename?: 'FormComponentDataSectionHeader';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
              }
            | {
                  __typename?: 'FormComponentDataShortAnswer';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  placeholder?: string | null;
              }
            | {
                  __typename?: 'FormComponentDataTime';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
                  initialTime?: any | null;
                  minTime?: any | null;
                  maxTime?: any | null;
                  allowSeconds?: boolean | null;
                  ampm?: boolean | null;
              }
            | {
                  __typename?: 'FormComponentDataTitleAndDescription';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
              }
            | {
                  __typename?: 'FormComponentDataWeight';
                  id: string;
                  position: number;
                  section: number;
                  type: FormComponentType;
                  title?: string | null;
                  description?: string | null;
                  required: boolean;
              }
        > | null;
    };
};

export type PrincipleLastReviewedQueryVariables = Exact<{ [key: string]: never }>;

export type PrincipleLastReviewedQuery = {
    __typename?: 'Query';
    principleLastReviewed: {
        __typename?: 'Post';
        id: string;
        identifier: string;
        slug: string;
        title: string;
        metadata?: any | null;
    };
};

export type PrincipleMagicDiceQueryVariables = Exact<{ [key: string]: never }>;

export type PrincipleMagicDiceQuery = {
    __typename?: 'Query';
    principleMagicDice: {
        __typename?: 'Post';
        id: string;
        identifier: string;
        slug: string;
        title: string;
        metadata?: any | null;
    };
};

export type PrincipleQueryVariables = Exact<{
    principleNumber: Scalars['Int']['input'];
}>;

export type PrincipleQuery = {
    __typename?: 'Query';
    principle: {
        __typename?: 'Post';
        id: string;
        identifier: string;
        slug: string;
        status: PostStatus;
        title: string;
        createdByProfileId: string;
        content?: string | null;
        description?: string | null;
        upvoteCount: number;
        downvoteCount: number;
        voteType?: PostVoteType | null;
        reportedCount: number;
        reportStatus?: PostReportStatus | null;
        metadata?: any | null;
        updatedAt: any;
        createdAt: any;
        createdByProfile?: {
            __typename?: 'PublicProfile';
            displayName?: string | null;
            username: string;
            images?: Array<{
                __typename?: 'GqlMediaObject';
                url: string;
                type: MediaObjectType;
                variant?: string | null;
            }> | null;
        } | null;
        reactions?: Array<{ __typename?: 'GqlPostReaction'; content: string; count: number; reacted: boolean }> | null;
    };
};

export type PrincipleReviewCreateMutationVariables = Exact<{
    id: Scalars['String']['input'];
}>;

export type PrincipleReviewCreateMutation = {
    __typename?: 'Mutation';
    principleReviewCreate: { __typename?: 'Post'; id: string; createdAt: any };
};

export type PrincipleReviewsQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type PrincipleReviewsQuery = {
    __typename?: 'Query';
    principleReviews: {
        __typename?: 'ReviewHistoryPaginationResult';
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForPreviousPage?: number | null;
            itemIndexForNextPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            pagesTotal: number;
            page: number;
        };
        items: Array<{
            __typename?: 'PrincipleReviewHistory';
            createdAt: any;
            principle?: { __typename?: 'Post'; id: string; title: string; slug: string; metadata?: any | null } | null;
        }>;
    };
};

export type StackAffiliateProgramCodeQueryVariables = Exact<{
    code: Scalars['String']['input'];
    isPartnerLink: Scalars['Boolean']['input'];
    emailAddress?: InputMaybe<Scalars['String']['input']>;
}>;

export type StackAffiliateProgramCodeQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCode: {
        __typename?: 'StackAffiliateProgramCodeAccessResult';
        code: string;
        codeImageUrl?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        codeUsed: boolean;
        discountEligible: boolean;
    };
};

export type StackAffiliateProgramCodeRemoveProfileImageQueryVariables = Exact<{
    code: Scalars['String']['input'];
}>;

export type StackAffiliateProgramCodeRemoveProfileImageQuery = {
    __typename?: 'Query';
    stackAffiliateProgramCodeRemoveProfileImage: { __typename?: 'OperationResult'; success: boolean };
};

export type StackAffiliateProgramEnrollmentAddCodePrivilegedMutationVariables = Exact<{
    input: StackAffiliateProgramCodeCreateInput;
}>;

export type StackAffiliateProgramEnrollmentAddCodePrivilegedMutation = {
    __typename?: 'Mutation';
    stackAffiliateProgramEnrollmentAddCodePrivileged: {
        __typename?: 'StackAffiliateProgramCode';
        id: string;
        firstName?: string | null;
        lastName?: string | null;
        code: string;
        internalNote?: string | null;
        partnerLinkUrl?: string | null;
        enablePartnerLink: boolean;
        codeUrl: string;
        createdAt: any;
        totalActiveEarnings: number;
    };
};

export type StackAffiliateProgramEnrollmentDeleteCodePrivilegedMutationVariables = Exact<{
    code: Scalars['String']['input'];
    reason?: InputMaybe<Scalars['String']['input']>;
}>;

export type StackAffiliateProgramEnrollmentDeleteCodePrivilegedMutation = {
    __typename?: 'Mutation';
    stackAffiliateProgramEnrollmentDeleteCodePrivileged: { __typename?: 'OperationResult'; success: boolean };
};

export type CommerceCheckoutSessionCreateDirectMutationVariables = Exact<{
    input: CommerceCheckoutSessionCreateDirectInput;
}>;

export type CommerceCheckoutSessionCreateDirectMutation = {
    __typename?: 'Mutation';
    commerceCheckoutSessionCreateDirect: {
        __typename?: 'CommerceCheckoutSession';
        id: string;
        externalMetadata?: any | null;
        createdAt: any;
    };
};

export type PhiCheckoutSessionCreateMutationVariables = Exact<{
    input: CommerceCheckoutSessionCreateDirectInput;
}>;

export type PhiCheckoutSessionCreateMutation = {
    __typename?: 'Mutation';
    phiCheckoutSessionCreate: {
        __typename?: 'CommerceCheckoutSession';
        id: string;
        externalMetadata?: any | null;
        createdAt: any;
    };
};

export type StackSubscriptionCancelPrivilegedMutationVariables = Exact<{
    input: StackSubscriptionCancelInput;
}>;

export type StackSubscriptionCancelPrivilegedMutation = {
    __typename?: 'Mutation';
    stackSubscriptionCancelPrivileged: {
        __typename?: 'StackSubscription';
        id: string;
        identifier: string;
        status: StackSubscriptionStatus;
        cancelledAt?: any | null;
    };
};

export type StackSubscriptionTogglePausePrivilegedMutationVariables = Exact<{
    input: StackSubscriptionTogglePauseInput;
}>;

export type StackSubscriptionTogglePausePrivilegedMutation = {
    __typename?: 'Mutation';
    stackSubscriptionTogglePausePrivileged: {
        __typename?: 'StackSubscription';
        id: string;
        identifier: string;
        status: StackSubscriptionStatus;
        pausedAt?: any | null;
        nextBillingAt?: any | null;
    };
};

export type StackSubscriptionSchedulePrivilegedMutationVariables = Exact<{
    input: StackSubscriptionScheduleInput;
}>;

export type StackSubscriptionSchedulePrivilegedMutation = {
    __typename?: 'Mutation';
    stackSubscriptionSchedulePrivileged: {
        __typename?: 'StackSubscription';
        id: string;
        identifier: string;
        nextBillingAt?: any | null;
        updatedAt: any;
    };
};

export type CommerceOrdersPrivilegedQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type CommerceOrdersPrivilegedQuery = {
    __typename?: 'Query';
    commerceOrdersPrivileged: {
        __typename?: 'PaginationOrderResult';
        items: Array<{
            __typename?: 'CommerceOrder';
            createdAt: any;
            emailAddress: string;
            fulfillmentSource?: string | null;
            fulfillmentStatus: CommerceOrderFulfillmentStatus;
            id: string;
            identifier: string;
            metadata?: any | null;
            paymentStatus?: PaymentStatus | null;
            source: string;
            status: CommerceOrderStatus;
            updatedAt: any;
            lineItems?: Array<{
                __typename?: 'CommerceOrderLineItem';
                createdAt: any;
                id: string;
                indexId: number;
                productVariantId: string;
                quantity: number;
                status: CommerceOrderLineItemStatus;
                updatedAt: any;
            }> | null;
            payment?: {
                __typename?: 'Payment';
                amount: any;
                authorizedAt?: any | null;
                cancelledAt?: any | null;
                capturedAt?: any | null;
                confirmedAt?: any | null;
                createdAt: any;
                currencyCode: string;
                externalReferenceId?: string | null;
                id: string;
                paymentProcessorType: PaymentProcessorType;
                status: PaymentStatus;
                updatedAt: any;
                paymentMethod?: {
                    __typename?: 'PaymentMethod';
                    externalResourceId?: string | null;
                    paymentProcessorType: PaymentProcessorType;
                    type: string;
                    cardType?: CreditCardType | null;
                    expirationMonth?: number | null;
                    expirationYear?: number | null;
                    last4?: string | null;
                    billingAddress?: {
                        __typename?: 'StreetAddressObject';
                        city: string;
                        company?: string | null;
                        country: string;
                        firstName: string;
                        lastName: string;
                        line1: string;
                        line2?: string | null;
                        postalCode: string;
                        state: string;
                        phoneNumber?: string | null;
                    } | null;
                } | null;
            } | null;
            priceInfo: {
                __typename?: 'CommerceOrderPrice';
                amount: any;
                currencyCode: string;
                originalSubtotal: any;
                subtotal: any;
                lineItemPrices: Array<{
                    __typename?: 'CommerceOrderLineItemPrice';
                    indexId: number;
                    originalSubtotal: any;
                    subtotal: any;
                }>;
                shippingRate: { __typename?: 'CommerceOrderShippingRate'; amount: any; originalAmount: any };
                tax: { __typename?: 'CommerceOrderTax'; shipping: any; total: any };
            };
            shipments?: Array<{
                __typename?: 'Shipment';
                cancelledAt?: any | null;
                createdAt: any;
                createdByAccountId?: string | null;
                createdByProfileId?: string | null;
                deliveredAt?: any | null;
                deliveryStatus: DeliveryStatus;
                id: string;
                orderIndexId: number;
                shippedAt?: any | null;
                source: string;
                status: ShipmentStatus;
                updatedAt: any;
                updatedByAccountId?: string | null;
                updatedByProfileId?: string | null;
                label?: {
                    __typename?: 'ShippingLabel';
                    carrier: string;
                    serviceType: ShippingServiceType;
                    trackingNumber: string;
                    trackingUrl?: string | null;
                } | null;
                toAddress: {
                    __typename?: 'StreetAddressObject';
                    city: string;
                    company?: string | null;
                    country: string;
                    firstName: string;
                    lastName: string;
                    line1: string;
                    line2?: string | null;
                    phoneNumber?: string | null;
                    state: string;
                    postalCode: string;
                };
            }> | null;
            shippingInfo?: {
                __typename?: 'CommerceOrderShippingInfo';
                shippingAddress: {
                    __typename?: 'StreetAddressObject';
                    city: string;
                    country: string;
                    company?: string | null;
                    lastName: string;
                    firstName: string;
                    line1: string;
                    line2?: string | null;
                    phoneNumber?: string | null;
                    postalCode: string;
                    state: string;
                };
            } | null;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemsTotal: number;
            itemsPerPage: number;
            page: number;
            pagesTotal: number;
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
        };
    };
};

export type StackSubscriptionOrderHistoryPrivilegedQueryVariables = Exact<{
    subscriptionIdentifier: Scalars['String']['input'];
    pagination: PaginationInput;
}>;

export type StackSubscriptionOrderHistoryPrivilegedQuery = {
    __typename?: 'Query';
    stackSubscriptionOrderHistoryPrivileged: {
        __typename?: 'PagedStackSubscriptionOrders';
        items: Array<{
            __typename?: 'CommerceOrder';
            identifier: string;
            status: CommerceOrderStatus;
            fulfillmentStatus: CommerceOrderFulfillmentStatus;
            createdAt: any;
            payment?: { __typename?: 'Payment'; amount: any } | null;
        }>;
        pagination: { __typename?: 'Pagination'; itemIndex: number; itemsTotal: number };
    };
};

export type StackSubscriptionsPrivilegedQueryVariables = Exact<{
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    identifier?: InputMaybe<Scalars['String']['input']>;
}>;

export type StackSubscriptionsPrivilegedQuery = {
    __typename?: 'Query';
    stackSubscriptionPrivileged: Array<{
        __typename?: 'StackSubscription';
        id: string;
        identifier: string;
        emailAddress: string;
        status: StackSubscriptionStatus;
        createdAt: any;
        updatedAt: any;
        cancelledAt?: any | null;
        pausedAt?: any | null;
        nextBillingAt?: any | null;
        productVariantId: string;
        quantity: number;
        title?: string | null;
        scheduleSource?: StackSubscriptionScheduleSource | null;
        currentOrderIds?: Array<string> | null;
        paymentMethodExpiresAt?: any | null;
        paymentMethodExpiringDays?: number | null;
        paymentMethod: {
            __typename?: 'PaymentMethod';
            externalResourceId?: string | null;
            paymentProcessorType: PaymentProcessorType;
            type: string;
            cardType?: CreditCardType | null;
            expirationMonth?: number | null;
            expirationYear?: number | null;
            last4?: string | null;
            billingAddress?: {
                __typename?: 'StreetAddressObject';
                city: string;
                country: string;
                firstName: string;
                lastName: string;
                line1: string;
                line2?: string | null;
                postalCode: string;
                state: string;
                phoneNumber?: string | null;
            } | null;
        };
        shippingAddress: {
            __typename?: 'StreetAddressObject';
            city: string;
            country: string;
            company?: string | null;
            firstName: string;
            lastName: string;
            line1: string;
            line2?: string | null;
            phoneNumber?: string | null;
            postalCode: string;
            state: string;
        };
        statusRecords: Array<{
            __typename?: 'StatusRecord';
            description?: string | null;
            status: string;
            timestamp: any;
        }>;
    }>;
};

export type CommerceOrderQueryVariables = Exact<{
    orderIdentifier: Scalars['String']['input'];
}>;

export type CommerceOrderQuery = {
    __typename?: 'Query';
    commerceOrder:
        | {
              __typename?: 'CommerceOrder';
              identifier: string;
              status: CommerceOrderStatus;
              paymentStatus?: PaymentStatus | null;
              fulfillmentStatus: CommerceOrderFulfillmentStatus;
              emailAddress: string;
              createdAt: any;
              lineItems?: Array<{
                  __typename?: 'CommerceOrderLineItem';
                  id: string;
                  indexId: number;
                  status: CommerceOrderLineItemStatus;
                  productVariantId: string;
                  quantity: number;
                  updatedAt: any;
                  createdAt: any;
              }> | null;
              shipments?: Array<{
                  __typename?: 'Shipment';
                  id: string;
                  orderIndexId: number;
                  status: ShipmentStatus;
                  shippedAt?: any | null;
                  deliveredAt?: any | null;
                  cancelledAt?: any | null;
                  updatedAt: any;
                  createdAt: any;
                  label?: {
                      __typename?: 'ShippingLabel';
                      carrier: string;
                      serviceType: ShippingServiceType;
                      trackingNumber: string;
                      trackingUrl?: string | null;
                  } | null;
                  packageInfo: {
                      __typename?: 'ShippingPackageInfo';
                      items: Array<{ __typename?: 'ShippingPackageItem'; indexId: number; quantity: number }>;
                  };
              }> | null;
              shippingInfo?: {
                  __typename?: 'CommerceOrderShippingInfo';
                  shippingAddress: {
                      __typename?: 'StreetAddressObject';
                      firstName: string;
                      lastName: string;
                      company?: string | null;
                      phoneNumber?: string | null;
                      line1: string;
                      line2?: string | null;
                      city: string;
                      state: string;
                      postalCode: string;
                      country: string;
                  };
              } | null;
              payment?: {
                  __typename?: 'Payment';
                  paymentMethod?: {
                      __typename?: 'PaymentMethod';
                      type: string;
                      last4?: string | null;
                      cardType?: CreditCardType | null;
                      billingAddress?: {
                          __typename?: 'StreetAddressObject';
                          firstName: string;
                          lastName: string;
                          company?: string | null;
                          phoneNumber?: string | null;
                          line1: string;
                          line2?: string | null;
                          city: string;
                          state: string;
                          postalCode: string;
                          country: string;
                      } | null;
                  } | null;
              } | null;
              priceInfo: {
                  __typename?: 'CommerceOrderPrice';
                  currencyCode: string;
                  originalSubtotal: any;
                  subtotal: any;
                  amount: any;
                  shippingRate: { __typename?: 'CommerceOrderShippingRate'; originalAmount: any; amount: any };
                  tax: { __typename?: 'CommerceOrderTax'; shipping: any; total: any };
                  lineItemPrices: Array<{
                      __typename?: 'CommerceOrderLineItemPrice';
                      indexId: number;
                      originalSubtotal: any;
                      originalUnitPrice?: any | null;
                      subtotal: any;
                      unitPrice?: any | null;
                  }>;
              };
              appliedDiscounts?: Array<{
                  __typename?: 'CommerceOrderDiscount';
                  amount: any;
                  code?: string | null;
                  items?: Array<{
                      __typename?: 'CommerceOrderLineItemDiscount';
                      indexId: number;
                      unitAmount?: any | null;
                      amount: any;
                  }> | null;
              }> | null;
          }
        | {
              __typename?: 'PublicCommerceOrder';
              identifier: string;
              status: CommerceOrderStatus;
              paymentStatus?: PaymentStatus | null;
              fulfillmentStatus: CommerceOrderFulfillmentStatus;
              createdAt: any;
              lineItems?: Array<{
                  __typename?: 'PublicCommerceOrderLineItem';
                  id: string;
                  indexId: number;
                  status: CommerceOrderLineItemStatus;
                  productVariantId: string;
                  quantity: number;
              }> | null;
              shipments?: Array<{
                  __typename?: 'PublicShipment';
                  orderIndexId: number;
                  status: ShipmentStatus;
                  shippedAt?: any | null;
                  deliveredAt?: any | null;
                  cancelledAt?: any | null;
                  label?: {
                      __typename?: 'ShippingLabel';
                      carrier: string;
                      serviceType: ShippingServiceType;
                      trackingNumber: string;
                      trackingUrl?: string | null;
                  } | null;
                  packageInfo: {
                      __typename?: 'ShippingPackageInfo';
                      items: Array<{ __typename?: 'ShippingPackageItem'; indexId: number; quantity: number }>;
                  };
              }> | null;
              priceInfo: {
                  __typename?: 'CommerceOrderPrice';
                  currencyCode: string;
                  originalSubtotal: any;
                  subtotal: any;
                  amount: any;
                  shippingRate: { __typename?: 'CommerceOrderShippingRate'; originalAmount: any; amount: any };
                  tax: { __typename?: 'CommerceOrderTax'; shipping: any; total: any };
                  lineItemPrices: Array<{
                      __typename?: 'CommerceOrderLineItemPrice';
                      indexId: number;
                      originalSubtotal: any;
                      originalUnitPrice?: any | null;
                      subtotal: any;
                      unitPrice?: any | null;
                  }>;
              };
              appliedDiscounts?: Array<{
                  __typename?: 'CommerceOrderDiscount';
                  amount: any;
                  code?: string | null;
                  items?: Array<{
                      __typename?: 'CommerceOrderLineItemDiscount';
                      indexId: number;
                      unitAmount?: any | null;
                      amount: any;
                  }> | null;
              }> | null;
          };
};

export type CommerceOrdersByCheckoutSessionQueryVariables = Exact<{
    checkoutSessionId: Scalars['String']['input'];
}>;

export type CommerceOrdersByCheckoutSessionQuery = {
    __typename?: 'Query';
    commerceOrdersByCheckoutSession: Array<
        | {
              __typename?: 'CommerceOrder';
              identifier: string;
              status: CommerceOrderStatus;
              paymentStatus?: PaymentStatus | null;
              fulfillmentStatus: CommerceOrderFulfillmentStatus;
              emailAddress: string;
              createdAt: any;
              shipments?: Array<{
                  __typename?: 'Shipment';
                  status: ShipmentStatus;
                  shippedAt?: any | null;
                  deliveredAt?: any | null;
                  cancelledAt?: any | null;
              }> | null;
              lineItems?: Array<{
                  __typename?: 'CommerceOrderLineItem';
                  id: string;
                  indexId: number;
                  status: CommerceOrderLineItemStatus;
                  productVariantId: string;
                  quantity: number;
              }> | null;
              shippingInfo?: {
                  __typename?: 'CommerceOrderShippingInfo';
                  shippingAddress: {
                      __typename?: 'StreetAddressObject';
                      firstName: string;
                      lastName: string;
                      company?: string | null;
                      phoneNumber?: string | null;
                      line1: string;
                      line2?: string | null;
                      city: string;
                      state: string;
                      postalCode: string;
                      country: string;
                  };
              } | null;
              payment?: {
                  __typename?: 'Payment';
                  paymentMethod?: {
                      __typename?: 'PaymentMethod';
                      type: string;
                      last4?: string | null;
                      cardType?: CreditCardType | null;
                      billingAddress?: {
                          __typename?: 'StreetAddressObject';
                          firstName: string;
                          lastName: string;
                          company?: string | null;
                          phoneNumber?: string | null;
                          line1: string;
                          line2?: string | null;
                          city: string;
                          state: string;
                          postalCode: string;
                          country: string;
                      } | null;
                  } | null;
              } | null;
              priceInfo: {
                  __typename?: 'CommerceOrderPrice';
                  currencyCode: string;
                  originalSubtotal: any;
                  subtotal: any;
                  amount: any;
                  shippingRate: { __typename?: 'CommerceOrderShippingRate'; originalAmount: any; amount: any };
                  tax: { __typename?: 'CommerceOrderTax'; shipping: any; total: any };
              };
              appliedDiscounts?: Array<{
                  __typename?: 'CommerceOrderDiscount';
                  amount: any;
                  code?: string | null;
                  items?: Array<{
                      __typename?: 'CommerceOrderLineItemDiscount';
                      indexId: number;
                      unitAmount?: any | null;
                      amount: any;
                  }> | null;
              }> | null;
          }
        | {
              __typename?: 'PublicCommerceOrder';
              identifier: string;
              status: CommerceOrderStatus;
              paymentStatus?: PaymentStatus | null;
              fulfillmentStatus: CommerceOrderFulfillmentStatus;
              createdAt: any;
              shipments?: Array<{
                  __typename?: 'PublicShipment';
                  status: ShipmentStatus;
                  shippedAt?: any | null;
                  deliveredAt?: any | null;
                  cancelledAt?: any | null;
              }> | null;
              lineItems?: Array<{
                  __typename?: 'PublicCommerceOrderLineItem';
                  id: string;
                  indexId: number;
                  status: CommerceOrderLineItemStatus;
                  productVariantId: string;
                  quantity: number;
              }> | null;
              priceInfo: {
                  __typename?: 'CommerceOrderPrice';
                  currencyCode: string;
                  originalSubtotal: any;
                  subtotal: any;
                  amount: any;
                  shippingRate: { __typename?: 'CommerceOrderShippingRate'; originalAmount: any; amount: any };
                  tax: { __typename?: 'CommerceOrderTax'; shipping: any; total: any };
              };
              appliedDiscounts?: Array<{
                  __typename?: 'CommerceOrderDiscount';
                  amount: any;
                  code?: string | null;
                  items?: Array<{
                      __typename?: 'CommerceOrderLineItemDiscount';
                      indexId: number;
                      unitAmount?: any | null;
                      amount: any;
                  }> | null;
              }> | null;
          }
    >;
};

export type CommerceOrdersQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type CommerceOrdersQuery = {
    __typename?: 'Query';
    commerceOrders: {
        __typename?: 'PaginationOrderResult';
        items: Array<{
            __typename?: 'CommerceOrder';
            id: string;
            identifier: string;
            status: CommerceOrderStatus;
            paymentStatus?: PaymentStatus | null;
            fulfillmentStatus: CommerceOrderFulfillmentStatus;
            updatedAt: any;
            createdAt: any;
            lineItems?: Array<{
                __typename?: 'CommerceOrderLineItem';
                id: string;
                indexId: number;
                status: CommerceOrderLineItemStatus;
                productVariantId: string;
                quantity: number;
            }> | null;
            shipments?: Array<{
                __typename?: 'Shipment';
                id: string;
                orderIndexId: number;
                status: ShipmentStatus;
                shippedAt?: any | null;
                deliveredAt?: any | null;
                cancelledAt?: any | null;
                label?: {
                    __typename?: 'ShippingLabel';
                    carrier: string;
                    serviceType: ShippingServiceType;
                    trackingNumber: string;
                    trackingUrl?: string | null;
                } | null;
                packageInfo: {
                    __typename?: 'ShippingPackageInfo';
                    items: Array<{ __typename?: 'ShippingPackageItem'; indexId: number; quantity: number }>;
                };
            }> | null;
            priceInfo: {
                __typename?: 'CommerceOrderPrice';
                amount: any;
                originalSubtotal: any;
                lineItemPrices: Array<{
                    __typename?: 'CommerceOrderLineItemPrice';
                    indexId: number;
                    originalSubtotal: any;
                    originalUnitPrice?: any | null;
                    subtotal: any;
                    unitPrice?: any | null;
                }>;
            };
            appliedDiscounts?: Array<{
                __typename?: 'CommerceOrderDiscount';
                amount: any;
                code?: string | null;
                items?: Array<{
                    __typename?: 'CommerceOrderLineItemDiscount';
                    indexId: number;
                    unitAmount?: any | null;
                    amount: any;
                }> | null;
            }> | null;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForPreviousPage?: number | null;
            itemIndexForNextPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            page: number;
            pagesTotal: number;
        };
    };
};

export type GetSubscriptionListQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetSubscriptionListQuery = {
    __typename?: 'Query';
    stackSubscriptions: {
        __typename?: 'PagedStackSubscriptions';
        items: Array<{ __typename?: 'StackSubscription'; status: StackSubscriptionStatus }>;
    };
};

export type SubmitFormMutationVariables = Exact<{
    identifier: Scalars['String']['input'];
    data: Scalars['JSON']['input'];
    emailAddress?: InputMaybe<Scalars['String']['input']>;
    userIdentifier?: InputMaybe<Scalars['String']['input']>;
}>;

export type SubmitFormMutation = {
    __typename?: 'Mutation';
    submitForm: { __typename?: 'FormUserData'; id: string; formId: string };
};

export type StackAffiliateProgramEnrollmentsPrivilegedQueryVariables = Exact<{
    pagination?: InputMaybe<PaginationInput>;
}>;

export type StackAffiliateProgramEnrollmentsPrivilegedQuery = {
    __typename?: 'Query';
    stackAffiliateProgramEnrollmentsPrivileged: {
        __typename?: 'PagedStackAffiliateEnrollments';
        items: Array<{
            __typename?: 'StackAffiliateProgramEnrollment';
            id: string;
            emailAddress: string;
            createdAt: any;
            creditReports: Array<{
                __typename?: 'StackAffiliateProgramCreditReport';
                amount: any;
                lastRefreshed: any;
                status: StackAffiliateProgramCreditStatus;
            }>;
            codes?: Array<{
                __typename?: 'StackAffiliateProgramCode';
                code: string;
                creditReports?: Array<{
                    __typename?: 'StackAffiliateProgramCreditReport';
                    lastRefreshed: any;
                    amount: any;
                    status: StackAffiliateProgramCreditStatus;
                }> | null;
            }> | null;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            page: number;
            pagesTotal: number;
        };
    };
};

export type AnalyticsCommerceOverviewQueryVariables = Exact<{
    input: AnalyticsOverviewInput;
}>;

export type AnalyticsCommerceOverviewQuery = { __typename?: 'Query'; analyticsCommerceOverview: any };

export type AnalyticsEngagementOverviewQueryVariables = Exact<{
    input: AnalyticsOverviewInput;
}>;

export type AnalyticsEngagementOverviewQuery = { __typename?: 'Query'; analyticsEngagementOverview: any };

export type AnalyticsSubscriptionOverviewQueryVariables = Exact<{
    input: AnalyticsOverviewInput;
}>;

export type AnalyticsSubscriptionOverviewQuery = { __typename?: 'Query'; analyticsSubscriptionOverview: any };

export type AnalyticsTopTierOverviewQueryVariables = Exact<{ [key: string]: never }>;

export type AnalyticsTopTierOverviewQuery = { __typename?: 'Query'; analyticsTopTierOverview: any };

export type GetPartnerLinkCodesQueryVariables = Exact<{
    pagination?: InputMaybe<PaginationInput>;
}>;

export type GetPartnerLinkCodesQuery = {
    __typename?: 'Query';
    stackAffiliateProgramPartnerLinkCodesPrivileged: {
        __typename?: 'PagedStackAffiliateProgramCodes';
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsTotal: number;
        };
        items: Array<{
            __typename?: 'StackAffiliateProgramCode';
            id: string;
            code: string;
            createdAt: any;
            enablePartnerLink: boolean;
            firstName?: string | null;
            lastName?: string | null;
            internalNote?: string | null;
            lastUsedAt?: any | null;
            partnerLinkUrl?: string | null;
            creditReports?: Array<{
                __typename?: 'StackAffiliateProgramCreditReport';
                amount: any;
                status: StackAffiliateProgramCreditStatus;
                lastRefreshed: any;
            }> | null;
            images?: Array<{
                __typename?: 'GqlMediaObject';
                url: string;
                type: MediaObjectType;
                variant?: string | null;
            }> | null;
        }>;
    };
};

export type SocialMediaPlatformSettingsQueryVariables = Exact<{
    platform: SocialMediaPlatform;
}>;

export type SocialMediaPlatformSettingsQuery = {
    __typename?: 'Query';
    socialMediaPlatformSettings: {
        __typename?: 'SocialMediaPlatformSettings';
        responseBotEnabled: boolean;
        responseSystemPrompt: string;
        responseModel?: string | null;
        responseTemperature?: number | null;
        lastPullAt?: any | null;
        additionalSettings?: any | null;
    };
};

export type UpdateSocialMediaPlatformSettingsMutationVariables = Exact<{
    input: UpdateSocialMediaPlatformSettingsInput;
}>;

export type UpdateSocialMediaPlatformSettingsMutation = {
    __typename?: 'Mutation';
    socialMediaPlatformSettingsUpdate: { __typename?: 'OperationResult'; success: boolean };
};

export type ApproveSocialResponseMutationVariables = Exact<{
    id: Scalars['String']['input'];
}>;

export type ApproveSocialResponseMutation = {
    __typename?: 'Mutation';
    socialResponseApprove: {
        __typename?: 'SocialResponse';
        id: string;
        text: string;
        status: SocialResponseStatus;
        postUrl?: string | null;
        platformPostId?: string | null;
        postedAt?: any | null;
        error?: string | null;
        metadata: any;
        model: string;
        modelProvider: SocialResponseAiModelProvider;
        generatedAt: any;
        createdAt: any;
        updatedAt: any;
        mention?: {
            __typename?: 'SocialMention';
            id: string;
            platform: SocialMediaPlatform;
            mentionPost?: { __typename?: 'SocialPost'; postedAt: any; postUrl: string; text: string } | null;
        } | null;
    };
};

export type RejectSocialResponseMutationVariables = Exact<{
    id: Scalars['String']['input'];
}>;

export type RejectSocialResponseMutation = {
    __typename?: 'Mutation';
    socialResponseReject: {
        __typename?: 'SocialResponse';
        id: string;
        text: string;
        status: SocialResponseStatus;
        postUrl?: string | null;
        platformPostId?: string | null;
        postedAt?: any | null;
        error?: string | null;
        metadata: any;
        model: string;
        modelProvider: SocialResponseAiModelProvider;
        generatedAt: any;
        createdAt: any;
        updatedAt: any;
        mention?: {
            __typename?: 'SocialMention';
            id: string;
            platform: SocialMediaPlatform;
            mentionPost?: { __typename?: 'SocialPost'; postedAt: any; postUrl: string; text: string } | null;
        } | null;
    };
};

export type UpdateSocialResponseMutationVariables = Exact<{
    input: UpdateSocialResponseInput;
}>;

export type UpdateSocialResponseMutation = {
    __typename?: 'Mutation';
    socialResponseUpdate: {
        __typename?: 'SocialResponse';
        id: string;
        text: string;
        status: SocialResponseStatus;
        postUrl?: string | null;
        platformPostId?: string | null;
        postedAt?: any | null;
        error?: string | null;
        metadata: any;
        model: string;
        modelProvider: SocialResponseAiModelProvider;
        generatedAt: any;
        createdAt: any;
        updatedAt: any;
        mention?: {
            __typename?: 'SocialMention';
            id: string;
            platform: SocialMediaPlatform;
            mentionPost?: { __typename?: 'SocialPost'; postedAt: any; postUrl: string; text: string } | null;
        } | null;
    };
};

export type GetSocialResponsesQueryVariables = Exact<{
    pagination: PaginationInput;
}>;

export type GetSocialResponsesQuery = {
    __typename?: 'Query';
    socialResponses: {
        __typename?: 'PagedSocialResponses';
        items: Array<{
            __typename?: 'SocialResponse';
            id: string;
            text: string;
            status: SocialResponseStatus;
            postUrl?: string | null;
            platformPostId?: string | null;
            postedAt?: any | null;
            error?: string | null;
            metadata: any;
            model: string;
            modelProvider: SocialResponseAiModelProvider;
            generatedAt: any;
            createdAt: any;
            updatedAt: any;
            mention?: {
                __typename?: 'SocialMention';
                id: string;
                platform: SocialMediaPlatform;
                mentionPost?: { __typename?: 'SocialPost'; postedAt: any; postUrl: string; text: string } | null;
            } | null;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForPreviousPage?: number | null;
            itemIndexForNextPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            pagesTotal: number;
            page: number;
        };
    };
};

export type ProductReviewDeletePrivilegedMutationVariables = Exact<{
    reviewIdentifier: Scalars['String']['input'];
}>;

export type ProductReviewDeletePrivilegedMutation = {
    __typename?: 'Mutation';
    productReviewDeletePrivilged: { __typename?: 'OperationResult'; success: boolean };
};

export type ProductReviewPrivilegedQueryVariables = Exact<{
    reviewIdentifier: Scalars['String']['input'];
}>;

export type ProductReviewPrivilegedQuery = {
    __typename?: 'Query';
    reviewPrivileged: {
        __typename?: 'ProductReview';
        id: string;
        identifier: string;
        productId: string;
        title: string;
        content: string;
        contentType: RichContentFormat;
        rate: number;
        reviewerEmailAddress: string;
        reviewerName: string;
        reviewerProfileId?: string | null;
        instagramUsername?: string | null;
        profileImageUseAllowed: boolean;
        visibility: ProductReviewVisibility;
        createdAt: any;
        updatedAt: any;
        attachments?: Array<{
            __typename?: 'ProductReviewAttachment';
            type: MediaObjectType;
            url: string;
            storedObjectId: string;
        }> | null;
        activities?: Array<{
            __typename?: 'ProductReviewActivityLog';
            createdAt: any;
            createdByAccountId?: string | null;
            createdByProfileId?: string | null;
            note?: string | null;
        }> | null;
    };
};

export type ProductReviewsPrivilegedQueryVariables = Exact<{
    pagination: PaginationInput;
    productNames?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;

export type ProductReviewsPrivilegedQuery = {
    __typename?: 'Query';
    reviewsPrivileged: {
        __typename?: 'PagedProductReview';
        items: Array<{
            __typename?: 'ProductReview';
            id: string;
            identifier: string;
            productId: string;
            title: string;
            content: string;
            contentType: RichContentFormat;
            rate: number;
            reviewerEmailAddress: string;
            reviewerName: string;
            reviewerProfileId?: string | null;
            instagramUsername?: string | null;
            profileImageUseAllowed: boolean;
            visibility: ProductReviewVisibility;
            location?: string | null;
            createdAt: any;
            updatedAt: any;
            attachments?: Array<{
                __typename?: 'ProductReviewAttachment';
                type: MediaObjectType;
                url: string;
                storedObjectId: string;
            }> | null;
            activities?: Array<{
                __typename?: 'ProductReviewActivityLog';
                createdAt: any;
                createdByAccountId?: string | null;
                createdByProfileId?: string | null;
                note?: string | null;
            }> | null;
        }>;
        pagination: {
            __typename?: 'Pagination';
            itemIndex: number;
            itemIndexForNextPage?: number | null;
            itemIndexForPreviousPage?: number | null;
            itemsPerPage: number;
            itemsTotal: number;
            page: number;
            pagesTotal: number;
        };
    };
};

export class TypedDocumentString<TResult, TVariables>
    extends String
    implements DocumentTypeDecoration<TResult, TVariables>
{
    __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
    private value: string;
    public __meta__?: Record<string, any> | undefined;

    constructor(value: string, __meta__?: Record<string, any> | undefined) {
        super(value);
        this.value = value;
        this.__meta__ = __meta__;
    }

    override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
        return this.value;
    }
}

export const QueryOrderPriceForProductDiscountDocument = new TypedDocumentString(`
    query QueryOrderPriceForProductDiscount($input: QueryCommerceOrderPriceInput!) {
  queryOrderPrice(input: $input) {
    appliedDiscounts {
      items {
        amount
      }
    }
    orderPrice {
      amount
      lineItemPrices {
        originalSubtotal
        subtotal
      }
      originalSubtotal
      subtotal
    }
  }
}
    `) as unknown as TypedDocumentString<
    QueryOrderPriceForProductDiscountQuery,
    QueryOrderPriceForProductDiscountQueryVariables
>;
export const QueryOrderPriceDocument = new TypedDocumentString(`
    query QueryOrderPrice($lineItems: [OrderLineItemInput!]!, $metadata: JSON, $emailAddress: String) {
  queryOrderPrice(
    input: {lineItems: $lineItems, metadata: $metadata, emailAddress: $emailAddress}
  ) {
    appliedDiscounts {
      amount
      code
    }
    orderPrice {
      amount
      originalSubtotal
      subtotal
    }
  }
}
    `) as unknown as TypedDocumentString<QueryOrderPriceQuery, QueryOrderPriceQueryVariables>;
export const StackAffiliateProgramCodeRemoveQueryDocument = new TypedDocumentString(`
    query StackAffiliateProgramCodeRemoveQuery {
  stackAffiliateProgramCodeRemove {
    success
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramCodeRemoveQueryQuery,
    StackAffiliateProgramCodeRemoveQueryQueryVariables
>;
export const StackSubscriptionByOrderIdentifierDocument = new TypedDocumentString(`
    query StackSubscriptionByOrderIdentifier($identifier: String!) {
  stackSubscriptionByOrderIdentifier(identifier: $identifier) {
    identifier
    status
    title
    nextBillingAt
    productVariantId
    quantity
    shippingAddress {
      firstName
      lastName
    }
    paymentMethodExpiresAt
    paymentMethodExpiringDays
    scheduleSource
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionByOrderIdentifierQuery,
    StackSubscriptionByOrderIdentifierQueryVariables
>;
export const StackAffiliateProgramCreditReportDocument = new TypedDocumentString(`
    query StackAffiliateProgramCreditReport($input: StackAffiliateProgramDashboardDataPointsInput!) {
  stackAffiliateProgramCreditReportsForDashboard(input: $input) {
    amount
    dateLabel
    newUser
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramCreditReportQuery,
    StackAffiliateProgramCreditReportQueryVariables
>;
export const GetAffiliateCreditReportsDocument = new TypedDocumentString(`
    query GetAffiliateCreditReports {
  stackAffiliateProgramEnrollment {
    creditReports {
      amount
      status
    }
  }
}
    `) as unknown as TypedDocumentString<GetAffiliateCreditReportsQuery, GetAffiliateCreditReportsQueryVariables>;
export const GetAffiliateTransactionsDocument = new TypedDocumentString(`
    query GetAffiliateTransactions($pagination: PaginationInput!) {
  stackAffiliateProgramCredits(pagination: $pagination) {
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsTotal
    }
    items {
      code
      amount
      status
      newUser
      updatedAt
      createdAt
    }
  }
}
    `) as unknown as TypedDocumentString<GetAffiliateTransactionsQuery, GetAffiliateTransactionsQueryVariables>;
export const AffiliateNotificationSettingsDocument = new TypedDocumentString(`
    query AffiliateNotificationSettings {
  stackAffiliateProgramEnrollment {
    notificationSettings {
      enableDailySummaryEmail
      enableMonthlySummaryEmail
      enableWeeklySummaryEmail
      enablePaymentEmail
    }
  }
}
    `) as unknown as TypedDocumentString<
    AffiliateNotificationSettingsQuery,
    AffiliateNotificationSettingsQueryVariables
>;
export const UpdateAffiliateNotificationsDocument = new TypedDocumentString(`
    mutation UpdateAffiliateNotifications($notificationSettings: StackAffiliateProgramNotificationSettingsInput = {enableDailySummaryEmail: false, enableMonthlySummaryEmail: false, enableWeeklySummaryEmail: false}) {
  stackAffiliateProgramEnrollmentUpdate(
    notificationSettings: $notificationSettings
  ) {
    notificationSettings {
      enableDailySummaryEmail
      enableMonthlySummaryEmail
      enableWeeklySummaryEmail
    }
  }
}
    `) as unknown as TypedDocumentString<
    UpdateAffiliateNotificationsMutation,
    UpdateAffiliateNotificationsMutationVariables
>;
export const SendAffiliateCodeViaEmailDocument = new TypedDocumentString(`
    query SendAffiliateCodeViaEmail($code: String!, $emailAddress: String!) {
  stackAffiliateProgramCodeInvite(code: $code, emailAddress: $emailAddress) {
    success
  }
}
    `) as unknown as TypedDocumentString<SendAffiliateCodeViaEmailQuery, SendAffiliateCodeViaEmailQueryVariables>;
export const StackAffiliateProgramEnrollmentCodesDocument = new TypedDocumentString(`
    query StackAffiliateProgramEnrollmentCodes {
  stackAffiliateProgramEnrollment {
    codes {
      code
      enablePartnerLink
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramEnrollmentCodesQuery,
    StackAffiliateProgramEnrollmentCodesQueryVariables
>;
export const ContactListsDocument = new TypedDocumentString(`
    query ContactLists($pagination: PaginationInput! = {itemsPerPage: 100}) {
  contactLists(pagination: $pagination) {
    items {
      id
      identifier
      title
      description
      userEnrolled
    }
  }
}
    `) as unknown as TypedDocumentString<ContactListsQuery, ContactListsQueryVariables>;
export const GetActiveSubscriptionListDocument = new TypedDocumentString(`
    query GetActiveSubscriptionList($pagination: PaginationInput!) {
  stackSubscriptions(pagination: $pagination) {
    items {
      identifier
      status
      title
      nextBillingAt
      productVariantId
      quantity
      shippingAddress {
        firstName
        lastName
      }
      paymentMethodExpiresAt
      paymentMethodExpiringDays
    }
  }
}
    `) as unknown as TypedDocumentString<GetActiveSubscriptionListQuery, GetActiveSubscriptionListQueryVariables>;
export const GetCancelledSubscriptionListDocument = new TypedDocumentString(`
    query GetCancelledSubscriptionList($pagination: PaginationInput!) {
  stackSubscriptions(pagination: $pagination) {
    items {
      identifier
      status
      title
      nextBillingAt
      productVariantId
      quantity
      shippingAddress {
        firstName
        lastName
      }
    }
  }
}
    `) as unknown as TypedDocumentString<GetCancelledSubscriptionListQuery, GetCancelledSubscriptionListQueryVariables>;
export const GetPausedSubscriptionListDocument = new TypedDocumentString(`
    query GetPausedSubscriptionList($pagination: PaginationInput!) {
  stackSubscriptions(pagination: $pagination) {
    items {
      identifier
      status
      title
      nextBillingAt
      productVariantId
      quantity
      shippingAddress {
        firstName
        lastName
      }
    }
  }
}
    `) as unknown as TypedDocumentString<GetPausedSubscriptionListQuery, GetPausedSubscriptionListQueryVariables>;
export const GetSubscriptionByIdDocument = new TypedDocumentString(`
    query GetSubscriptionById($identifier: String!) {
  stackSubscription(identifier: $identifier) {
    title
    identifier
    status
    paymentMethod {
      last4
      cardType
      expirationMonth
      expirationYear
    }
    cancelledAt
    pausedAt
    shippingAddress {
      firstName
      lastName
      line1
      line2
      city
      state
      postalCode
      phoneNumber
    }
    nextBillingAt
    scheduleSource
    quantity
    productVariantId
  }
}
    `) as unknown as TypedDocumentString<GetSubscriptionByIdQuery, GetSubscriptionByIdQueryVariables>;
export const CancelSubscriptionDocument = new TypedDocumentString(`
    mutation CancelSubscription($identifier: String!, $reason: String) {
  stackSubscriptionCancel(input: {identifier: $identifier, reason: $reason}) {
    status
  }
}
    `) as unknown as TypedDocumentString<CancelSubscriptionMutation, CancelSubscriptionMutationVariables>;
export const StackSubscriptionSendAnotherBoxDocument = new TypedDocumentString(`
    mutation StackSubscriptionSendAnotherBox($identifier: String!) {
  stackSubscriptionSendAnotherBox(identifier: $identifier) {
    id
    identifier
    status
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionSendAnotherBoxMutation,
    StackSubscriptionSendAnotherBoxMutationVariables
>;
export const StackSubscriptionOrderHistoryDocument = new TypedDocumentString(`
    query StackSubscriptionOrderHistory($subscriptionIdentifier: String!, $pagination: PaginationInput!) {
  stackSubscriptionOrderHistory(
    pagination: $pagination
    subscriptionIdentifier: $subscriptionIdentifier
  ) {
    items {
      identifier
      status
      fulfillmentStatus
      payment {
        amount
      }
      createdAt
    }
    pagination {
      itemIndex
      itemsTotal
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionOrderHistoryQuery,
    StackSubscriptionOrderHistoryQueryVariables
>;
export const PauseSubscriptionDocument = new TypedDocumentString(`
    mutation PauseSubscription($input: StackSubscriptionTogglePauseInput!) {
  stackSubscriptionTogglePause(input: $input) {
    status
  }
}
    `) as unknown as TypedDocumentString<PauseSubscriptionMutation, PauseSubscriptionMutationVariables>;
export const UpdateSubscriptionScheduleDocument = new TypedDocumentString(`
    mutation UpdateSubscriptionSchedule($input: StackSubscriptionScheduleInput!) {
  stackSubscriptionSchedule(input: $input) {
    nextBillingAt
  }
}
    `) as unknown as TypedDocumentString<
    UpdateSubscriptionScheduleMutation,
    UpdateSubscriptionScheduleMutationVariables
>;
export const StripePaymentCreateSetupIntentDocument = new TypedDocumentString(`
    mutation StripePaymentCreateSetupIntent {
  stripePaymentCreateSetupIntent {
    clientSecret
  }
}
    `) as unknown as TypedDocumentString<
    StripePaymentCreateSetupIntentMutation,
    StripePaymentCreateSetupIntentMutationVariables
>;
export const StackSubscriptionUpdateBillingInfoDocument = new TypedDocumentString(`
    mutation StackSubscriptionUpdateBillingInfo($input: StackSubscriptionUpdateBillingInfoInput!) {
  stackSubscriptionUpdateBillingInfo(input: $input) {
    identifier
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionUpdateBillingInfoMutation,
    StackSubscriptionUpdateBillingInfoMutationVariables
>;
export const StackSubscriptionUpdateShippingInfoDocument = new TypedDocumentString(`
    mutation StackSubscriptionUpdateShippingInfo($shippingAddress: StreetAddressInput!, $identifier: String!) {
  stackSubscriptionUpdateShippingInfo(
    input: {identifier: $identifier, shippingAddress: $shippingAddress}
  ) {
    shippingAddress {
      city
      country
      firstName
      lastName
      line1
      line2
      phoneNumber
      postalCode
      state
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionUpdateShippingInfoMutation,
    StackSubscriptionUpdateShippingInfoMutationVariables
>;
export const UpdateSubscriptionNameDocument = new TypedDocumentString(`
    mutation UpdateSubscriptionName($identifier: String!, $title: String!) {
  stackSubscriptionUpdateTitle(identifier: $identifier, title: $title) {
    identifier
  }
}
    `) as unknown as TypedDocumentString<UpdateSubscriptionNameMutation, UpdateSubscriptionNameMutationVariables>;
export const ProfileSupportTicketsDocument = new TypedDocumentString(`
    query ProfileSupportTickets($openTicketsIndex: Int!, $closedTicketsIndex: Int!) {
  openTickets: supportTickets(
    pagination: {itemIndex: $openTicketsIndex, itemsPerPage: 10}
  ) {
    items {
      id
      identifier
      status
      type
      title
      description
      userEmailAddress
      createdAt
      updatedAt
      comments {
        id
        source
        visibility
        content
        contentType
        createdAt
      }
    }
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsPerPage
      itemsTotal
      page
      pagesTotal
    }
  }
  closedTickets: supportTickets(
    pagination: {itemIndex: $closedTicketsIndex, itemsPerPage: 10}
  ) {
    items {
      id
      identifier
      status
      type
      title
      description
      userEmailAddress
      createdAt
      updatedAt
      comments {
        id
        source
        visibility
        content
        contentType
        createdAt
      }
    }
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsPerPage
      itemsTotal
      page
      pagesTotal
    }
  }
}
    `) as unknown as TypedDocumentString<ProfileSupportTicketsQuery, ProfileSupportTicketsQueryVariables>;
export const StackAffiliateProgramEnrollmentDocument = new TypedDocumentString(`
    query StackAffiliateProgramEnrollment {
  stackAffiliateProgramEnrollment {
    creditReports {
      amount
      status
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramEnrollmentQuery,
    StackAffiliateProgramEnrollmentQueryVariables
>;
export const FormDocument = new TypedDocumentString(`
    query Form($identifier: String!) {
  form(identifier: $identifier) {
    identifier
    title
    description
    status
    components {
      ... on FormComponentDataCheckbox {
        id
        position
        section
        type
        title
        description
        required
        options
        maxSelections
      }
      ... on FormComponentDataCheckboxGrid {
        id
        position
        section
        type
        title
        description
        required
        columns
        rows
        maxSelectionsPerRow
        allowEmpty
      }
      ... on FormComponentDataDate {
        id
        position
        section
        type
        title
        description
        required
        initialDate
        minDate
        maxDate
      }
      ... on FormComponentDataDropdown {
        id
        position
        section
        type
        title
        description
        required
        options
        placeholder
        defaultOption
      }
      ... on FormComponentDataLinearScale {
        id
        position
        section
        type
        title
        description
        required
        scaleMin: min
        scaleMax: max
        step
        leftLabel
        rightLabel
      }
      ... on FormComponentDataMultipleChoice {
        id
        position
        section
        type
        title
        description
        required
        options
        defaultOption
      }
      ... on FormComponentDataMultipleChoiceGrid {
        id
        position
        section
        type
        title
        description
        required
        columns
        rows
      }
      ... on FormComponentDataNumber {
        id
        position
        section
        type
        title
        description
        required
        allowFloat
        numberMin: min
        numberMax: max
      }
      ... on FormComponentDataParagraph {
        id
        position
        section
        type
        title
        description
        required
        placeholder
      }
      ... on FormComponentDataRating {
        id
        position
        section
        type
        title
        description
        required
        icon
        max
        allowHalf
        allowZero
      }
      ... on FormComponentDataSectionHeader {
        id
        position
        section
        type
        title
        description
        required
      }
      ... on FormComponentDataShortAnswer {
        id
        position
        section
        type
        title
        description
        required
        placeholder
      }
      ... on FormComponentDataTime {
        id
        position
        section
        type
        title
        description
        required
        initialTime
        minTime
        maxTime
        allowSeconds
        ampm
      }
      ... on FormComponentDataTitleAndDescription {
        id
        position
        section
        type
        title
        description
        required
      }
      ... on FormComponentDataHeight {
        id
        position
        section
        type
        title
        description
        required
      }
      ... on FormComponentDataWeight {
        id
        position
        section
        type
        title
        description
        required
      }
    }
  }
}
    `) as unknown as TypedDocumentString<FormQuery, FormQueryVariables>;
export const PrincipleLastReviewedDocument = new TypedDocumentString(`
    query PrincipleLastReviewed {
  principleLastReviewed {
    id
    identifier
    slug
    title
    metadata
  }
}
    `) as unknown as TypedDocumentString<PrincipleLastReviewedQuery, PrincipleLastReviewedQueryVariables>;
export const PrincipleMagicDiceDocument = new TypedDocumentString(`
    query PrincipleMagicDice {
  principleMagicDice {
    id
    identifier
    slug
    title
    metadata
  }
}
    `) as unknown as TypedDocumentString<PrincipleMagicDiceQuery, PrincipleMagicDiceQueryVariables>;
export const PrincipleDocument = new TypedDocumentString(`
    query Principle($principleNumber: Int!) {
  principle(principleNumber: $principleNumber) {
    id
    identifier
    slug
    status
    title
    createdByProfileId
    createdByProfile {
      displayName
      username
      images {
        url
        type
        variant
      }
    }
    content
    description
    reactions {
      content
      count
      reacted
    }
    upvoteCount
    downvoteCount
    voteType
    reportedCount
    reportStatus
    metadata
    updatedAt
    createdAt
  }
}
    `) as unknown as TypedDocumentString<PrincipleQuery, PrincipleQueryVariables>;
export const PrincipleReviewCreateDocument = new TypedDocumentString(`
    mutation PrincipleReviewCreate($id: String!) {
  principleReviewCreate(id: $id) {
    id
    createdAt
  }
}
    `) as unknown as TypedDocumentString<PrincipleReviewCreateMutation, PrincipleReviewCreateMutationVariables>;
export const PrincipleReviewsDocument = new TypedDocumentString(`
    query PrincipleReviews($pagination: PaginationInput!) {
  principleReviews(pagination: $pagination) {
    pagination {
      itemIndex
      itemIndexForPreviousPage
      itemIndexForNextPage
      itemsPerPage
      itemsTotal
      pagesTotal
      page
    }
    items {
      principle {
        id
        title
        slug
        metadata
      }
      createdAt
    }
  }
}
    `) as unknown as TypedDocumentString<PrincipleReviewsQuery, PrincipleReviewsQueryVariables>;
export const StackAffiliateProgramCodeDocument = new TypedDocumentString(`
    query StackAffiliateProgramCode($code: String!, $isPartnerLink: Boolean!, $emailAddress: String) {
  stackAffiliateProgramCode(
    code: $code
    isPartnerLink: $isPartnerLink
    emailAddress: $emailAddress
  ) {
    code
    codeImageUrl
    firstName
    lastName
    codeUsed
    discountEligible
  }
}
    `) as unknown as TypedDocumentString<StackAffiliateProgramCodeQuery, StackAffiliateProgramCodeQueryVariables>;
export const StackAffiliateProgramCodeRemoveProfileImageDocument = new TypedDocumentString(`
    query StackAffiliateProgramCodeRemoveProfileImage($code: String!) {
  stackAffiliateProgramCodeRemoveProfileImage(code: $code) {
    success
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramCodeRemoveProfileImageQuery,
    StackAffiliateProgramCodeRemoveProfileImageQueryVariables
>;
export const StackAffiliateProgramEnrollmentAddCodePrivilegedDocument = new TypedDocumentString(`
    mutation StackAffiliateProgramEnrollmentAddCodePrivileged($input: StackAffiliateProgramCodeCreateInput!) {
  stackAffiliateProgramEnrollmentAddCodePrivileged(input: $input) {
    id
    firstName
    lastName
    code
    internalNote
    partnerLinkUrl
    enablePartnerLink
    codeUrl
    createdAt
    totalActiveEarnings
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramEnrollmentAddCodePrivilegedMutation,
    StackAffiliateProgramEnrollmentAddCodePrivilegedMutationVariables
>;
export const StackAffiliateProgramEnrollmentDeleteCodePrivilegedDocument = new TypedDocumentString(`
    mutation StackAffiliateProgramEnrollmentDeleteCodePrivileged($code: String!, $reason: String) {
  stackAffiliateProgramEnrollmentDeleteCodePrivileged(
    code: $code
    reason: $reason
  ) {
    success
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramEnrollmentDeleteCodePrivilegedMutation,
    StackAffiliateProgramEnrollmentDeleteCodePrivilegedMutationVariables
>;
export const CommerceCheckoutSessionCreateDirectDocument = new TypedDocumentString(`
    mutation CommerceCheckoutSessionCreateDirect($input: CommerceCheckoutSessionCreateDirectInput!) {
  commerceCheckoutSessionCreateDirect(input: $input) {
    id
    externalMetadata
    createdAt
  }
}
    `) as unknown as TypedDocumentString<
    CommerceCheckoutSessionCreateDirectMutation,
    CommerceCheckoutSessionCreateDirectMutationVariables
>;
export const PhiCheckoutSessionCreateDocument = new TypedDocumentString(`
    mutation PhiCheckoutSessionCreate($input: CommerceCheckoutSessionCreateDirectInput!) {
  phiCheckoutSessionCreate(input: $input) {
    id
    externalMetadata
    createdAt
  }
}
    `) as unknown as TypedDocumentString<PhiCheckoutSessionCreateMutation, PhiCheckoutSessionCreateMutationVariables>;
export const StackSubscriptionCancelPrivilegedDocument = new TypedDocumentString(`
    mutation StackSubscriptionCancelPrivileged($input: StackSubscriptionCancelInput!) {
  stackSubscriptionCancelPrivileged(input: $input) {
    id
    identifier
    status
    cancelledAt
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionCancelPrivilegedMutation,
    StackSubscriptionCancelPrivilegedMutationVariables
>;
export const StackSubscriptionTogglePausePrivilegedDocument = new TypedDocumentString(`
    mutation StackSubscriptionTogglePausePrivileged($input: StackSubscriptionTogglePauseInput!) {
  stackSubscriptionTogglePausePrivileged(input: $input) {
    id
    identifier
    status
    pausedAt
    nextBillingAt
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionTogglePausePrivilegedMutation,
    StackSubscriptionTogglePausePrivilegedMutationVariables
>;
export const StackSubscriptionSchedulePrivilegedDocument = new TypedDocumentString(`
    mutation StackSubscriptionSchedulePrivileged($input: StackSubscriptionScheduleInput!) {
  stackSubscriptionSchedulePrivileged(input: $input) {
    id
    identifier
    nextBillingAt
    updatedAt
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionSchedulePrivilegedMutation,
    StackSubscriptionSchedulePrivilegedMutationVariables
>;
export const CommerceOrdersPrivilegedDocument = new TypedDocumentString(`
    query CommerceOrdersPrivileged($pagination: PaginationInput!) {
  commerceOrdersPrivileged(pagination: $pagination) {
    items {
      createdAt
      emailAddress
      fulfillmentSource
      fulfillmentStatus
      id
      identifier
      lineItems {
        createdAt
        id
        indexId
        productVariantId
        quantity
        status
        updatedAt
      }
      metadata
      payment {
        amount
        authorizedAt
        cancelledAt
        capturedAt
        confirmedAt
        createdAt
        currencyCode
        externalReferenceId
        id
        paymentMethod {
          externalResourceId
          paymentProcessorType
          type
          billingAddress {
            city
            company
            country
            firstName
            lastName
            line1
            line2
            postalCode
            state
            phoneNumber
          }
          cardType
          expirationMonth
          expirationYear
          last4
        }
        paymentProcessorType
        status
        updatedAt
      }
      paymentStatus
      priceInfo {
        amount
        currencyCode
        lineItemPrices {
          indexId
          originalSubtotal
          subtotal
        }
        originalSubtotal
        shippingRate {
          amount
          originalAmount
        }
        subtotal
        tax {
          shipping
          total
        }
      }
      shipments {
        cancelledAt
        createdAt
        createdByAccountId
        createdByProfileId
        deliveredAt
        deliveryStatus
        id
        orderIndexId
        label {
          carrier
          serviceType
          trackingNumber
          trackingUrl
        }
        shippedAt
        source
        status
        toAddress {
          city
          company
          country
          firstName
          lastName
          line1
          line2
          phoneNumber
          state
          postalCode
        }
        updatedAt
        updatedByAccountId
        updatedByProfileId
      }
      shippingInfo {
        shippingAddress {
          city
          country
          company
          lastName
          firstName
          line1
          line2
          phoneNumber
          postalCode
          state
        }
      }
      source
      status
      updatedAt
    }
    pagination {
      itemsTotal
      itemsPerPage
      page
      pagesTotal
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
    }
  }
}
    `) as unknown as TypedDocumentString<CommerceOrdersPrivilegedQuery, CommerceOrdersPrivilegedQueryVariables>;
export const StackSubscriptionOrderHistoryPrivilegedDocument = new TypedDocumentString(`
    query StackSubscriptionOrderHistoryPrivileged($subscriptionIdentifier: String!, $pagination: PaginationInput!) {
  stackSubscriptionOrderHistoryPrivileged(
    pagination: $pagination
    subscriptionIdentifier: $subscriptionIdentifier
  ) {
    items {
      identifier
      status
      fulfillmentStatus
      payment {
        amount
      }
      createdAt
    }
    pagination {
      itemIndex
      itemsTotal
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackSubscriptionOrderHistoryPrivilegedQuery,
    StackSubscriptionOrderHistoryPrivilegedQueryVariables
>;
export const StackSubscriptionsPrivilegedDocument = new TypedDocumentString(`
    query StackSubscriptionsPrivileged($emailAddress: String, $identifier: String) {
  stackSubscriptionPrivileged(
    emailAddress: $emailAddress
    identifier: $identifier
  ) {
    id
    identifier
    emailAddress
    status
    createdAt
    updatedAt
    cancelledAt
    pausedAt
    nextBillingAt
    productVariantId
    quantity
    title
    scheduleSource
    currentOrderIds
    paymentMethod {
      externalResourceId
      paymentProcessorType
      type
      cardType
      expirationMonth
      expirationYear
      last4
      billingAddress {
        city
        country
        firstName
        lastName
        line1
        line2
        postalCode
        state
        phoneNumber
      }
    }
    paymentMethodExpiresAt
    paymentMethodExpiringDays
    shippingAddress {
      city
      country
      company
      firstName
      lastName
      line1
      line2
      phoneNumber
      postalCode
      state
    }
    statusRecords {
      description
      status
      timestamp
    }
  }
}
    `) as unknown as TypedDocumentString<StackSubscriptionsPrivilegedQuery, StackSubscriptionsPrivilegedQueryVariables>;
export const CommerceOrderDocument = new TypedDocumentString(`
    query CommerceOrder($orderIdentifier: String!) {
  commerceOrder(identifier: $orderIdentifier) {
    ... on CommerceOrder {
      identifier
      status
      paymentStatus
      fulfillmentStatus
      emailAddress
      lineItems {
        id
        indexId
        status
        productVariantId
        quantity
        updatedAt
        createdAt
      }
      shipments {
        id
        orderIndexId
        status
        label {
          carrier
          serviceType
          trackingNumber
          trackingUrl
        }
        packageInfo {
          items {
            indexId
            quantity
          }
        }
        shippedAt
        deliveredAt
        cancelledAt
        updatedAt
        createdAt
      }
      shippingInfo {
        shippingAddress {
          firstName
          lastName
          company
          phoneNumber
          line1
          line2
          city
          state
          postalCode
          country
        }
      }
      payment {
        paymentMethod {
          billingAddress {
            firstName
            lastName
            company
            phoneNumber
            line1
            line2
            city
            state
            postalCode
            country
          }
          type
          last4
          cardType
        }
      }
      priceInfo {
        currencyCode
        originalSubtotal
        shippingRate {
          originalAmount
          amount
        }
        tax {
          shipping
          total
        }
        subtotal
        amount
        lineItemPrices {
          indexId
          originalSubtotal
          originalUnitPrice
          subtotal
          unitPrice
        }
      }
      createdAt
      appliedDiscounts {
        amount
        code
        items {
          indexId
          unitAmount
          amount
        }
      }
    }
    ... on PublicCommerceOrder {
      identifier
      status
      paymentStatus
      fulfillmentStatus
      lineItems {
        id
        indexId
        status
        productVariantId
        quantity
      }
      shipments {
        orderIndexId
        status
        label {
          carrier
          serviceType
          trackingNumber
          trackingUrl
        }
        packageInfo {
          items {
            indexId
            quantity
          }
        }
        shippedAt
        deliveredAt
        cancelledAt
      }
      priceInfo {
        currencyCode
        originalSubtotal
        shippingRate {
          originalAmount
          amount
        }
        tax {
          shipping
          total
        }
        subtotal
        amount
        lineItemPrices {
          indexId
          originalSubtotal
          originalUnitPrice
          subtotal
          unitPrice
        }
      }
      appliedDiscounts {
        amount
        code
        items {
          indexId
          unitAmount
          amount
        }
      }
      createdAt
    }
  }
}
    `) as unknown as TypedDocumentString<CommerceOrderQuery, CommerceOrderQueryVariables>;
export const CommerceOrdersByCheckoutSessionDocument = new TypedDocumentString(`
    query CommerceOrdersByCheckoutSession($checkoutSessionId: String!) {
  commerceOrdersByCheckoutSession(checkoutSessionId: $checkoutSessionId) {
    ... on CommerceOrder {
      identifier
      status
      paymentStatus
      fulfillmentStatus
      emailAddress
      shipments {
        status
        shippedAt
        deliveredAt
        cancelledAt
      }
      lineItems {
        id
        indexId
        status
        productVariantId
        quantity
      }
      shippingInfo {
        shippingAddress {
          firstName
          lastName
          company
          phoneNumber
          line1
          line2
          city
          state
          postalCode
          country
        }
      }
      payment {
        paymentMethod {
          billingAddress {
            firstName
            lastName
            company
            phoneNumber
            line1
            line2
            city
            state
            postalCode
            country
          }
          type
          last4
          cardType
        }
      }
      priceInfo {
        currencyCode
        originalSubtotal
        shippingRate {
          originalAmount
          amount
        }
        tax {
          shipping
          total
        }
        subtotal
        amount
      }
      appliedDiscounts {
        amount
        code
        items {
          indexId
          unitAmount
          amount
        }
      }
      createdAt
    }
    ... on PublicCommerceOrder {
      identifier
      status
      paymentStatus
      fulfillmentStatus
      shipments {
        status
        shippedAt
        deliveredAt
        cancelledAt
      }
      lineItems {
        id
        indexId
        status
        productVariantId
        quantity
      }
      priceInfo {
        currencyCode
        originalSubtotal
        shippingRate {
          originalAmount
          amount
        }
        tax {
          shipping
          total
        }
        subtotal
        amount
      }
      appliedDiscounts {
        amount
        code
        items {
          indexId
          unitAmount
          amount
        }
      }
      createdAt
    }
  }
}
    `) as unknown as TypedDocumentString<
    CommerceOrdersByCheckoutSessionQuery,
    CommerceOrdersByCheckoutSessionQueryVariables
>;
export const CommerceOrdersDocument = new TypedDocumentString(`
    query CommerceOrders($pagination: PaginationInput!) {
  commerceOrders(pagination: $pagination) {
    items {
      id
      identifier
      status
      paymentStatus
      fulfillmentStatus
      lineItems {
        id
        indexId
        status
        productVariantId
        quantity
      }
      shipments {
        id
        orderIndexId
        status
        label {
          carrier
          serviceType
          trackingNumber
          trackingUrl
        }
        packageInfo {
          items {
            indexId
            quantity
          }
        }
        shippedAt
        deliveredAt
        cancelledAt
      }
      priceInfo {
        amount
        originalSubtotal
        lineItemPrices {
          indexId
          originalSubtotal
          originalUnitPrice
          subtotal
          unitPrice
        }
      }
      appliedDiscounts {
        amount
        code
        items {
          indexId
          unitAmount
          amount
        }
      }
      updatedAt
      createdAt
    }
    pagination {
      itemIndex
      itemIndexForPreviousPage
      itemIndexForNextPage
      itemsPerPage
      itemsTotal
      page
      pagesTotal
    }
  }
}
    `) as unknown as TypedDocumentString<CommerceOrdersQuery, CommerceOrdersQueryVariables>;
export const GetSubscriptionListDocument = new TypedDocumentString(`
    query GetSubscriptionList($pagination: PaginationInput!) {
  stackSubscriptions(pagination: $pagination) {
    items {
      status
    }
  }
}
    `) as unknown as TypedDocumentString<GetSubscriptionListQuery, GetSubscriptionListQueryVariables>;
export const SubmitFormDocument = new TypedDocumentString(`
    mutation SubmitForm($identifier: String!, $data: JSON!, $emailAddress: String, $userIdentifier: String) {
  submitForm(
    identifier: $identifier
    data: $data
    emailAddress: $emailAddress
    userIdentifier: $userIdentifier
  ) {
    id
    formId
  }
}
    `) as unknown as TypedDocumentString<SubmitFormMutation, SubmitFormMutationVariables>;
export const StackAffiliateProgramEnrollmentsPrivilegedDocument = new TypedDocumentString(`
    query StackAffiliateProgramEnrollmentsPrivileged($pagination: PaginationInput = {itemsPerPage: 10, itemIndex: 0}) {
  stackAffiliateProgramEnrollmentsPrivileged(pagination: $pagination) {
    items {
      id
      emailAddress
      createdAt
      creditReports {
        amount
        lastRefreshed
        status
      }
      codes {
        code
        creditReports {
          lastRefreshed
          amount
          status
        }
      }
    }
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsPerPage
      itemsTotal
      page
      pagesTotal
    }
  }
}
    `) as unknown as TypedDocumentString<
    StackAffiliateProgramEnrollmentsPrivilegedQuery,
    StackAffiliateProgramEnrollmentsPrivilegedQueryVariables
>;
export const AnalyticsCommerceOverviewDocument = new TypedDocumentString(`
    query AnalyticsCommerceOverview($input: AnalyticsOverviewInput!) {
  analyticsCommerceOverview(input: $input)
}
    `) as unknown as TypedDocumentString<AnalyticsCommerceOverviewQuery, AnalyticsCommerceOverviewQueryVariables>;
export const AnalyticsEngagementOverviewDocument = new TypedDocumentString(`
    query AnalyticsEngagementOverview($input: AnalyticsOverviewInput!) {
  analyticsEngagementOverview(input: $input)
}
    `) as unknown as TypedDocumentString<AnalyticsEngagementOverviewQuery, AnalyticsEngagementOverviewQueryVariables>;
export const AnalyticsSubscriptionOverviewDocument = new TypedDocumentString(`
    query AnalyticsSubscriptionOverview($input: AnalyticsOverviewInput!) {
  analyticsSubscriptionOverview(input: $input)
}
    `) as unknown as TypedDocumentString<
    AnalyticsSubscriptionOverviewQuery,
    AnalyticsSubscriptionOverviewQueryVariables
>;
export const AnalyticsTopTierOverviewDocument = new TypedDocumentString(`
    query AnalyticsTopTierOverview {
  analyticsTopTierOverview
}
    `) as unknown as TypedDocumentString<AnalyticsTopTierOverviewQuery, AnalyticsTopTierOverviewQueryVariables>;
export const GetPartnerLinkCodesDocument = new TypedDocumentString(`
    query GetPartnerLinkCodes($pagination: PaginationInput = {itemsPerPage: 50}) {
  stackAffiliateProgramPartnerLinkCodesPrivileged(pagination: $pagination) {
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsTotal
    }
    items {
      id
      code
      createdAt
      enablePartnerLink
      firstName
      lastName
      internalNote
      lastUsedAt
      partnerLinkUrl
      creditReports {
        amount
        status
        lastRefreshed
      }
      images {
        url
        type
        variant
      }
    }
  }
}
    `) as unknown as TypedDocumentString<GetPartnerLinkCodesQuery, GetPartnerLinkCodesQueryVariables>;
export const SocialMediaPlatformSettingsDocument = new TypedDocumentString(`
    query SocialMediaPlatformSettings($platform: SocialMediaPlatform!) {
  socialMediaPlatformSettings(platform: $platform) {
    responseBotEnabled
    responseSystemPrompt
    responseModel
    responseTemperature
    lastPullAt
    additionalSettings
  }
}
    `) as unknown as TypedDocumentString<SocialMediaPlatformSettingsQuery, SocialMediaPlatformSettingsQueryVariables>;
export const UpdateSocialMediaPlatformSettingsDocument = new TypedDocumentString(`
    mutation UpdateSocialMediaPlatformSettings($input: UpdateSocialMediaPlatformSettingsInput!) {
  socialMediaPlatformSettingsUpdate(input: $input) {
    success
  }
}
    `) as unknown as TypedDocumentString<
    UpdateSocialMediaPlatformSettingsMutation,
    UpdateSocialMediaPlatformSettingsMutationVariables
>;
export const ApproveSocialResponseDocument = new TypedDocumentString(`
    mutation ApproveSocialResponse($id: String!) {
  socialResponseApprove(id: $id) {
    id
    text
    status
    postUrl
    platformPostId
    postedAt
    error
    metadata
    model
    modelProvider
    generatedAt
    createdAt
    updatedAt
    mention {
      id
      platform
      mentionPost {
        postedAt
        postUrl
        text
      }
    }
  }
}
    `) as unknown as TypedDocumentString<ApproveSocialResponseMutation, ApproveSocialResponseMutationVariables>;
export const RejectSocialResponseDocument = new TypedDocumentString(`
    mutation RejectSocialResponse($id: String!) {
  socialResponseReject(id: $id) {
    id
    text
    status
    postUrl
    platformPostId
    postedAt
    error
    metadata
    model
    modelProvider
    generatedAt
    createdAt
    updatedAt
    mention {
      id
      platform
      mentionPost {
        postedAt
        postUrl
        text
      }
    }
  }
}
    `) as unknown as TypedDocumentString<RejectSocialResponseMutation, RejectSocialResponseMutationVariables>;
export const UpdateSocialResponseDocument = new TypedDocumentString(`
    mutation UpdateSocialResponse($input: UpdateSocialResponseInput!) {
  socialResponseUpdate(input: $input) {
    id
    text
    status
    postUrl
    platformPostId
    postedAt
    error
    metadata
    model
    modelProvider
    generatedAt
    createdAt
    updatedAt
    mention {
      id
      platform
      mentionPost {
        postedAt
        postUrl
        text
      }
    }
  }
}
    `) as unknown as TypedDocumentString<UpdateSocialResponseMutation, UpdateSocialResponseMutationVariables>;
export const GetSocialResponsesDocument = new TypedDocumentString(`
    query GetSocialResponses($pagination: PaginationInput!) {
  socialResponses(pagination: $pagination) {
    items {
      id
      text
      status
      postUrl
      platformPostId
      postedAt
      error
      metadata
      model
      modelProvider
      generatedAt
      createdAt
      updatedAt
      mention {
        id
        platform
        mentionPost {
          postedAt
          postUrl
          text
        }
      }
    }
    pagination {
      itemIndex
      itemIndexForPreviousPage
      itemIndexForNextPage
      itemsPerPage
      itemsTotal
      pagesTotal
      page
    }
  }
}
    `) as unknown as TypedDocumentString<GetSocialResponsesQuery, GetSocialResponsesQueryVariables>;
export const ProductReviewDeletePrivilegedDocument = new TypedDocumentString(`
    mutation ProductReviewDeletePrivileged($reviewIdentifier: String!) {
  productReviewDeletePrivilged(reviewIdentifier: $reviewIdentifier) {
    success
  }
}
    `) as unknown as TypedDocumentString<
    ProductReviewDeletePrivilegedMutation,
    ProductReviewDeletePrivilegedMutationVariables
>;
export const ProductReviewPrivilegedDocument = new TypedDocumentString(`
    query ProductReviewPrivileged($reviewIdentifier: String!) {
  reviewPrivileged(reviewIdentifier: $reviewIdentifier) {
    id
    identifier
    productId
    title
    content
    contentType
    rate
    reviewerEmailAddress
    reviewerName
    reviewerProfileId
    instagramUsername
    profileImageUseAllowed
    visibility
    createdAt
    updatedAt
    attachments {
      type
      url
      storedObjectId
    }
    activities {
      createdAt
      createdByAccountId
      createdByProfileId
      note
    }
  }
}
    `) as unknown as TypedDocumentString<ProductReviewPrivilegedQuery, ProductReviewPrivilegedQueryVariables>;
export const ProductReviewsPrivilegedDocument = new TypedDocumentString(`
    query ProductReviewsPrivileged($pagination: PaginationInput!, $productNames: [String!]) {
  reviewsPrivileged(pagination: $pagination, productNames: $productNames) {
    items {
      id
      identifier
      productId
      title
      content
      contentType
      rate
      reviewerEmailAddress
      reviewerName
      reviewerProfileId
      instagramUsername
      profileImageUseAllowed
      visibility
      location
      createdAt
      updatedAt
      attachments {
        type
        url
        storedObjectId
      }
      activities {
        createdAt
        createdByAccountId
        createdByProfileId
        note
      }
    }
    pagination {
      itemIndex
      itemIndexForNextPage
      itemIndexForPreviousPage
      itemsPerPage
      itemsTotal
      page
      pagesTotal
    }
  }
}
    `) as unknown as TypedDocumentString<ProductReviewsPrivilegedQuery, ProductReviewsPrivilegedQueryVariables>;
export type GraphQLInputTypeMetadata =
    | GraphQLInputScalarTypeMetadata
    | GraphQLInputEnumTypeMetadata
    | GraphQLInputObjectTypeMetadata;

interface BaseGraphQLInputTypeMetadata {
    readonly type: string;
    readonly description?: string;
}

export interface GraphQLInputScalarTypeMetadata extends BaseGraphQLInputTypeMetadata {
    readonly kind: 'scalar';
}

export interface GraphQLInputEnumTypeMetadata extends BaseGraphQLInputTypeMetadata {
    readonly kind: 'enum';
    readonly values: Array<string>;
}

export interface GraphQLInputObjectTypeMetadata extends BaseGraphQLInputTypeMetadata {
    readonly kind: 'object';
    readonly fields: ReadonlyArray<GraphQLInputObjectFieldMetadata>;
}

export type GraphQLInputObjectFieldMetadata =
    | GraphQLInputObjectScalarFieldMetadata
    | GraphQLInputObjectEnumFieldMetadata
    | GraphQLInputObjectObjectFieldMetadata
    | GraphQLInputObjectListFieldMetadata
    | GraphQLInputObjectScalarListFieldMetadata;

interface BaseGraphQLInputObjectFieldMetadata {
    readonly name: string;
    readonly required: boolean;
    readonly validation?: ReadonlyArray<GraphQLInputObjectFieldValidationMetadata>;
}

export interface GraphQLInputObjectScalarFieldMetadata extends BaseGraphQLInputObjectFieldMetadata {
    readonly kind: 'scalar';
    readonly type: string;
}

export interface GraphQLInputObjectEnumFieldMetadata extends BaseGraphQLInputObjectFieldMetadata {
    readonly kind: 'enum';
    readonly type: GraphQLInputEnumTypeMetadata;
}

export interface GraphQLInputObjectObjectFieldMetadata extends BaseGraphQLInputObjectFieldMetadata {
    readonly kind: 'object';
    readonly type: GraphQLInputObjectTypeMetadata;
}

interface BaseGraphQLInputObjectListFieldMetadata extends BaseGraphQLInputObjectFieldMetadata {
    readonly kind: 'list';
    readonly allowsEmpty: boolean;
}

export interface GraphQLInputObjectListFieldMetadata extends BaseGraphQLInputObjectListFieldMetadata {
    readonly itemKind: 'enum' | 'object';
    readonly type: GraphQLInputTypeMetadata;
}

export interface GraphQLInputObjectScalarListFieldMetadata extends BaseGraphQLInputObjectListFieldMetadata {
    readonly itemKind: 'scalar';
    readonly type: string;
}

export interface GraphQLInputObjectFieldValidationMetadata {
    readonly type: string;
    readonly constraints?: ReadonlyArray<any>;
    readonly each?: boolean;
    readonly context?: any;
    readonly options?: any;
}

export const OrderLineItemInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'OrderLineItemInput',
    fields: [
        {
            name: 'indexId',
            kind: 'scalar',
            type: 'Int',
            required: true,
        },
        {
            name: 'quantity',
            kind: 'scalar',
            type: 'Int',
            required: true,
        },
        {
            name: 'productVariantId',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
    ],
};

export const StreetAddressInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StreetAddressInput',
    fields: [
        {
            name: 'company',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'line1',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'line2',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'city',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'state',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'postalCode',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'country',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'firstName',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'lastName',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'phoneNumber',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
    ],
};

export const QueryCommerceOrderPriceInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'QueryCommerceOrderPriceInput',
    fields: [
        {
            name: 'emailAddress',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'lineItems',
            kind: 'object',
            type: OrderLineItemInputMetadata,
            required: true,
        },
        {
            name: 'shippingAddress',
            kind: 'object',
            type: StreetAddressInputMetadata,
            required: false,
        },
        {
            name: 'metadata',
            kind: 'scalar',
            type: 'JSON',
            required: false,
        },
    ],
};

export const StackAffiliateProgramCreditReportTimeIntervalMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'StackAffiliateProgramCreditReportTimeInterval',
    values: ['Day', 'Week', 'Month'],
};

export const StackAffiliateProgramDashboardDataPointsInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackAffiliateProgramDashboardDataPointsInput',
    fields: [
        {
            name: 'startsAt',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'endsAt',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'interval',
            kind: 'enum',
            type: StackAffiliateProgramCreditReportTimeIntervalMetadata,
            required: false,
        },
    ],
};

export const ColumnFilterConditionOperatorMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'ColumnFilterConditionOperator',
    values: [
        'Equal',
        'NotEqual',
        'GreaterThan',
        'GreaterThanOrEqual',
        'LessThan',
        'LessThanOrEqual',
        'Like',
        'NotLike',
        'In',
        'NotIn',
        'IsNull',
        'IsNotNull',
    ],
};

export const ColumnFilterInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'ColumnFilterInput',
    fields: [
        {
            name: 'operator',
            kind: 'enum',
            type: ColumnFilterConditionOperatorMetadata,
            required: true,
        },
        {
            name: 'caseSensitive',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'column',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'value',
            kind: 'scalar',
            type: 'JSON',
            required: true,
        },
    ],
};

export const OrderByDirectionMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'OrderByDirection',
    values: ['Ascending', 'Descending'],
};

export const OrderByInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'OrderByInput',
    fields: [
        {
            name: 'key',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'direction',
            kind: 'enum',
            type: OrderByDirectionMetadata,
            required: false,
        },
    ],
};

export const PaginationInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'PaginationInput',
    fields: [
        {
            name: 'itemsPerPage',
            kind: 'scalar',
            type: 'Int',
            required: true,
        },
        {
            name: 'itemIndex',
            kind: 'scalar',
            type: 'Int',
            required: false,
        },
        {
            name: 'filters',
            kind: 'object',
            type: ColumnFilterInputMetadata,
            required: true,
        },
        {
            name: 'orderBy',
            kind: 'object',
            type: OrderByInputMetadata,
            required: true,
        },
    ],
};

export const StackAffiliateProgramNotificationSettingsInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackAffiliateProgramNotificationSettingsInput',
    fields: [
        {
            name: 'enablePaymentEmail',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'enableDailySummaryEmail',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'enableWeeklySummaryEmail',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'enableMonthlySummaryEmail',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
    ],
};

export const StackSubscriptionTogglePauseInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackSubscriptionTogglePauseInput',
    fields: [
        {
            name: 'identifier',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [24],
                },
            ],
        },
        {
            name: 'pause',
            kind: 'scalar',
            type: 'Boolean',
            required: true,
            validation: [
                {
                    type: 'isBoolean',
                },
            ],
        },
        {
            name: 'reason',
            kind: 'scalar',
            type: 'String',
            required: false,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [255],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
        {
            name: 'targetNextBillingAt',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'rebillNow',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
    ],
};

export const StackSubscriptionScheduleInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackSubscriptionScheduleInput',
    fields: [
        {
            name: 'identifier',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [24],
                },
            ],
        },
        {
            name: 'scheduleNextBillingAt',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'rebillNow',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
            validation: [
                {
                    type: 'isBoolean',
                },
                {
                    type: 'isOptional',
                },
            ],
        },
    ],
};

export const StackSubscriptionUpdateBillingInfoInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackSubscriptionUpdateBillingInfoInput',
    fields: [
        {
            name: 'identifier',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [24],
                },
            ],
        },
        {
            name: 'cardExternalReferenceId',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
    ],
};

export const StackAffiliateProgramCodeSettingsInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackAffiliateProgramCodeSettingsInput',
    fields: [
        {
            name: 'disableCredit',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'hideReferralHero',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
    ],
};

export const StackAffiliateProgramCodeCreateInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackAffiliateProgramCodeCreateInput',
    fields: [
        {
            name: 'emailAddress',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'isEmail',
                },
            ],
        },
        {
            name: 'code',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'isLength',
                    constraints: [3, 12],
                },
            ],
        },
        {
            name: 'enablePartnerLink',
            kind: 'scalar',
            type: 'Boolean',
            required: true,
            validation: [
                {
                    type: 'isBoolean',
                },
            ],
        },
        {
            name: 'firstName',
            kind: 'scalar',
            type: 'String',
            required: false,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [128],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
        {
            name: 'lastName',
            kind: 'scalar',
            type: 'String',
            required: false,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [128],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
        {
            name: 'internalNote',
            kind: 'scalar',
            type: 'String',
            required: false,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [512],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
        {
            name: 'notifyUser',
            kind: 'scalar',
            type: 'Boolean',
            required: true,
            validation: [
                {
                    type: 'isBoolean',
                },
            ],
        },
        {
            name: 'settings',
            kind: 'object',
            type: StackAffiliateProgramCodeSettingsInputMetadata,
            required: false,
        },
    ],
};

export const CheckoutSessionCreateDirectItemInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'CheckoutSessionCreateDirectItemInput',
    fields: [
        {
            name: 'productVariantId',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'isUuid',
                },
            ],
        },
        {
            name: 'quantity',
            kind: 'scalar',
            type: 'Int',
            required: true,
            validation: [
                {
                    type: 'isPositive',
                },
            ],
        },
    ],
};

export const PaymentProcessorTypeMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'PaymentProcessorType',
    values: ['Stripe', 'StripeEmbedded', 'AppleInAppPurchase', 'Test', 'WithFlex'],
};

export const CommerceCheckoutSessionCreateDirectInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'CommerceCheckoutSessionCreateDirectInput',
    fields: [
        {
            name: 'items',
            kind: 'object',
            type: CheckoutSessionCreateDirectItemInputMetadata,
            required: true,
            validation: [
                {
                    type: 'arrayNotEmpty',
                },
            ],
        },
        {
            name: 'emailAddress',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'paymentProcessorType',
            kind: 'enum',
            type: PaymentProcessorTypeMetadata,
            required: true,
        },
        {
            name: 'returnBaseUrl',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'isUrl',
                },
            ],
        },
        {
            name: 'orderMetadata',
            kind: 'scalar',
            type: 'JSON',
            required: false,
        },
        {
            name: 'shippingAddress',
            kind: 'object',
            type: StreetAddressInputMetadata,
            required: false,
        },
    ],
};

export const StackSubscriptionCancelInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'StackSubscriptionCancelInput',
    fields: [
        {
            name: 'identifier',
            kind: 'scalar',
            type: 'String',
            required: true,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [24],
                },
            ],
        },
        {
            name: 'reason',
            kind: 'scalar',
            type: 'String',
            required: false,
            validation: [
                {
                    type: 'maxLength',
                    constraints: [255],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
    ],
};

export const DateIntervalMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'DateInterval',
    values: ['Second', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Quarter', 'Year'],
};

export const AnalyticsOverviewInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'AnalyticsOverviewInput',
    fields: [
        {
            name: 'startTime',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'endTime',
            kind: 'scalar',
            type: 'DateTimeISO',
            required: false,
        },
        {
            name: 'timeInterval',
            kind: 'enum',
            type: DateIntervalMetadata,
            required: false,
            validation: [
                {
                    type: 'isIn',
                    constraints: [['Day', 'Week', 'Month', 'Quarter']],
                },
                {
                    type: 'isOptional',
                },
            ],
        },
    ],
};

export const SocialMediaPlatformMetadata: GraphQLInputEnumTypeMetadata = {
    kind: 'enum',
    type: 'SocialMediaPlatform',
    values: ['XTwitter', 'Reddit'],
};

export const UpdateSocialMediaPlatformSettingsInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'UpdateSocialMediaPlatformSettingsInput',
    fields: [
        {
            name: 'platform',
            kind: 'enum',
            type: SocialMediaPlatformMetadata,
            required: true,
        },
        {
            name: 'responseBotEnabled',
            kind: 'scalar',
            type: 'Boolean',
            required: false,
        },
        {
            name: 'responseSystemPrompt',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'responseModel',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'responseTemperature',
            kind: 'scalar',
            type: 'Float',
            required: false,
        },
        {
            name: 'additionalSettings',
            kind: 'scalar',
            type: 'JSON',
            required: false,
        },
    ],
};

export const UpdateSocialResponseInputMetadata: GraphQLInputObjectTypeMetadata = {
    kind: 'object',
    type: 'UpdateSocialResponseInput',
    fields: [
        {
            name: 'id',
            kind: 'scalar',
            type: 'String',
            required: true,
        },
        {
            name: 'text',
            kind: 'scalar',
            type: 'String',
            required: false,
        },
        {
            name: 'metadata',
            kind: 'scalar',
            type: 'JSON',
            required: false,
        },
    ],
};

export interface GraphQLOperationMetadata<DocumentType> {
    readonly operation: string;
    readonly operationType: 'query' | 'mutation' | 'subscription';
    readonly document: DocumentType;
    readonly parameters?: ReadonlyArray<GraphQLOperationParameterMetadata>;
}

export type GraphQLOperationParameterMetadata =
    | GraphQLOperationScalarParameterMetadata
    | GraphQLOperationUnitParameterMetadata
    | GraphQLOperationListParameterMetadata
    | GraphQLOperationScalarListParameterMetadata;

interface BaseGraphQLOperationParameterMetadata {
    readonly parameter: string;
    readonly required: boolean;
}

export interface GraphQLOperationScalarParameterMetadata extends BaseGraphQLOperationParameterMetadata {
    readonly kind: 'scalar';
    readonly type: string;
}

export interface GraphQLOperationUnitParameterMetadata extends BaseGraphQLOperationParameterMetadata {
    readonly kind: 'enum' | 'object';
    readonly type: GraphQLInputTypeMetadata;
}

interface BaseGraphQLOperationListParameterMetadata extends BaseGraphQLOperationParameterMetadata {
    readonly kind: 'list';
    readonly allowsEmpty: boolean;
}

export interface GraphQLOperationListParameterMetadata extends BaseGraphQLOperationListParameterMetadata {
    readonly itemKind: 'enum' | 'object';
    readonly type: GraphQLInputTypeMetadata;
}

export interface GraphQLOperationScalarListParameterMetadata extends BaseGraphQLOperationListParameterMetadata {
    readonly itemKind: 'scalar';
    readonly type: string;
}

export const QueryOrderPriceForProductDiscountOperation: GraphQLOperationMetadata<
    typeof QueryOrderPriceForProductDiscountDocument
> = {
    operation: 'QueryOrderPriceForProductDiscount',
    operationType: 'query',
    document: QueryOrderPriceForProductDiscountDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: QueryCommerceOrderPriceInputMetadata,
        },
    ],
};

export const QueryOrderPriceOperation: GraphQLOperationMetadata<typeof QueryOrderPriceDocument> = {
    operation: 'QueryOrderPrice',
    operationType: 'query',
    document: QueryOrderPriceDocument,
    parameters: [
        {
            parameter: 'lineItems',
            required: true,
            kind: 'list',
            itemKind: 'object',
            type: OrderLineItemInputMetadata,
            allowsEmpty: false,
        },
        {
            parameter: 'metadata',
            required: false,
            kind: 'scalar',
            type: 'JSON',
        },
        {
            parameter: 'emailAddress',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackSubscriptionByOrderIdentifierOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionByOrderIdentifierDocument
> = {
    operation: 'StackSubscriptionByOrderIdentifier',
    operationType: 'query',
    document: StackSubscriptionByOrderIdentifierDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackAffiliateProgramCreditReportOperation: GraphQLOperationMetadata<
    typeof StackAffiliateProgramCreditReportDocument
> = {
    operation: 'StackAffiliateProgramCreditReport',
    operationType: 'query',
    document: StackAffiliateProgramCreditReportDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackAffiliateProgramDashboardDataPointsInputMetadata,
        },
    ],
};

export const GetAffiliateTransactionsOperation: GraphQLOperationMetadata<typeof GetAffiliateTransactionsDocument> = {
    operation: 'GetAffiliateTransactions',
    operationType: 'query',
    document: GetAffiliateTransactionsDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const UpdateAffiliateNotificationsOperation: GraphQLOperationMetadata<
    typeof UpdateAffiliateNotificationsDocument
> = {
    operation: 'UpdateAffiliateNotifications',
    operationType: 'mutation',
    document: UpdateAffiliateNotificationsDocument,
    parameters: [
        {
            parameter: 'notificationSettings',
            required: false,
            kind: 'object',
            type: StackAffiliateProgramNotificationSettingsInputMetadata,
        },
    ],
};

export const SendAffiliateCodeViaEmailOperation: GraphQLOperationMetadata<typeof SendAffiliateCodeViaEmailDocument> = {
    operation: 'SendAffiliateCodeViaEmail',
    operationType: 'query',
    document: SendAffiliateCodeViaEmailDocument,
    parameters: [
        {
            parameter: 'code',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'emailAddress',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const ContactListsOperation: GraphQLOperationMetadata<typeof ContactListsDocument> = {
    operation: 'ContactLists',
    operationType: 'query',
    document: ContactListsDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const GetActiveSubscriptionListOperation: GraphQLOperationMetadata<typeof GetActiveSubscriptionListDocument> = {
    operation: 'GetActiveSubscriptionList',
    operationType: 'query',
    document: GetActiveSubscriptionListDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const GetCancelledSubscriptionListOperation: GraphQLOperationMetadata<
    typeof GetCancelledSubscriptionListDocument
> = {
    operation: 'GetCancelledSubscriptionList',
    operationType: 'query',
    document: GetCancelledSubscriptionListDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const GetPausedSubscriptionListOperation: GraphQLOperationMetadata<typeof GetPausedSubscriptionListDocument> = {
    operation: 'GetPausedSubscriptionList',
    operationType: 'query',
    document: GetPausedSubscriptionListDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const GetSubscriptionByIdOperation: GraphQLOperationMetadata<typeof GetSubscriptionByIdDocument> = {
    operation: 'GetSubscriptionById',
    operationType: 'query',
    document: GetSubscriptionByIdDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const CancelSubscriptionOperation: GraphQLOperationMetadata<typeof CancelSubscriptionDocument> = {
    operation: 'CancelSubscription',
    operationType: 'mutation',
    document: CancelSubscriptionDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'reason',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackSubscriptionSendAnotherBoxOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionSendAnotherBoxDocument
> = {
    operation: 'StackSubscriptionSendAnotherBox',
    operationType: 'mutation',
    document: StackSubscriptionSendAnotherBoxDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackSubscriptionOrderHistoryOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionOrderHistoryDocument
> = {
    operation: 'StackSubscriptionOrderHistory',
    operationType: 'query',
    document: StackSubscriptionOrderHistoryDocument,
    parameters: [
        {
            parameter: 'subscriptionIdentifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const PauseSubscriptionOperation: GraphQLOperationMetadata<typeof PauseSubscriptionDocument> = {
    operation: 'PauseSubscription',
    operationType: 'mutation',
    document: PauseSubscriptionDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackSubscriptionTogglePauseInputMetadata,
        },
    ],
};

export const UpdateSubscriptionScheduleOperation: GraphQLOperationMetadata<typeof UpdateSubscriptionScheduleDocument> =
    {
        operation: 'UpdateSubscriptionSchedule',
        operationType: 'mutation',
        document: UpdateSubscriptionScheduleDocument,
        parameters: [
            {
                parameter: 'input',
                required: true,
                kind: 'object',
                type: StackSubscriptionScheduleInputMetadata,
            },
        ],
    };

export const StackSubscriptionUpdateBillingInfoOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionUpdateBillingInfoDocument
> = {
    operation: 'StackSubscriptionUpdateBillingInfo',
    operationType: 'mutation',
    document: StackSubscriptionUpdateBillingInfoDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackSubscriptionUpdateBillingInfoInputMetadata,
        },
    ],
};

export const StackSubscriptionUpdateShippingInfoOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionUpdateShippingInfoDocument
> = {
    operation: 'StackSubscriptionUpdateShippingInfo',
    operationType: 'mutation',
    document: StackSubscriptionUpdateShippingInfoDocument,
    parameters: [
        {
            parameter: 'shippingAddress',
            required: true,
            kind: 'object',
            type: StreetAddressInputMetadata,
        },
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const UpdateSubscriptionNameOperation: GraphQLOperationMetadata<typeof UpdateSubscriptionNameDocument> = {
    operation: 'UpdateSubscriptionName',
    operationType: 'mutation',
    document: UpdateSubscriptionNameDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'title',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const ProfileSupportTicketsOperation: GraphQLOperationMetadata<typeof ProfileSupportTicketsDocument> = {
    operation: 'ProfileSupportTickets',
    operationType: 'query',
    document: ProfileSupportTicketsDocument,
    parameters: [
        {
            parameter: 'openTicketsIndex',
            required: true,
            kind: 'scalar',
            type: 'Int',
        },
        {
            parameter: 'closedTicketsIndex',
            required: true,
            kind: 'scalar',
            type: 'Int',
        },
    ],
};

export const FormOperation: GraphQLOperationMetadata<typeof FormDocument> = {
    operation: 'Form',
    operationType: 'query',
    document: FormDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const PrincipleOperation: GraphQLOperationMetadata<typeof PrincipleDocument> = {
    operation: 'Principle',
    operationType: 'query',
    document: PrincipleDocument,
    parameters: [
        {
            parameter: 'principleNumber',
            required: true,
            kind: 'scalar',
            type: 'Int',
        },
    ],
};

export const PrincipleReviewCreateOperation: GraphQLOperationMetadata<typeof PrincipleReviewCreateDocument> = {
    operation: 'PrincipleReviewCreate',
    operationType: 'mutation',
    document: PrincipleReviewCreateDocument,
    parameters: [
        {
            parameter: 'id',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const PrincipleReviewsOperation: GraphQLOperationMetadata<typeof PrincipleReviewsDocument> = {
    operation: 'PrincipleReviews',
    operationType: 'query',
    document: PrincipleReviewsDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const StackAffiliateProgramCodeOperation: GraphQLOperationMetadata<typeof StackAffiliateProgramCodeDocument> = {
    operation: 'StackAffiliateProgramCode',
    operationType: 'query',
    document: StackAffiliateProgramCodeDocument,
    parameters: [
        {
            parameter: 'code',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'isPartnerLink',
            required: true,
            kind: 'scalar',
            type: 'Boolean',
        },
        {
            parameter: 'emailAddress',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackAffiliateProgramCodeRemoveProfileImageOperation: GraphQLOperationMetadata<
    typeof StackAffiliateProgramCodeRemoveProfileImageDocument
> = {
    operation: 'StackAffiliateProgramCodeRemoveProfileImage',
    operationType: 'query',
    document: StackAffiliateProgramCodeRemoveProfileImageDocument,
    parameters: [
        {
            parameter: 'code',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackAffiliateProgramEnrollmentAddCodePrivilegedOperation: GraphQLOperationMetadata<
    typeof StackAffiliateProgramEnrollmentAddCodePrivilegedDocument
> = {
    operation: 'StackAffiliateProgramEnrollmentAddCodePrivileged',
    operationType: 'mutation',
    document: StackAffiliateProgramEnrollmentAddCodePrivilegedDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackAffiliateProgramCodeCreateInputMetadata,
        },
    ],
};

export const StackAffiliateProgramEnrollmentDeleteCodePrivilegedOperation: GraphQLOperationMetadata<
    typeof StackAffiliateProgramEnrollmentDeleteCodePrivilegedDocument
> = {
    operation: 'StackAffiliateProgramEnrollmentDeleteCodePrivileged',
    operationType: 'mutation',
    document: StackAffiliateProgramEnrollmentDeleteCodePrivilegedDocument,
    parameters: [
        {
            parameter: 'code',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'reason',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const CommerceCheckoutSessionCreateDirectOperation: GraphQLOperationMetadata<
    typeof CommerceCheckoutSessionCreateDirectDocument
> = {
    operation: 'CommerceCheckoutSessionCreateDirect',
    operationType: 'mutation',
    document: CommerceCheckoutSessionCreateDirectDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: CommerceCheckoutSessionCreateDirectInputMetadata,
        },
    ],
};

export const PhiCheckoutSessionCreateOperation: GraphQLOperationMetadata<typeof PhiCheckoutSessionCreateDocument> = {
    operation: 'PhiCheckoutSessionCreate',
    operationType: 'mutation',
    document: PhiCheckoutSessionCreateDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: CommerceCheckoutSessionCreateDirectInputMetadata,
        },
    ],
};

export const StackSubscriptionCancelPrivilegedOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionCancelPrivilegedDocument
> = {
    operation: 'StackSubscriptionCancelPrivileged',
    operationType: 'mutation',
    document: StackSubscriptionCancelPrivilegedDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackSubscriptionCancelInputMetadata,
        },
    ],
};

export const StackSubscriptionTogglePausePrivilegedOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionTogglePausePrivilegedDocument
> = {
    operation: 'StackSubscriptionTogglePausePrivileged',
    operationType: 'mutation',
    document: StackSubscriptionTogglePausePrivilegedDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackSubscriptionTogglePauseInputMetadata,
        },
    ],
};

export const StackSubscriptionSchedulePrivilegedOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionSchedulePrivilegedDocument
> = {
    operation: 'StackSubscriptionSchedulePrivileged',
    operationType: 'mutation',
    document: StackSubscriptionSchedulePrivilegedDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: StackSubscriptionScheduleInputMetadata,
        },
    ],
};

export const CommerceOrdersPrivilegedOperation: GraphQLOperationMetadata<typeof CommerceOrdersPrivilegedDocument> = {
    operation: 'CommerceOrdersPrivileged',
    operationType: 'query',
    document: CommerceOrdersPrivilegedDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const StackSubscriptionOrderHistoryPrivilegedOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionOrderHistoryPrivilegedDocument
> = {
    operation: 'StackSubscriptionOrderHistoryPrivileged',
    operationType: 'query',
    document: StackSubscriptionOrderHistoryPrivilegedDocument,
    parameters: [
        {
            parameter: 'subscriptionIdentifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const StackSubscriptionsPrivilegedOperation: GraphQLOperationMetadata<
    typeof StackSubscriptionsPrivilegedDocument
> = {
    operation: 'StackSubscriptionsPrivileged',
    operationType: 'query',
    document: StackSubscriptionsPrivilegedDocument,
    parameters: [
        {
            parameter: 'emailAddress',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'identifier',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const CommerceOrderOperation: GraphQLOperationMetadata<typeof CommerceOrderDocument> = {
    operation: 'CommerceOrder',
    operationType: 'query',
    document: CommerceOrderDocument,
    parameters: [
        {
            parameter: 'orderIdentifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const CommerceOrdersByCheckoutSessionOperation: GraphQLOperationMetadata<
    typeof CommerceOrdersByCheckoutSessionDocument
> = {
    operation: 'CommerceOrdersByCheckoutSession',
    operationType: 'query',
    document: CommerceOrdersByCheckoutSessionDocument,
    parameters: [
        {
            parameter: 'checkoutSessionId',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const CommerceOrdersOperation: GraphQLOperationMetadata<typeof CommerceOrdersDocument> = {
    operation: 'CommerceOrders',
    operationType: 'query',
    document: CommerceOrdersDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const GetSubscriptionListOperation: GraphQLOperationMetadata<typeof GetSubscriptionListDocument> = {
    operation: 'GetSubscriptionList',
    operationType: 'query',
    document: GetSubscriptionListDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const SubmitFormOperation: GraphQLOperationMetadata<typeof SubmitFormDocument> = {
    operation: 'SubmitForm',
    operationType: 'mutation',
    document: SubmitFormDocument,
    parameters: [
        {
            parameter: 'identifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'data',
            required: true,
            kind: 'scalar',
            type: 'JSON',
        },
        {
            parameter: 'emailAddress',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
        {
            parameter: 'userIdentifier',
            required: false,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const StackAffiliateProgramEnrollmentsPrivilegedOperation: GraphQLOperationMetadata<
    typeof StackAffiliateProgramEnrollmentsPrivilegedDocument
> = {
    operation: 'StackAffiliateProgramEnrollmentsPrivileged',
    operationType: 'query',
    document: StackAffiliateProgramEnrollmentsPrivilegedDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: false,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const AnalyticsCommerceOverviewOperation: GraphQLOperationMetadata<typeof AnalyticsCommerceOverviewDocument> = {
    operation: 'AnalyticsCommerceOverview',
    operationType: 'query',
    document: AnalyticsCommerceOverviewDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: AnalyticsOverviewInputMetadata,
        },
    ],
};

export const AnalyticsEngagementOverviewOperation: GraphQLOperationMetadata<
    typeof AnalyticsEngagementOverviewDocument
> = {
    operation: 'AnalyticsEngagementOverview',
    operationType: 'query',
    document: AnalyticsEngagementOverviewDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: AnalyticsOverviewInputMetadata,
        },
    ],
};

export const AnalyticsSubscriptionOverviewOperation: GraphQLOperationMetadata<
    typeof AnalyticsSubscriptionOverviewDocument
> = {
    operation: 'AnalyticsSubscriptionOverview',
    operationType: 'query',
    document: AnalyticsSubscriptionOverviewDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: AnalyticsOverviewInputMetadata,
        },
    ],
};

export const GetPartnerLinkCodesOperation: GraphQLOperationMetadata<typeof GetPartnerLinkCodesDocument> = {
    operation: 'GetPartnerLinkCodes',
    operationType: 'query',
    document: GetPartnerLinkCodesDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: false,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const SocialMediaPlatformSettingsOperation: GraphQLOperationMetadata<
    typeof SocialMediaPlatformSettingsDocument
> = {
    operation: 'SocialMediaPlatformSettings',
    operationType: 'query',
    document: SocialMediaPlatformSettingsDocument,
    parameters: [
        {
            parameter: 'platform',
            required: true,
            kind: 'enum',
            type: SocialMediaPlatformMetadata,
        },
    ],
};

export const UpdateSocialMediaPlatformSettingsOperation: GraphQLOperationMetadata<
    typeof UpdateSocialMediaPlatformSettingsDocument
> = {
    operation: 'UpdateSocialMediaPlatformSettings',
    operationType: 'mutation',
    document: UpdateSocialMediaPlatformSettingsDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: UpdateSocialMediaPlatformSettingsInputMetadata,
        },
    ],
};

export const ApproveSocialResponseOperation: GraphQLOperationMetadata<typeof ApproveSocialResponseDocument> = {
    operation: 'ApproveSocialResponse',
    operationType: 'mutation',
    document: ApproveSocialResponseDocument,
    parameters: [
        {
            parameter: 'id',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const RejectSocialResponseOperation: GraphQLOperationMetadata<typeof RejectSocialResponseDocument> = {
    operation: 'RejectSocialResponse',
    operationType: 'mutation',
    document: RejectSocialResponseDocument,
    parameters: [
        {
            parameter: 'id',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const UpdateSocialResponseOperation: GraphQLOperationMetadata<typeof UpdateSocialResponseDocument> = {
    operation: 'UpdateSocialResponse',
    operationType: 'mutation',
    document: UpdateSocialResponseDocument,
    parameters: [
        {
            parameter: 'input',
            required: true,
            kind: 'object',
            type: UpdateSocialResponseInputMetadata,
        },
    ],
};

export const GetSocialResponsesOperation: GraphQLOperationMetadata<typeof GetSocialResponsesDocument> = {
    operation: 'GetSocialResponses',
    operationType: 'query',
    document: GetSocialResponsesDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
    ],
};

export const ProductReviewDeletePrivilegedOperation: GraphQLOperationMetadata<
    typeof ProductReviewDeletePrivilegedDocument
> = {
    operation: 'ProductReviewDeletePrivileged',
    operationType: 'mutation',
    document: ProductReviewDeletePrivilegedDocument,
    parameters: [
        {
            parameter: 'reviewIdentifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const ProductReviewPrivilegedOperation: GraphQLOperationMetadata<typeof ProductReviewPrivilegedDocument> = {
    operation: 'ProductReviewPrivileged',
    operationType: 'query',
    document: ProductReviewPrivilegedDocument,
    parameters: [
        {
            parameter: 'reviewIdentifier',
            required: true,
            kind: 'scalar',
            type: 'String',
        },
    ],
};

export const ProductReviewsPrivilegedOperation: GraphQLOperationMetadata<typeof ProductReviewsPrivilegedDocument> = {
    operation: 'ProductReviewsPrivileged',
    operationType: 'query',
    document: ProductReviewsPrivilegedDocument,
    parameters: [
        {
            parameter: 'pagination',
            required: true,
            kind: 'object',
            type: PaginationInputMetadata,
        },
        {
            parameter: 'productNames',
            required: false,
            kind: 'list',
            itemKind: 'scalar',
            type: 'String',
            allowsEmpty: false,
        },
    ],
};
