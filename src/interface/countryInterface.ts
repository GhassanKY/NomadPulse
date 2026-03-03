export interface Country {
    Title: string,
    Identity: Identity, 
    Geography: string,
    ExtraData: string[]
}

interface Identity {
    Flag: string,
    Shield: string,
    OfficialName: string,
    Capital: string
}